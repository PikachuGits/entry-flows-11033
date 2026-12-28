export function validate(data){
 if(!Array.isArray(data)||!data.length)throw Error('输入需要非空数组')
 const ids=new Map()
 for(const [index,r] of data.entries()){
  const fail=why=>{throw Error(`输入第 ${index+1} 行 ${why}　${JSON.stringify(r)}`)}
  if(!r||typeof r!=='object'||Object.keys(r).sort().join(',')!=='a,b,group,id')fail('仅允许 id、group、a、b 四列')
  const {a,b,id,group}=r
  if(typeof id!=='string'||!/^221-[A-Z]$/.test(id))fail('编号格式错误')
  if(ids.has(id))fail('编号 '+id+' 与第 '+ids.get(id)+' 行重复')
  ids.set(id,index+1)
  if(!["目录站", "合作站"].includes(group))fail('组别错误')
  if(![a,b].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=99999))fail('需要 0 至 99999 的整数')
  if(!(b>0&&a<=b))fail('到站为正且有效数不得超过到站数')
 }
}
export const sum=(rows,k)=>rows.reduce((s,r)=>s+r[k],0)
export function calc(rows){
 if(!rows.length)return null;
 const A=sum(rows,'a'), B=sum(rows,'b');
 return 100*A/B
}
export function fmt(value){
 if(value===null)return '—'
 return String(Number(value.toFixed(2)))
}
