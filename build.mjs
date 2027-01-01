import { translatePosts } from './translate.mjs'
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync, cpSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js'

const md = new MarkdownIt({
  html: false,
  highlight(code, language) {
    if (!language || !hljs.getLanguage(language)) return ''
    return hljs.highlight(code, { language, ignoreIllegals: true }).value
  }
})
const posts = new Map()
const dirs = ['tech','training','blog']
function published(path) {
  // Use the original commit day, so later edits do not move a post.
  try {
    const date = execFileSync('git', ['log','-1','--diff-filter=A','--format=%cs','--',path], {encoding:'utf8'}).trim()
    if (date) return date
  } catch {}
  return new Date().toISOString().slice(0,10)
}

for (const [index,dir] of dirs.entries()) {
  const folder='posts/'+dir
  if (!existsSync(folder)) continue
  for (const filename of readdirSync(folder).sort()) {
    if (!filename.endsWith('.md')) continue
    const path=folder+'/'+filename
    const match=/^([a-z0-9_-]+)(?:\.(en|vi))?\.md$/i.exec(filename)
    if (!match) throw Error('Invalid filename: '+path)
    const slug=match[1], lang=(match[2]||'vi').toLowerCase()
    const post=posts.get(slug) || {slug,category:index+1}
    if (post.category!==index+1 || post[lang]) throw Error('Duplicate post slug or language: '+path)
    const source=readFileSync(path,'utf8').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim()
    const stamp=source.match(/^<!--\s*date:\s*(\d{4}-\d{2}-\d{2})\s*-->/)
    const date=stamp?.[1] || published(path)
    if (new Date(date).toISOString().slice(0,10)!==date) throw Error('Invalid date: '+path)
    const text=source.slice(stamp?.[0].length||0).trim()
    const heading=text.match(/^#\s+(.+)/)
    const title=heading?.[1].trim() || slug.replaceAll('-',' ')
    const body=text.slice(heading?.[0].length||0).trim()
    post[lang]={title,source:body,body:md.render(body),search:text.toLowerCase(),date}
    posts.set(slug,post)
  }
}
const articles=[...posts.values()]
translatePosts(articles,md)
for (const article of articles) {
  if (article.vi) delete article.vi.source
  if (article.en) delete article.en.source
}
for (const article of articles) article.date=[article.en?.date,article.vi?.date].filter(Boolean).sort()[0]
articles.sort((a,b)=>b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug))
const data=JSON.stringify(articles).replaceAll('<','\\u003c')
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html',readFileSync('template.html','utf8').replace('/*POSTS*/[]',()=>data))
if (existsSync('images')) cpSync('images','dist/images',{recursive:true})
console.log('Built',articles.length,'posts')
