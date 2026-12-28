function point(r,content){
 return `<g data-id="${r.id}" tabindex="0" role="button" aria-pressed="${selected===r.id}" aria-label="${r.id} ${label(r)}，${r.a}，${r.b}" data-a="${r.a}" data-b="${r.b}"><title>${r.id} · ${label(r)}　${r.a} / ${r.b}</title>${content}</g>`
}
const txt=(x,y,s,anchor='start',more='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" ${more}>${s}</text>`;
const line=(x,y,X,Y,c='var(--line)',more='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" ${more}/>`;
const rect=(x,y,w,h,color,cl='',rad=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${color}" class="${cl}"/>`
const spot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="var(--paper)" stroke-width="1.6" class="node"/>`
const wrap=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" aria-label="入口流向图" xmlns="http://www.w3.org/2000/svg">${s}</svg>`
const dim=()=>[Math.max(290,$('chart').clientWidth),Math.max(210,$('chart').clientHeight)]
const pair=(a,b,c,d)=>`<div class="pair"><span>${a}<strong>${b}</strong></span><span>${c}<strong>${d}</strong></span></div>`
function summary(set,A,B){
 const score=calc(set);
 return `<div class="gauge" style="--fill:${score}%"><span>${A}<small> / ${B}</small></span></div>`+pair('有效',A,'未继续',B-A)
}
function plot(set){
 const [w,h]=dim(),step=h/set.length,x=w*.46,cx=w-45,y=h/2,mid=(x+cx)/2;
 const total=sum(set,'b');
 let s='';
 for(const [i,r] of set.entries()){
  const v=(i+.5)*step, rate=calc([r]),c=tone(r)
  const path=`M${x},${v}C${mid},${v} ${mid-9},${y} ${cx},${y}`;
  s+=point(r,rect(0,v-step/2+2,x,step-4,'transparent','hit target')+
   `<path d="${path}" stroke="${c}" fill="none" stroke-width="${Math.max(2,Math.min(22,42*r.b/total))}" opacity=".43"/>
   <path d="${path}" stroke="${c}" fill="none" stroke-width="1.5" stroke-dasharray="3 6"/>`+
   rect(2,v+5,x-22,5,'var(--line)')+rect(2,v+5,(x-22)*rate/100,5,c)+
   txt(2,v-4,r.id,'start','class="name"')+txt(x-20,v-4,fmt(rate)+'%','end','fill="var(--fg)"')+
   spot(x,v,7,c))
 }
 s+=`<circle cx="${cx}" cy="${y}" r="43" fill="var(--tint)"/><circle cx="${cx}" cy="${y}" r="36" fill="var(--accent)"/>`+txt(cx,y-4,'到站','middle','fill="white"')+txt(cx,y+15,total,'middle','fill="white" font-size="16" font-weight="bold"')
 return wrap(w,h,s)
}
