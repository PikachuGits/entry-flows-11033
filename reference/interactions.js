const $=id=>document.getElementById(id);
let group=0, selected='', special=false;
const label=r=>cfg.labels[r.id]||r.id;
const tone=r=>r.group===cfg.groups[1]?'var(--accent)':'var(--alt)';
const query=()=>$('search').value.trim().toLowerCase();
function subset(){
  const text=query()
  const set=rows.filter(r=>(!group||r.group===cfg.groups[group])&&
    (!text||[r.id,label(r),r.group].some(s=>s.toLowerCase().includes(text))))
  if(!special)return set;
  return set.filter(r=>r.a*2>=r.b)
}
function groupControl(){
  $('groups').innerHTML=cfg.groups.map((name,i)=>`<button id="group${i}" aria-pressed="${group===i}">${i?'<i></i>':''}${name}</button>`).join('')
}
function records(set){
 $('list').innerHTML=set.map(r=>`<tr data-row="${r.id}" aria-selected="${selected===r.id}">
  <td><button class="row-pick" aria-pressed="${selected===r.id}"><i style="background:${tone(r)}"></i><b>${r.id}</b><span>${label(r)} · ${r.group}</span></button></td>
  <td>${r.a}</td><td>${r.b}</td><td>${fmt(calc([r]))}<small>${cfg.unit}</small></td></tr>`).join('');
 $('empty').hidden=!!set.length;
}
function focusRecord(set){
 const pick=set.find(r=>r.id===selected);
 const top=[...set].sort((a,b)=>calc([b])-calc([a]))[0];
 const r=pick||top;
 const panel=$('detail')
 panel.dataset.key=pick?.id||''
 if(!r){panel.innerHTML='<h2>暂无明细</h2><p>请选择其他筛选条件。</p>';return}
 panel.innerHTML=`<div class="panel-top"><h2>${pick?'选中引荐页':'优质来源'}</h2>
    ${pick?'<button id="clear">取消选择</button>':'<span class="key">引荐路径</span>'}</div>
    <div class="spot"><b>${r.id}　${label(r)}</b><strong>${fmt(calc([r]))}${cfg.unit}</strong></div>
    <p>有效会话 ${r.a} 次　·　到站会话 ${r.b} 次</p>`;
 if(pick)$('clear').onclick=()=>{selected='';render()};
}
function render(){
 const set=subset()
 if(!set.some(r=>r.id===selected))selected='';
 const n=set.length;
 document.querySelectorAll('#groups button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===group)))
 $('mode').setAttribute('aria-pressed',String(special));
 $('metric').textContent=n?fmt(calc(set)):'—';
 $('unit').hidden=!n;
 $('export').disabled=!n
 $('count').textContent=`${n} / ${rows.length}`;
 $('current').textContent=cfg.groups[group]+((special||query())?' · 已筛选':'');
 $('message').textContent='数据保留原始精度，显示至多两位小数';
 const A=sum(set,'a'),B=sum(set,'b')
 $('more').innerHTML=n?summary(set,A,B):'<span class="blank">所选条件下无记录</span>'
 $('chart').innerHTML=n?plot(set):'<div class="blank">没有匹配的引荐页</div>';
 records(set);focusRecord(set);
}
function select(id){selected=id===selected?'':id;render()}
$('list').onclick=e=>{const el=e.target.closest('tr[data-row]');if(el){select(el.dataset.row);if(e.detail===0)document.querySelector('tr[data-row="'+el.dataset.row+'"] button')?.focus()}}
$('chart').onclick=e=>{const el=e.target.closest('[data-id]');if(el)select(el.dataset.id)}
$('chart').onkeydown=e=>{if(!['Enter',' '].includes(e.key))return;const id=e.target.dataset.id;if(id){e.preventDefault();select(id);document.querySelector('[data-id="'+id+'"]')?.focus()}}
$('groups').onclick=e=>{const b=e.target.closest('button');if(b){group=Number(b.id.slice(-1));render()}}
$('search').oninput=render
$('mode').onclick=()=>{special=!special; render()}
$('reset').onclick=()=>{group=0;special=false;selected='';$('search').value='';render()}
$('export').onclick=()=>{
 const set=subset();if(!set.length)return
 const lines=[[cfg.noun+'编号','组别',cfg.x,cfg.y],...set.map(r=>[r.id,r.group,r.a,r.b])]
 const csv='\ufeff'+lines.map(line=>line.join(',')).join('\r\n')+'\r\n'
 const href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
 const a=document.createElement('a')
 a.href=href;a.download=cfg.slug+'-'+group+'.csv'
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(href),3000)
 $('message').textContent='已导出 '+set.length+' 条原始记录'
}
groupControl();render();
const observer=new ResizeObserver(()=>{const set=subset();if(set.length)$('chart').innerHTML=plot(set)})
observer.observe($('chart'))
