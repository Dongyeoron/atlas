import {shops,rumors,symbols,gradients} from './market-data.js';
import {mapPoint} from './gestures.js';

const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const halfWidth=p=>(p.name.replaceAll(' ','').length*34+(p.name.split(' ').length-1)*11+74)/2;
function badge(id,cx=0,r=44){
 return `<g transform="translate(${cx} 0)">
  <circle r="${r+1}" stroke="#251b0e" stroke-width="5" fill="#111b23"/>
  <circle r="${r}" fill="url(#shopNavy)" stroke="url(#shopTrim)" stroke-width="3"/>
  <circle r="${r-6}" stroke="#c19c61" stroke-width="1.5"/>
  <g transform="scale(${r/20}) translate(-12 -12)" stroke="#ffe09b" stroke-width="1.6">${symbols[id]}</g>
 </g>`;
}
export function plate(p){
 if(p.id==='fog')return `<path d="M0 -89L89 0L0 89L-89 0Z" fill="#101826a8" stroke="#f9d48f" stroke-width="2"/>
  <circle r="72" stroke="#efcd92" stroke-width="2" stroke-dasharray="3 9"/>${badge(p.id,0,55)}`;
 const w=halfWidth(p);
 const d=p.x<p.a?-1:1;
 return `<rect class="shopHit" x="${-w+(d<0?-48:0)}" width="${2*w+48}" fill="transparent"/>
  <rect x="-${w}" y="-35" rx="6" width="${2*w}" height="70" fill="#0e161e" stroke="#22170c" stroke-width="6"/>
  <rect x="-${w}" y="-35" rx="6" width="${2*w}" height="70" fill="url(#shopNavy)" stroke="url(#shopTrim)" stroke-width="2.7"/>
  <rect x="-${w-5}" y="-30" rx="2" width="${2*w-10}" height="60" stroke="#a58550"/>
  <text x="${-d*16}" y="12" text-anchor="middle" fill="#fff2d2" font-size="33" font-weight="700">${p.name}</text>
  ${badge(p.id,d*w)}`;
}
function marker(p){
 const mystery=p.id==='fog';
 const anchor=mystery?'<ellipse rx="278" ry="209" fill="url(#shopHaze)"/>':
 `<g class="leader"><path stroke="#211912" stroke-width="7"/><path stroke="#ffdf97" stroke-width="3"/></g>
  <circle r="34" fill="transparent"/>
  <g class="diamond" transform="rotate(45)"><rect x="-11" y="-11" width="22" height="22" fill="#0d1c26" stroke="#ffdc8d" stroke-width="2"/><rect x="-6" y="-6" width="12" height="12" fill="#ffd887"/></g>`;
 return `<g transform="translate(${p.x} ${p.y})" data-shop="${p.id}">${anchor}<g class="nameplate" tabindex="0" role="button" aria-controls="shopInfo" aria-label="${mystery?'뒷골목에 숨은 장소':p.name}" aria-pressed="false">${plate(p)}</g></g>`;
}
// Keep the gold diamond on the building as labels shrink to a readable size on zoom.
export function geometry(p,scale,phone=false){
 const normal=Math.min(2.08,clamp(scale,.43,.70)/scale);
 const size=phone&&p.id!=='fog'?normal*.6:normal;
 const factor=clamp(normal,.48,1.22);
 let dx=(p.a-p.x)*factor,dy=(p.b-p.y)*factor;
 if(scale<.34){
   // Separate the nameplates on small screens while leaving the map anchors fixed.
   const pos={bath:[421,203],pig:[975,101],hide:[1544,124],rust:[448,417],
     atlas:[1228,689],button:[958,892],smith:[1581,859]}[p.id];
   if(pos){
     const t=clamp((.34-scale)/.12,0,1);
     dx+=(pos[0]-p.x-dx)*t;dy+=(pos[1]-p.y-dy)*t;
   }
 }
 return {size,dx,dy,end:dx+Math.sign(p.x-p.a)*halfWidth(p)*size};
}
export function copy(p){
 const secret=p.id==='fog';
 const list=secret?`<dl class="alleyPlaces">${rumors.map(([type,name,description])=>
   `<div><dt><span>${type}</span> ${name}</dt><dd>${description}</dd></div>`
 ).join('')}</dl>`:'';
 return `<svg class="shopSeal" aria-hidden="true" viewBox="0 0 24 24">${symbols[p.id]}</svg>
  <div class="shopMeta">${p.region} · ${p.kind}</div><h2>${p.name}</h2><hr>
  ${list}<p${secret?' class="clue"':''}>${p.body}</p>`;
}

export function createMarket(){
 const $=s=>document.querySelector(s);
 const pane=$('#marketView'),sheet=$('#marketSheet'),art=$('#marketArt'),zones=$('#zones');
 const pins=$('#shopPins'),info=$('#shopInfo'),status=$('#marketStatus'),caption=$('#marketCaption');
 const bottomSheet=matchMedia('(max-width:699px) and (orientation:portrait)');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const pointers=new Map();
 let active=false,w=0,h=0,base=1,zoom=1,x=0,y=0,mode='',selected=null,origin=null,down=null,prev=null;
 let ready=false,zoneReady=false,phone=false;
 const useBottomSheet=()=>!phone&&bottomSheet.matches;
 pins.innerHTML=gradients+shops.map(marker).join('');
 const nodes=shops.map(p=>{
   const marker=pins.querySelector('[data-shop="'+p.id+'"]');
   const node=marker.querySelector('.nameplate');
   node.addEventListener('keydown',e=>{
     if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(p)}
   });
   node.addEventListener('click',e=>{if(e.detail===0)choose(p)});
   node.addEventListener('focus',()=>{
     if(down||!node.matches(':focus-visible'))return;
     const {dx,dy}=geometry(p,base*zoom,phone);
     const X=x+(p.x+dx)*base*zoom,Y=y+(p.y+dy)*base*zoom;
     if(X<90||X>w-90||Y<45||Y>h-45){
       x+=w/2-X;y+=h/2-Y;draw();
     }
   });
   return {node,hit:node.querySelector('.shopHit'),lines:marker.querySelectorAll('.leader path'),diamond:marker.querySelector('.diamond')};
 });
 function draw(animate=false){
   const scale=base*zoom,W=1920*scale,H=1080*scale;
   x=W<=w?(w-W)/2:clamp(x,w-W,0);
   const usable=selected&&useBottomSheet()?h-info.offsetHeight-18:h;
   y=H<=usable?(usable-H)/2:clamp(y,usable-H,0);
   sheet.style.transition=animate&&!reduce.matches?'transform .4s cubic-bezier(.2,.75,.2,1)':'none';
   sheet.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+zoom+')';
   if(mode==='detail')shops.forEach((p,i)=>{
     const {size,dx,dy,end}=geometry(p,scale,phone);
     const {node,hit,lines,diamond}=nodes[i];
     if(phone&&hit){
       // The visible sign is smaller. Keep a full 44px touch target, including the seal.
       const r=22/(size*scale);
       hit.setAttribute('y',-r);hit.setAttribute('height',2*r);
     }
     diamond?.setAttribute('transform','rotate(45) scale('+clamp(.49/scale,.78,1.95)+')');
     node.setAttribute('transform','translate('+dx+' '+dy+') scale('+size+')');
     lines.forEach(line=>line.setAttribute('d','M0 0L'+end+' '+dy));
   });
   caption.hidden=y<100||!!selected;
   caption.style.top=(y/2)+'px';
   $('#marketScale').textContent=Math.round(zoom*100)+'%';
   $('#marketMinus').disabled=zoom<=1;
   $('#marketPlus').disabled=zoom>=5;
 }
 function clear(){
   info.hidden=true;selected=null;
   nodes.forEach(({node})=>node.setAttribute('aria-pressed','false'));
 }
 function reset(animate=true){
   clear();origin=null;zoom=1;x=0;y=0;draw(animate);
 }
 function dismiss(){
   clear();
   if(origin){({x,y,zoom}=origin);origin=null;draw(true)}
 }
 function resize(){
   if(!active||!pane.clientWidth||!pane.clientHeight)return;
   const mobile=document.body.classList.contains('phoneMap');
   if(w===pane.clientWidth&&h===pane.clientHeight&&mobile===phone)return;
   const keep=w>0&&(phone||mobile);
   const prior=origin||{x,y,zoom};
   const cx=(w/2-prior.x)/base,cy=(h/2-prior.y)/base;
   phone=mobile;
   w=pane.clientWidth;h=pane.clientHeight;
   base=Math.min(w/1920,h/1080);
   sheet.style.width=base*1920+'px';sheet.style.height=base*1080+'px';
   if(!keep){reset(false);return}
   // Preserve the point under the centre and any open shop across phone rotation.
   const fitted={x:w/2-cx*base,y:h/2-cy*base,zoom:prior.zoom};
   if(selected){origin=fitted;focusShop(selected,false)}
   else{({x,y,zoom}=fitted);draw()}
 }
 function magnify(f,u=w/2,v=h/2,a=u,b=v){
   const next=clamp(zoom*f,1,5);
   x=a-(u-x)*next/zoom;y=b-(v-y)*next/zoom;zoom=next;draw();
 }
 function choose(p){
   if(mode!=='detail')return;
   if(p===selected){dismiss();return}
   if(!origin)origin={x,y,zoom};
   clear();selected=p;
   nodes[shops.indexOf(p)].node.setAttribute('aria-pressed','true');
   $('#shopCopy').innerHTML=copy(p);
   info.classList.toggle('left',p.x>1340);
   info.hidden=false;info.scrollTop=0;
   focusShop(p,true);
 }
 function focusShop(p,animate){
   const compact=useBottomSheet();
   zoom=Math.max(origin.zoom,clamp(.95/base,1.48,3.5));
   const {dx,dy}=geometry(p,base*zoom,phone);
   const targetX=p.x+dx/2,targetY=p.y+dy/2;
   // Centre the marker in the part of the map left uncovered by the information panel.
   const offset=phone?(info.offsetWidth+14)/2:w*.18;
   x=w/2+(compact?0:p.x>1340?offset:-offset)-targetX*base*zoom;
   y=h*(compact ? .29 : .5)-targetY*base*zoom;
   draw(animate);
 }
 function report(){
   const zone=mode==='district'&&!zoneReady;
   const target=!ready?art:zone?zones:null;
   status.hidden=!target;
   if(!target)return;
   if(target.complete&&!target.naturalWidth){
     status.innerHTML='지도를 불러오지 못했어요. <button>다시 시도</button>';
     status.querySelector('button').onclick=()=>{target.src=target.src;status.textContent='지도를 불러오는 중…'};
   }else status.textContent=zone?'구역을 불러오는 중…':'시장을 불러오는 중…';
 }
 function layer(next){
   mode=next;
   for(const key of ['district','detail'])$('#'+key).setAttribute('aria-pressed',String(mode===key));
   pins.style.display=mode==='detail'?'block':'none';
   zones.style.opacity=mode==='district'?1:0;
   zones.setAttribute('aria-hidden',String(mode!=='district'));
   reset(true);report();
 }
 art.onload=()=>{ready=true;report()};
 zones.onload=()=>{zoneReady=true;report()};
 art.onerror=zones.onerror=report;
 for(const key of ['district','detail'])$('#'+key).onclick=()=>layer(mode===key?'':key);
 $('#hideShop').onclick=()=>{const old=shops.indexOf(selected);dismiss();nodes[old]?.node.focus({preventScroll:true})};
 $('#marketFit').onclick=()=>reset();
 $('#marketPlus').onclick=()=>magnify(1.28);
 $('#marketMinus').onclick=()=>magnify(1/1.28);
 const point=e=>mapPoint(pane,e);
 function center(){
   const [a,b]=pointers.values();
   return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))]:[...a,0];
 }
 pane.addEventListener('pointerdown',e=>{
   if(e.button!==0||pointers.size>=2)return;
   pointers.set(e.pointerId,point(e));prev=center();
   down=pointers.size===1?{x:prev[0],y:prev[1],id:e.target.closest('[data-shop]')?.dataset.shop}:null;
   pane.setPointerCapture(e.pointerId);
 });
 pane.addEventListener('pointermove',e=>{
   if(!pointers.has(e.pointerId))return;
   const pos=point(e);
   if(down&&Math.hypot(pos[0]-down.x,pos[1]-down.y)<5)return;
   down=null;pointers.set(e.pointerId,pos);
   const curr=center();
   magnify(prev[2]?curr[2]/prev[2]:1,prev[0],prev[1],curr[0],curr[1]);prev=curr;
 });
 function release(e){
   if(!pointers.delete(e.pointerId))return;
   if(pointers.size)prev=center();
   if(down&&e.type==='pointerup'){
     const p=shops.find(item=>item.id===down.id);
     if(p)choose(p);else if(selected)dismiss();
   }
   down=null;
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])pane.addEventListener(event,release);
 pane.addEventListener('wheel',e=>{
   e.preventDefault();
   const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?h:1);
   magnify(Math.exp(-clamp(dy*(e.ctrlKey ? .006 : .0022),-.42,.42)),...point(e));
 },{passive:false});
 document.addEventListener('keydown',e=>{
   if(!active||e.altKey||e.metaKey||e.ctrlKey||$('dialog[open]'))return;
   const vec={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
   if(vec){x+=vec[0]*68;y+=vec[1]*68;draw()}
   else if(e.key==='+'||e.key==='=')magnify(1.25);
   else if(e.key==='-')magnify(.8);
   else if(e.key==='Home')reset();
   else if(e.key==='Escape'){
     if(selected)$('#hideShop').click();
     else if(mode)layer('');
     else location.hash='map';
   }else return;
   e.preventDefault();
 });
 new ResizeObserver(resize).observe(pane);
 return {
   show(){
     active=true;
     if(!art.hasAttribute('src')){art.src='assets/market-map.webp';zones.src='assets/market-zones.webp'}
     resize();layer('');pane.focus({preventScroll:true});
   },
   hide(){active=false;pointers.clear();down=null;prev=null}
 };
}
