// Clip the white studio backdrop at display time. Interior highlights stay opaque.
// The gallery and thumbnails always render the unmodified original files.
const masks=new Map();
function outline(img,url){
 const w=img.naturalWidth, h=img.naturalHeight, n=w*h;
 const canvas=document.createElement('canvas');
 canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,0,0);
 const pixels=ctx.getImageData(0,0,w,h),data=pixels.data;
 const id=url.split("/").pop().split("-")[0];
 const queue=new Int32Array(n);
 let start=0,end=0;
 function test(i){
  const p=i*4;
  // The brightest blond strands meet the edge of the canvas. Protect the crown.
  if(id==="horus" && i<w*h*.19){
   const x=(i%w)/w,y=Math.floor(i/w)/h;
   if(x>.385 && x<Math.min(.606,.564+.8*y))return;
  }
  if(!data[p+3]||data[p]<231||data[p+1]<231||data[p+2]<231)return;
  data[p+3]=0;
  queue[end++]=i;
 }
 // Seed the backdrop from either side, keeping highlights at the top
 // of the hair and the open neck of the white shirt away from the flood.
 const edges={
  horus:[.203,.625,.375],bram:[.31,.659,.403],marlok:[.344,.655,.275],
  lennox:[.347,.645,.32],elio:[.358,.682,.433],arthur:[.277,.699,.36],
  everard:[.258,.721,.45],felix:[.275,.81,.57]
 };
 const [left,right,below]=edges[id]||[0,1,0];
 for(let y=0;y<h;y++){
  if(y<h*.49||id!=='horus')test(y*w+w-1);
  if(y<h*.74||id!=='horus')test(y*w);
  if(y>=h*below)continue;
  // Between the outer loose strands, only neutral studio white can begin
  // another region. Thinner dark lines and tinted glints are left intact.
  for(let x=0;x<w;x+=3){
   if(x>left*w&&x<right*w)continue;
   const p=(y*w+x)*4;
   if(data[p]>248&&data[p+1]>248&&data[p+2]>248&&Math.abs(data[p]-data[p+2])<4)test(y*w+x);
  }
 }
 if(id==='lennox'){
  for(let y=Math.floor(h*.39);y<.57*h;y++)for(let x=Math.floor(w*.64);x<.83*w;x++)test(y*w+x);
 }
 if(id==='rogan'){
  // White backdrop visible between the great helm and raised arms.
  for(const [x,y] of [[.38,.249],[.635,.236],[.651,.241],[.394,.24]])test(Math.floor(h*y)*w+Math.floor(w*x));
 }
 if(id==='elio')test(Math.floor(h*.527)*w+Math.floor(w*.416));
 while(start<end){
  const i=queue[start++];
  if(i%w)test(i-1);
  if((i+1)%w)test(i+1);
  if(i>=w)test(i-w);
  if(i+w<n)test(i+w);
 }
 // Smooth only the boundary, never key out white inside the figure.
 for(let j=0;j<end;j++){
  const i=queue[j];
  for(const k of [i-1,i+1,i-w,i+w]){
   if(k<0||k>=n||Math.abs(i%w-k%w)>1)continue;
   const p=k*4;
   if(data[p+3])data[p+3]=Math.min(data[p+3],(244-Math.min(data[p],data[p+1],data[p+2]))*1.5);
  }
 }
 for(let i=0;i<n*4;i+=4)data[i]=data[i+1]=data[i+2]=255;
 ctx.putImageData(pixels,0,0);
 return canvas.toDataURL();
}
let current=0;
export async function paint(img,url,clip){
 const ticket=++current;
 img.style.visibility='hidden';
 img.src=url;
 img.style.removeProperty('mask-image');
 try{
  await img.decode();
  if(ticket!==current||!clip)return;
  if(!masks.has(url))masks.set(url,outline(img,url));
  img.style.maskImage='url('+masks.get(url)+')';
 }catch{
  // Ordinary image elements also work if canvas readback is disabled.
 }finally{if(ticket===current)img.style.visibility=''}
}
