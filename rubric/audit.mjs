import { readFileSync,existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { get,root,save } from './matrix.mjs'

const reference=get(join(root,'inputs/rows.json'))
const config=get(join(root,'reference/design.json'))
const expectations=get(join(root,'rubric/expected.json'))
const steps=['all','first','pick','other','empty','reset','special','query','row','changed','stable','restored']
const withCsv=new Set(['all','first','other','changed','stable','restored'])
// 此处重新遍历原始行，无页面代码导入。
function independent(rows) {
 if(!rows.length)return '—'
 let a=0,b=0
 for(const pair of rows){a+=pair.a;b+=pair.b}
 const value=a/b*100
 return String(Number(value.toFixed(2)))
}
const outline=(value)=>JSON.stringify(value).slice(0,190)
function check(actual,expected,label){
 if(JSON.stringify(actual)!==JSON.stringify(expected))
   throw Error(label+' 期望 '+outline(expected)+'，实际 '+outline(actual))
}
export function audit(dir,mode='',record=false){
 const source=get(join(dir,'inputs.json'))
 const copy=structuredClone(reference);copy[1].a=41
 check(source,[reference,copy,reference],'改值范围')
 const metrics=[reference,reference.slice(0,3),reference.slice(3),copy.slice(0,3),reference.slice(0,3).filter((r,i)=>i!==2)].map(independent)
 check(metrics,expectations.values.map(String),'手算复算')
 const result=[]
 for(const width of [1280,390]){
  const data=get(join(dir,width+'.json'))
  check(data.map(t=>t.name),steps,width+' 操作顺序')
  for(const v of data){
   const name=v.name,id=width+'-'+name
   const rows=source[name==='changed'||name==='stable'?1:(name==='restored'?2:0)]
   const group=['first','pick','changed','restored'].includes(name)?1:['other','stable','empty'].includes(name)?2:0
   let expected=group?rows.filter(r=>r.group===config.groups[group]):rows;
   if(name==='empty')expected=[]
   if(name==='special')expected=rows.filter(r=>r.a/r.b>=.5)
   if(name==='row'||name==='query')expected=[rows[1]]
   const selected=['pick','row'].includes(name)?rows[1].id:''
   check([v.width,v.height,v.scroll],[width,width===1280?900:844,width],id+' 视口')
   check([v.clipping,v.clashes],[[],[]],id+' 裁切或标签重叠')
   check([v.group,v.enabled,v.empty,v.selected],[config.groups[group],!!expected.length,!expected.length,selected],id+' 筛选及操作')
   check([v.metric,v.unit],[independent(expected),expected.length?config.unit:''],id+' 指标')
   if(selected)for(const text of [selected,rows[1].a,rows[1].b])assert(v.detail.includes(String(text)),id+' 明细 '+selected)
   const ids=expected.map(r=>r.id)
   check(v.rows.map(r=>r.id),ids,id+' 表格编号与顺序')
   check(v.points.map(r=>r.id),ids,id+' 图中编号')
   for(const [i,r] of expected.entries()){
    const row=v.rows[i], point=v.points[i],active=r.id===selected
    check([row.a,row.b,row.active,row.metric],[r.a,r.b,active,independent([r])+config.unit],id+' 表格 '+r.id)
    assert(row.text.includes(r.group)&&row.text.includes(r.id),id+' 组别 '+r.id)
    check([point.a,point.b,point.selected],[r.a,r.b,active],id+' 图形 '+r.id)
    assert(Number.isFinite(point.x)&&Number.isFinite(point.y)&&point.shape.includes(r.id),id+' 图形不可用 '+r.id)
   }
   const image=readFileSync(join(dir,id+'.png'))
   assert(image.length>4096&&image.subarray(1,4).toString()==='PNG'&&image.readUInt32BE(16)===width&&image.readUInt32BE(20)>=v.height,id+' 截图尺寸')
   let exported=null
   if(withCsv.has(name)){
    const filename=mode==='--fault'&&name==='other'?width+'-first':id
    const text=readFileSync(join(dir,filename+'.csv'),'utf8')
    check(text[0],'\ufeff',id+' UTF-8 BOM')
    check(text.slice(-2),'\r\n',id+' 结尾换行')
    const [header,...csv]=text.slice(1,-2).split('\r\n').map(line=>line.split(','))
    check(header,[config.noun+'编号','组别',config.x,config.y],id+' 表头')
    for(const [n,row] of expected.entries()){
     check(csv[n]?.[0]??null,row.id,id+' 导出编号错配，行 '+(n+1))
     check(csv[n],[row.id,row.group,String(row.a),String(row.b)],id+' 导出值 '+row.id)
    }
    check(csv.length,expected.length,id+' 导出总行数')
    exported=csv.length
   }
   result.push({step:id,expected:independent(expected),actual:v.metric,ids,selected,exported,pass:true})
  }
 }
 if(record)save(join(dir,'verdict.json'),result)
 else check(get(join(dir,'verdict.json')),result,'逐步判定')
 console.log('通过 '+result.length+' 步，核对 24 张截图与 12 份真实下载 CSV。手算值 '+metrics.join(' / '))
 return result
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 try{audit(join(root,'rubric/evidence'),process.argv[2],process.argv[2]==='--save')}
 catch(e){console.error(e.message);process.exitCode=1}
}
