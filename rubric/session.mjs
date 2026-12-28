// 两个浏览器入口共用操作与采样协议。只读显示值和原始导出，不调用应用计算函数。
export function inspect(){
 const q=s=>document.querySelector(s);
 const boxes=[]
 for(const el of document.querySelectorAll('#chart text')){
  const b=el.getBoundingClientRect()
  boxes.push({text:el.textContent,left:b.left,top:b.top,right:b.right,bottom:b.bottom})
 }
 const clashes=[]
 for(const [i,a] of boxes.entries())for(const b of boxes.slice(i+1)){
   if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)clashes.push([a.text,b.text])
 }
 const clipping=[]
 for(const el of document.querySelectorAll('h1,h2,.controls,button,.finder,th,td,#detail,.panel-top,#chart,.main-card,.pair')){
  const b=el.getBoundingClientRect()
  if(b.width && (el.scrollWidth>el.clientWidth+1||b.left<-.5||b.right>innerWidth+.5))clipping.push(el.id||el.className||el.tagName)
 }
 function point(el){
  const n=el.querySelector('.node')||el.querySelector('.target')
  const b=n.getBoundingClientRect()
  return {id:el.dataset.id,a:Number(el.dataset.a),b:Number(el.dataset.b),selected:el.getAttribute('aria-pressed')==='true',x:Math.round(b.x*100)/100,y:Math.round((b.y+scrollY)*100)/100,shape:el.outerHTML.slice(0,600)}
 }
 return {width:innerWidth,height:innerHeight,scroll:document.documentElement.scrollWidth,
   clashes,clipping,metric:q('#metric').textContent,enabled:!q('#export').disabled,
   unit:q('#unit').hidden?'':q('#unit').textContent,empty:!q('#empty').hidden,current:q('#current').textContent,
   group:q('#groups button[aria-pressed=true]').textContent,
   selected:q('#detail').dataset.key,detail:q('#detail').textContent,
   points:[...document.querySelectorAll('#chart [data-id]')].map(point),
   rows:[...document.querySelectorAll('tbody tr')].map(el=>({id:el.dataset.row,active:el.getAttribute('aria-selected')==='true',text:el.cells[0].textContent,a:Number(el.cells[1].textContent),b:Number(el.cells[2].textContent),metric:el.cells[3].textContent}))}
}
export async function collect(setup,driver){
 const {files,dir,key}=setup;
 for(const width of [1280,390]){
  const session=await driver(width,width===1280?900:844)
  const {open,click,fill,snapshot,download,save,finish}=session;
  const records=[]
  async function step(name,exporting=false){
    const prefix=width+'-'+name
    const point=await snapshot(dir+'/'+prefix+'.png')
    if(exporting)await download(dir+'/'+prefix+'.csv')
    records.push({name,...point})
    await save(dir+'/'+width+'.json',records)
  }
  try{
   await open(files[0]);await step('all',true)
   await click('#group1');await step('first',true)
   await click('#chart [data-id="'+key+'"] .target');await step('pick')
   await click('#group2');await step('other',true)
   await fill('#search','no-match');await step('empty')
   await click('#reset');await step('reset')
   await click('#mode');await step('special')
   await click('#reset');await fill('#search',key);await step('query')
   await click('tr[data-row="'+key+'"] button');await step('row')
   await open(files[1]);await click('#group1');await step('changed',true)
   await click('#group2');await step('stable',true)
   await open(files[2]);await click('#group1');await step('restored',true)
  }finally{await finish()}
 }
}
