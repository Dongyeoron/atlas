import {mapPoint} from './gestures.js';

export function createAtlas(places,icon,enterMarket){
 const $=s=>document.querySelector(s);
 const pane=$('.atlas'),city=$('#city'),panel=$('#place'),status=$('#mapStatus');
 const pressed=el=>el.setAttribute('aria-pressed','false');
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
 const minimal=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,base=0,ratio=4/3;
 let camera={k:1,x:0,y:0},target=-1,pending=null,moving,active=false,opened=false,sized=false;
 let down=null,moved=false,previous=null;
 const pointers=new Map();
 const pins=[],shortcuts=[];
 const title=$(".mapTitle");
 const maxK=6;
 for(const [i,p] of places.entries()){
  const pin=document.createElement('button');
  pin.className='pin';
  pin.innerHTML='<span class="seal">'+icon(p.id)+'</span><span class="label">'+p.name+'</span>';
  pin.setAttribute('aria-controls',p.id==='market'?'market':'place');pressed(pin);
  pin.addEventListener('click',event=>{if(event.detail===0)select(i)});
  pin.addEventListener('focus',e=>{
   if(!e.target.matches(':focus-visible')||down)return;
   const x=camera.x+p.x*base*camera.k,y=camera.y+p.y*base*camera.k/ratio;
   if(x<80||x>w-80||y<100||y>h-115){
    stop();camera=bound(camera.k,w*.5-p.x*base*camera.k,h*.51-p.y*base*camera.k/ratio);draw();
   }
  });
  $('#pins').append(pin);pins.push(pin);
  const button=document.createElement('button');
  button.innerHTML=icon(p.id)+p.name;
  button.setAttribute('aria-controls',p.id==='market'?'market':'place');pressed(button);
  button.onclick=()=>select(i);
  $('.fastNav').append(button);shortcuts.push(button);
 }
 function bound(k,x,y){
   const W=base*k,H=W/ratio;
   return {k,x:W<=w?(w-W)/2:clamp(x,w-W,0),y:H<=h?(h-H)/2:clamp(y,h-H,0)};
 }
 function draw(){
   const {x,y,k}=camera,W=base*k,H=W/ratio;
   title.hidden=w>740||y<104;
   title.style.top=(y*.54)+"px";
   city.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+(W/4800)+')';
   places.forEach((p,i)=>{
     const left=x+p.x*W,top=y+p.y*H;
     pins[i].style.transform='translate3d('+left+'px,'+top+'px,0) translate(-50%,-100%)';
     pins[i].style.zIndex=String((target===i?3:1));
   });
   $('#scale').textContent=Math.round(k*100)+'%';
   $('#minus').disabled=k<=1.00001;
   $('#plus').disabled=k>=maxK-.00001;
 }
 function stop(){cancelAnimationFrame(moving);moving=null;pending=null}
 function go(to,ms=460){
   stop();
   if(!ms||minimal.matches){camera=to;draw();return}
   pending=to;const start=performance.now(),from={...camera};
   function tick(t){
     const a=Math.min(Math.max(0,(t-start)/ms),1);
     const p=1-Math.pow(1-a,3);
     for(const k of ['k','x','y'])camera[k]=from[k]+p*(to[k]-from[k]);
     draw();
     if(a<1)moving=requestAnimationFrame(tick);
     else{camera=to;moving=null;pending=null;draw()}
   }
   moving=requestAnimationFrame(tick);
 }
 function zoom(factor,px=w/2,py=h/2,nx=px,ny=py){
   stop();
   const k=clamp(camera.k*factor,1,maxK),s=k/camera.k;
   camera=bound(k,nx-(px-camera.x)*s,ny-(py-camera.y)*s);draw();
 }
 function overview(){
   const k=Math.min(Math.max(w/base,h*ratio/base),w/base*(w<600?1.26:1.44),h*ratio/base*1.44);
   const W=base*k,H=W/ratio;
   const top=document.body.classList.contains('phoneMap')?76-places[2].y*H:-Infinity;
   return bound(k,w/2-.555*W,Math.max(top,h/2-.433*H));
 }
 function size(){
   const width=pane.clientWidth,height=pane.clientHeight;
   if(!active||!width||!height||(width===w&&height===h&&sized))return;
   const oldW=base*camera.k;
   const cx=(w/2-camera.x)/oldW,cy=(h/2-camera.y)/oldW*ratio;
   w=width;h=height;base=Math.min(w,h*ratio);
   city.style.width='4800px';
   if(!sized){go(overview(),0);sized=true}
   else if(target>=0)focusPlace(target,0);
   else go(bound(camera.k,w/2-cx*base*camera.k,h/2-cy*base*camera.k/ratio),0);
 }
 function focusPlace(i,duration){
   const p=places[i],tall=w/h<1;
   const phone=document.body.classList.contains('phoneMap');
   const aim=phone?(w+panel.offsetLeft+panel.offsetWidth)/2:w*(tall?.49:.615);
   const k=clamp(Math.max(w/base,h*ratio/base)*(tall?1.52:1.63),phone?Math.max(1.68,aim/(p.x*base)):1.68,4.25);
   go(bound(k,aim-p.x*base*k,h*(tall?.4:.52)-p.y*base*k/ratio),duration);
 }
 function mark(i){
   [...pins,...shortcuts].forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j%places.length===i)));
 }
 function select(i){
   if(places[i].id==='market'){stop();clear();enterMarket();return}
   target=i;
   const place=places[i];
   mark(i);
   $('#placeText').innerHTML='<h2>'+icon(place.id)+place.name+'</h2><p>'+place.info+'</p>';
   panel.hidden=false;focusPlace(i,520);
 }
 function clear(){
   target=-1;panel.hidden=true;mark(-1);
 }
 $('#hidePlace').onclick=()=>{const old=target;clear();shortcuts[old]?.focus({preventScroll:true})};
 $('#fit').onclick=()=>{clear();go(bound(1,0,0))};
 $('#plus').onclick=()=>zoom(1.28);
 $('#minus').onclick=()=>zoom(1/1.28);
 pane.addEventListener('wheel',e=>{
   if(e.deltaY===0)return;
   e.preventDefault();
   const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?h:1);
   zoom(Math.exp(clamp(-dy*(e.ctrlKey?.006:.0022),-.42,.42)),...mapPoint(pane,e));
 },{passive:false});
 const getPoint=e=>{
  const [x,y]=mapPoint(pane,e);
  return {x,y};
 };
 function pair(){
   const [a,b]=[...pointers.values()];
   return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
 }
 pane.addEventListener('pointerdown',e=>{
   if(e.button!==0||pointers.size>=2)return;
   stop();
   const point=getPoint(e);
   if(!pointers.size){
    down={...point,pin:pins.indexOf(e.target.closest('.pin'))};
    moved=false;
   }
   pointers.set(e.pointerId,point);pane.setPointerCapture(e.pointerId);
   if(pointers.size===2){previous=pair();moved=true}
 });
 pane.addEventListener('pointermove',e=>{
   if(!pointers.has(e.pointerId))return;
   const point=getPoint(e),old=pointers.get(e.pointerId);
   if(!moved&&Math.hypot(point.x-down.x,point.y-down.y)<5)return;
   moved=true;pane.classList.add('dragging');
   pointers.set(e.pointerId,point);
   if(pointers.size===2){
    const now=pair();zoom(now.d/previous.d,previous.x,previous.y,now.x,now.y);previous=now;
   }else{
    camera=bound(camera.k,camera.x+point.x-old.x,camera.y+point.y-old.y);draw();
   }
 });
 function finish(e){
   if(!pointers.delete(e.pointerId))return;
   if(!pointers.size){
    pane.classList.remove('dragging');
    if(!moved&&down&&e.type==='pointerup'){
      if(down.pin!==-1)select(down.pin);
      else{
       const x=(down.x-camera.x)/(base*camera.k),y=(down.y-camera.y)*ratio/(base*camera.k);
       let area=-1;
       if(x>.21&&x<.49&&y>.10&&y<.395)area=1;
       if(x>.545&&x<.96&&y>.065&&y<.407)area=2;
       // The market includes the shop roofs around the central crossroads.
       if(y>.403 && y<.85 && x>.113+Math.max(0,y-.67)*.54 &&
          x<.705-Math.max(0,y-.66)*.76 && (y<.775||x<.54))area=0;
       if(area!==-1&&target!==area)select(area);else clear();
      }
    }
    down=null;previous=null;moved=false;
   }
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])pane.addEventListener(type,finish);
 document.addEventListener('keydown',e=>{
   if(!active||e.altKey||e.ctrlKey||e.metaKey||$('dialog[open]'))return;
   const vec={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
   if(vec){
     stop();camera=bound(camera.k,camera.x+vec[0]*68,camera.y+vec[1]*68);draw();
   }else if(e.key==='+'||e.key==='=')zoom(1.25);
   else if(e.key==='-')zoom(.8);
   else if(e.key==='Home')$('#fit').click();
   else if(e.key==='Escape')clear();
   else return;
   e.preventDefault();
 });
 new ResizeObserver(size).observe(pane);
 city.onload=()=>{ratio=city.naturalWidth/city.naturalHeight;status.hidden=true;$('#map').classList.add('loaded');size()};
 city.onerror=()=>{status.innerHTML='지도를 불러오지 못했어요. <button>다시 시도</button>';status.querySelector('button').onclick=()=>{status.textContent='지도를 불러오는 중…';city.src='assets/demis.webp'}};
 return {
  show(){
   active=true;
   if(!opened){opened=true;city.src='assets/demis.webp'}
   size();
  },
  hide(){if(pending)go(pending,0);active=false;stop();pointers.clear();down=null;previous=null;pane.classList.remove('dragging')}
 };
}
