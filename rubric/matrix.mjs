import { readFileSync, writeFileSync, mkdtempSync, mkdirSync, cpSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
export const root=fileURLToPath(new URL('../',import.meta.url))
export const get=(path)=>JSON.parse(readFileSync(path,'utf8'))
export const save=(path,v)=>writeFileSync(path,JSON.stringify(v,null,2)+'\n')
export function prepare(out=join(root,'reports')){
 mkdirSync(out,{recursive:true})
 const run=mkdtempSync(join(out,'run-'))
 const rows=get(join(root,'inputs/rows.json'))
 const original=rows[1].a
 const files=[]
 const inputRecords=[]
 const dist=readFileSync(join(root,'dist/index.html'),'utf8')
 for(const value of [original,41,original]){
  const dir=join(run,'case-'+files.length)
  mkdirSync(dir)
  const copy=structuredClone(rows)
  copy[1].a=value
  cpSync(join(root,'reference'),join(dir,'reference'),{recursive:true})
  mkdirSync(join(dir,'inputs'))
  save(join(dir,'inputs/rows.json'),copy)
  inputRecords.push(copy)
  execFileSync(process.execPath,['reference/build.mjs'],{cwd:dir})
  const page=join(dir,'dist/index.html')
  const html=readFileSync(page,'utf8')
  assert.equal(html===dist,value===original,'输入与产物同步')
  files.push(pathToFileURL(page).href)
 }
 const evidence=join(run,'observed')
 mkdirSync(evidence)
 save(join(evidence,'inputs.json'),inputRecords)
 return {files,dir:evidence,key:rows[1].id}
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(prepare(process.argv[2])))
