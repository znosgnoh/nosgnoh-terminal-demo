import {execFileSync} from 'node:child_process'
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'

export function translatePosts(posts, md) {
  const pending = []
  const blocks = []
  for (const post of posts) {
    if (!post.vi || post.en) continue
    const {title, source, date} = post.vi
    const tokens = md.parse(source, {})
    const heading = {content: title}
    blocks.push(heading)
    // Translate text nodes only. Never interpret model output as Markdown or HTML.
    for (const token of tokens) {
      for (const child of token.children || []) {
        if (child.type === 'text') blocks.push(child)
        if (child.type === 'image') blocks.push(...child.children.filter(t=>t.type==='text'))
      }
    }
    pending.push({post, heading, tokens, date})
  }
  if (!pending.length) return
  const cache = '.translations/segments.json'
  const saved = new Map(existsSync(cache) ? JSON.parse(readFileSync(cache,'utf8')) : [])
  const digest = s => createHash('sha256').update(s).digest('hex')
  const segments = new Map()
  for (const block of blocks) {
    const text = block.content.trim()
    if (!/\p{L}/u.test(text) || /^(?:https?:\/\/|www\.|\S+@\S+$)/i.test(text)) continue
    segments.set(text,digest(text))
  }
  const missing = [...segments.keys()].filter(text=>!saved.has(segments.get(text)))
  console.log('Translating',pending.length,'posts,',missing.length,'uncached segments')
  if (missing.length) {
    const results = JSON.parse(execFileSync('python3',['translate.py'],{
      input:JSON.stringify(missing),encoding:'utf8',maxBuffer:64*1024*1024
    }))
    if(results.length!==missing.length) throw Error('Incomplete translations')
    missing.forEach((text,i)=>saved.set(segments.get(text),results[i]))
    mkdirSync('.translations',{recursive:true})
    writeFileSync(cache,JSON.stringify([...saved]))
  }
  for (const block of blocks) {
    const text = block.content.trim()
    if (segments.has(text)) block.content = block.content.replace(text,()=>saved.get(segments.get(text)))
  }
  for (const {post,heading,tokens,date} of pending) {
    const title = heading.content
    const body = md.renderer.render(tokens,md.options,{})
    post.en = {title,body,date,auto:true,search:(title+' '+body.replace(/<[^>]*>/g,' ')).toLowerCase()}
  }
}
