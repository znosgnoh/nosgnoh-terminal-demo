import assert from 'node:assert/strict'
import {translatePosts} from './translate.mjs'
import MarkdownIt from 'markdown-it'

const md = new MarkdownIt()
const vi = {
  title:'Vì sao một request lại chạy hai lần?',
  source:'## Thử lại\n\nMình bấm lưu một lần.\n\n`retry()` [Tài liệu](https://example.org/docs)\n\n~~~js\nconst a = "tiếng Việt"\n~~~'
}
const auto = {vi}
const manual = {vi,en:{title:'Manual'}}
translatePosts([auto,manual],md)
assert.equal(manual.en.title,'Manual')
assert.match(auto.en.title,/twice|two times/i)
assert.match(auto.en.body,/<h2>/)
assert.match(auto.en.body,/<code>retry\(\)<\/code>/)
assert.ok(auto.en.body.includes('href="https://example.org/docs"'))
assert.ok(auto.en.body.includes('tiếng Việt'))
assert.ok(vi.source.includes('Mình bấm lưu một lần.'))
console.log('Translation passed:',auto.en.title)
