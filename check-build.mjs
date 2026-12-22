import fs from 'node:fs'
import assert from 'node:assert/strict'
import {slugs,gallery} from './content.mjs'
const root='.output/public'
const read=p=>fs.readFileSync(root+p,'utf8')
let count=0
for(const prefix of ['/','/ar/'])for(const slug of ['',...slugs]){
 const route=prefix+(slug?'projects/'+slug+'/':'')
 const html=read(route+'index.html')
 assert(html.includes('<h1') && html.includes('dir="'+(prefix==='/'?'ltr':'rtl')+'"'),route)
 for(const [,href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
  const path=href.split(/[?#]/)[0]
  assert(fs.existsSync(root+path),route+' missing '+path)
 }
 if(slug && slug!=='souqhub')assert(html.includes('_Showcase.pdf'),route)
 count++
}
for(const [file] of gallery)assert(fs.existsSync(root+'/media/'+file))
for(const name of ['SALWNI_Project_Showcase','Sabbara_Post_Backend_Development_Showcase','Mostafa_Barakat_CV']){
 const p='/'+name+'.pdf'
 const bytes=fs.readFileSync(root+p)
 assert(bytes.toString('ascii',0,5)==='%PDF-' && bytes.equals(fs.readFileSync('public'+p)),p)
}
const home=read('/index.html')
if(!home.includes('noindex')){
 assert.equal(read('/sitemap.xml').split('<loc>').length-1,8)
 assert(home.includes('rel="canonical"'))
}
console.log(count+' pages, 15 gallery images, 3 PDFs and local paths OK.')
console.log(home.includes('noindex')?'Preview mode (noindex).':'Indexing enabled. Verify the production origin before release.')
