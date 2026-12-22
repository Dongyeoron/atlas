import {cities,months,festivalDay} from './guide-data.js';
const $=s=>document.querySelector(s);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const pressed=(node,yes)=>node.setAttribute('aria-pressed',String(yes));

export function setupRealm(){
 const dialog=$('#realm'),pane=$('#realmView'),art=$('#realmArt'),buttons=[];
 let w,h,base,k=1,x=.5,y=.5,selected=-1,down=null;
 const touches=new Map();
 function draw(animate=false){
  const side=base*k;
  if(!side)return;
  const limit=(v,size)=>side<=size?.5:clamp(v,size/(2*side),1-size/(2*side));
  x=limit(x,w);y=limit(y,h);
  art.style.transition=animate?'transform .35s var(--ease)':'none';
  art.style.transform='translate3d('+(w/2-side*x)+'px,'+(h/2-side*y)+'px,0) scale('+k+')';
  $('#realmScale').textContent=Math.round(100*k)+'%';
  $('#realmMinus').disabled=k<=1;
  $('#realmPlus').disabled=k>=5;
 }
 function size(){
  if(!dialog.open)return;
  w=pane.clientWidth;h=pane.clientHeight;base=Math.min(w,h);
  art.style.width=base+'px';draw();
 }
 function mark(i){
  selected=i;buttons.forEach((btn,n)=>pressed(btn,i===n));
  $('#cityDesc').textContent=i<0?'데미스 출발 기준 · 도시를 눌러 지도를 확대하세요.':cities[i][4];
 }
 function focus(i,animate=true){
  mark(i);
  if(i<0){k=1;x=y=.5}
  else{k=2.65;x=cities[i][2];y=cities[i][3]}
  draw(animate);
 }
 function zoom(f,ox=w/2,oy=h/2,nx=ox,ny=oy){
  const next=clamp(k*f,1,5);
  x+=(ox-w/2)/(base*k)-(nx-w/2)/(base*next);
  y+=(oy-h/2)/(base*k)-(ny-h/2)/(base*next);
  k=next;if(selected>=0)mark(-1);draw();
 }
 cities.forEach(([name,hours],i)=>{
  const btn=document.createElement('button');
  btn.innerHTML=name+'<small>'+(hours?hours+'시간':'수도')+'</small>';
  btn.onclick=()=>focus(selected===i?-1:i);
  buttons.push(btn);$('#towns').append(btn);
 });
 function open(i=-1){
  if(!art.hasAttribute('src'))art.src='assets/guide/kingdom.webp';
  dialog.showModal();size();focus(i,false);
 }
 $('#openRealm').onclick=()=>open();
 $('#realmFit').onclick=()=>focus(-1);
 $('#realmMinus').onclick=()=>zoom(1/1.35);
 $('#realmPlus').onclick=()=>zoom(1.35);
 function point(e){
  const b=pane.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top];
 }
 function gesture(){
  const [a,b]=touches.values();
  return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))]:[...a,0];
 }
 pane.addEventListener('pointerdown',e=>{
  if(e.button!==0||touches.size===2)return;
  const pt=point(e);down=touches.size?null:pt;
  touches.set(e.pointerId,pt);pane.setPointerCapture(e.pointerId);
 });
 pane.addEventListener('pointermove',e=>{
  if(!touches.has(e.pointerId))return;
  const p=point(e);
  if(down&&Math.hypot(down[0]-p[0],down[1]-p[1])<5)return;
  const old=gesture();down=null;touches.set(e.pointerId,p);
  const now=gesture();
  zoom(old[2]?now[2]/old[2]:1,old[0],old[1],now[0],now[1]);
 });
 function release(e){
  if(!touches.delete(e.pointerId))return;
  if(down&&e.type==='pointerup'){
   const dist=cities.map(c=>Math.hypot((c[2]-x)*k*base+w/2-down[0],(c[3]-y)*k*base+h/2-down[1]));
   const min=Math.min(...dist);
   if(min<Math.max(24,.115*base*k))focus(dist.indexOf(min));
  }
  down=null;
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])pane.addEventListener(type,release);
 pane.addEventListener('wheel',e=>{
  e.preventDefault();zoom(Math.exp(-e.deltaY*.002),...point(e));
 },{passive:false});
 pane.addEventListener('keydown',e=>{
  const vec={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowUp:[0,-40],ArrowDown:[0,40]}[e.key];
  if(vec)zoom(1,vec[0],vec[1],0,0);
  else if(e.key==='+'||e.key==='=')zoom(1.35);
  else if(e.key==='-')zoom(1/1.35);
  else if(e.key==='Home')focus(-1);
  else return;
  e.preventDefault();e.stopPropagation();
 });
 dialog.addEventListener('close',()=>{touches.clear();down=null});
 new ResizeObserver(size).observe(pane);
 return {open};
}

export function setupCalendar(realm){
 const sheet=$('#leaf'),grid=$('#dates'),chooser=$('#monthList'),text=$('#eventText');
 let index=0,started=false,start=null;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const buttons=months.map((m,i)=>{
  const b=document.createElement('button');
  b.innerHTML=(i+1)+'월<small>'+(m.name||'축제 없음')+'</small>';
  b.onclick=()=>{chooser.close();show(i,Math.sign(i-index))};
  $('#months').append(b);return b;
 });
 function show(value,dir=0){
  started=true;index=(value+12)%12;
  const event=months[index],month=index+1;
  buttons.forEach((b,i)=>pressed(b,i===index));
  $('#seasonArt').src='assets/guide/month-'+index+'.webp';
  $('#seasonArt').alt=event.artAlt||'';
  $('#monthLabel').textContent=month+'월';
  $('#pickMonth').setAttribute('aria-label',month+'월, 다른 달 선택');
  grid.setAttribute('aria-label',month+'월 달력');
  grid.replaceChildren();
  for(let day=1;day<=event.days;day++){
   const active=festivalDay(event,day);
   const el=document.createElement(active?'mark':'span');
   el.textContent=day;
   if(active){
    el.setAttribute('aria-label',month+'월 '+day+'일 '+event.name);
   }
   grid.append(el);
  }
  grid.classList.toggle('range',!!event.weeks);
  text.innerHTML=event.name?'<div class="eventDate"><button aria-haspopup="dialog" aria-label="'+event.city+' 지도에서 보기"><svg><use href="icons.svg#map"/></svg>'+event.city+'</button><i></i>'+event.date+'</div><h2>'+event.name+'</h2><p>'+event.info+'</p>':
    '<div class="eventDate">피커 왕국</div><h2>이달에는 축제가 없습니다.</h2>';
  if(event.name)text.querySelector('button').onclick=()=>realm.open(cities.findIndex(c=>c[0]===event.city));
  if(dir&&!reduce.matches){
   sheet.getAnimations().forEach(a=>a.cancel());
   sheet.animate([
    {transform:'perspective(880px) translateX('+dir*18+'%) rotateY('+dir*18+'deg)',opacity:.25,filter:'brightness(.62)'},
    {transform:'perspective(880px) translateX(0) rotateY(0)',opacity:1,filter:'brightness(1)'}
   ],{duration:375,easing:'cubic-bezier(.17,.75,.22,1)'});
  }
 }
 const turn=d=>show(index+d,d);
 $('#pickMonth').onclick=()=>chooser.showModal();
 $('#earlier').onclick=()=>turn(-1);$('#later').onclick=()=>turn(1);
 sheet.addEventListener('pointerdown',e=>{
  start=e.button===0&&e.isPrimary?{x:e.clientX,y:e.clientY,id:e.pointerId}:null;
 });
 sheet.addEventListener('pointercancel',()=>start=null);
 sheet.addEventListener('pointerup',e=>{
  if(!start||start.id!==e.pointerId)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
  if(Math.abs(dx)>42&&Math.abs(dx)>1.45*Math.abs(dy)){
   turn(dx<0?1:-1);
   const ignore=ev=>{ev.stopPropagation();ev.preventDefault()};
   sheet.addEventListener('click',ignore,{once:true,capture:true});
   setTimeout(()=>sheet.removeEventListener('click',ignore,true),200);
  }
 });
 return {turn,open(){if(!started)show(0)}};
}
