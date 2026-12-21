// In portrait the map is turned clockwise. Convert screen input back to map axes.
export function mapPoint(pane,event){
 const rect=pane.getBoundingClientRect();
 return document.body.classList.contains('turnedMap')
   ? [event.clientY-rect.top,rect.right-event.clientX]
   : [event.clientX-rect.left,event.clientY-rect.top];
}

export function swipe(el,change){
 let start=null;
 el.addEventListener('pointerdown',e=>{
  start=e.pointerType==='touch'&&e.isPrimary&&!e.target.closest('button,a,.strip')?{x:e.clientX,y:e.clientY}:null;
 });
 el.addEventListener('pointercancel',()=>start=null);
 el.addEventListener('pointerup',e=>{
  if(!start||!e.isPrimary||e.pointerType!=="touch")return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  start=null;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)change(dx<0?1:-1);
 });
}
