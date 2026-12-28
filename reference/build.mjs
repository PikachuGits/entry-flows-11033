import {readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {validate} from './rules.mjs';
const base=fileURLToPath(new URL('../',import.meta.url));
const source=file=>readFileSync(join(base,file),'utf8');
export function compile(rows){
 validate(rows);
 const cfg=JSON.parse(source('reference/design.json'));
 let text=source('reference/shell.html');
 for(const [tag,value] of Object.entries({
  STYLE:source('reference/styles.css'),ROWS:JSON.stringify(rows),CFG:JSON.stringify(cfg),
  LOGIC:source('reference/rules.mjs').replace(/^export /gm,''),
  CHART:source('reference/chart.js'),UI:source('reference/interactions.js')
 })){
   text=text.replace('/*'+tag+'*/',()=>value)
 }
 return text
}
export function build(){
 const file=join(base,'dist/index.html')
 mkdirSync(join(base,'dist'),{recursive:true})
 rmSync(file,{force:true})
 const rows=JSON.parse(source('inputs/rows.json'))
 const html=compile(rows)
 writeFileSync(file,html)
 console.log('dist/index.html · 已校验 '+rows.length+' 条记录')
}
if(process.argv[1]===fileURLToPath(import.meta.url))build()
