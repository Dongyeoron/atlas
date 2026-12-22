import {swipe} from "./gestures.js";
import {cast,affiliations,chapters,places,voiceLine} from './content.js';
import {setupRealm,setupCalendar} from './guide.js';
import {createMarket} from './market.js';
import {createAtlas} from './map.js';
import {setupSound} from './music.js';
const $=selector=>document.querySelector(selector);
const $$=selector=>Array.from(document.querySelectorAll(selector));
const icon=name=>'<svg aria-hidden="true"><use href="icons.svg#'+name+'"/></svg>';
const src=name=>'assets/'+name+'.webp';
const setPressed=(selector,n)=>$$(selector).forEach((node,i)=>node.setAttribute('aria-pressed',i===n));
const restart=(node,cls='swap')=>{node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls)};
const gallery=$('#gallery');
let activePerson, activeChapter=0;
let timeout;
function announce(message){
  $('#message').textContent=message;
  $('#message').hidden=false;
  clearTimeout(timeout);
  timeout=setTimeout(()=>$('#message').hidden=true,2600);
}

const rail=$('#members'),castList=$('#castList');
const phone=matchMedia('(max-width:570px), (max-height:570px) and (max-width:1024px)');
const realm=setupRealm(),calendar=setupCalendar(realm);
const people=new Map(cast.map(p=>[p.id,p]));
const lastChoice=affiliations.map(group=>group.ids[0]);
let activeGroup=-1;
function portraitButton(group,id){
 const person=people.get(id);
 const button=document.createElement('button');
 button.dataset.id=id;
 button.innerHTML='<span class="face"><img loading="lazy" src="'+src(person.portrait)+'" alt=""></span>'+person.name;
 button.onclick=()=>{
  if(castList.open)castList.close();
  showPerson(group,id);
 };
 return button;
}
function buildDirectory(){
 $('#affiliations').replaceChildren();
 $('#everyone').replaceChildren();
 affiliations.forEach(({name,label,icon:mark,ids},group)=>{
  const tab=document.createElement('button');
  tab.innerHTML=icon(mark)+name;
  tab.title=label;
  tab.setAttribute('aria-controls','members');
  tab.onclick=()=>showPerson(group);
  $('#affiliations').append(tab);
  const box=document.createElement('div');
  box.innerHTML='<h3>'+icon(mark)+label+'</h3><div class="roster" role="group" aria-label="'+label+'"></div>';
  box.lastChild.append(...ids.map(id=>portraitButton(group,id)));
  $('#everyone').append(box);
 });
}
buildDirectory();
const backdrop=$('.portraitBackdrop');
let backdropRequest=0;
async function setBackdrop(person){
 const request=++backdropRequest;
 const layer=new Image();
 layer.alt='';
 layer.src=src(person.portrait);
 // Keep the old colors until the new image is ready, even on rapid swipes.
 try{await layer.decode()}catch{return}
 if(request!==backdropRequest)return;
 const previous=backdrop.lastElementChild;
 if(!previous||matchMedia('(prefers-reduced-motion:reduce)').matches){
  backdrop.replaceChildren(layer);return;
 }
 backdrop.replaceChildren(previous,layer);
 const fade=layer.animate([{opacity:0},{opacity:1}],{duration:460,easing:'ease-out'});
 fade.onfinish=()=>previous.remove();
}
function stepPerson(direction){
 const ids=affiliations[activeGroup].ids;
 const next=(ids.indexOf(activePerson.id)+direction+ids.length)%ids.length;
 showPerson(activeGroup,ids[next]);
}
function showPerson(group,id=lastChoice[group],animate=true){
 if(activePerson?.id===id)return;
 if(group!==activeGroup){
  const {ids,label}=affiliations[group];
  activeGroup=group;
  setPressed('#affiliations button',group);
  rail.setAttribute('aria-label',label+' 인물 선택');
  rail.replaceChildren(...ids.map(member=>portraitButton(group,member)));
  if(animate)restart(rail);
 }
 const p=people.get(id);
 lastChoice[group]=id;
 activePerson=p;
 $('#characters').dataset.person=p.id;
 $('#portrait').src=src(p.portrait);
 setBackdrop(p);
 $('#portrait').alt=p.art;
 const labels=[icon(p.symbol)+p.role,p.age&&p.age+'세',p.height&&p.height+' cm'].filter(Boolean);
 $('#bio').innerHTML='<div class="roman" lang="en">'+p.roman+'</div><h1>'+p.full+'</h1>'+
  '<div class="facts">'+labels.map(text=>'<span>'+text+'</span>').join('')+'</div>'+
  '<p class="voice">'+voiceLine(p)+'</p><p class="biography">'+p.bio+'</p>';
 $$('.roster button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));
 if(animate){restart($('#bio'));restart($('#characters .scene'),'enter')}
}
$('#openCast').onclick=()=>castList.showModal();
function showStory(index,animate=true){
 const chapter=chapters[index];
 activeChapter=index;
 $('#landscape').src=src(chapter.src);
 $('#landscape').alt=chapter.alt;
 $('#story').innerHTML='<div class="roman" lang="en">'+chapter.roman+'</div><h1>'+chapter.title+'</h1><div class="text">'+chapter.text.map(p=>'<p>'+p+'</p>').join('')+'</div>';
 setPressed('.chapters button',Math.min(index,2));
 setPressed('#placeList button',index-2);
 if(animate){restart($('#story'));restart($('#world .scene'),'enter')}
}
function setupChapters(){
 const list=$('#placeList');
 chapters.slice(0,2).forEach((chapter,i)=>{
   const button=document.createElement('button');
   button.innerHTML=icon(chapter.icon)+(chapter.short||chapter.title);
   button.onclick=()=>{if(i!==activeChapter)showStory(i)};
   $('.chapters').append(button);
 });
 const more=document.createElement('button');
 more.innerHTML=icon('grid')+'주요 장소';
 more.setAttribute('aria-haspopup','dialog');
 more.setAttribute('aria-controls','locations');
 more.onclick=()=>{
   if(!list.children.length)chapters.slice(2).forEach((entry,j)=>{
     const item=document.createElement('button');
     item.innerHTML='<img src="'+src(entry.src)+'" alt=""><span>'+entry.title+'</span>';
     item.onclick=()=>{$('#locations').close();showStory(j+2)};
     list.append(item);
   });
   setPressed('#placeList button',activeChapter-2);
   $('#locations').showModal();
 };
 $('.chapters').append(more);
}
setupChapters();
$('#openArt').onclick=()=>{
 const person=activePerson;
 $('#artTitle').textContent=person.full+' · 원화';
 $('#artImage').src=src(person.portrait);
 $('#artImage').alt=person.art;
 gallery.showModal();
};
$$('dialog').forEach(d=>{
 d.querySelector('.dismiss').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};
});
$('#help').onclick=()=>$('#guide').showModal();
swipe($('#characters'),stepPerson);
swipe($('#world'),d=>showStory((activeChapter+d+chapters.length)%chapters.length));
function horizontalKey(event){
 if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
 const d=event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:0;
 if(!d)return;
 if($('dialog[open]')||currentView==='map'||currentView==='market')return;
 if(event.target.closest('nav')){
   const nav=$$('nav a:not([hidden])'),index=nav.indexOf(event.target);
   nav[(index+d+nav.length)%nav.length].focus();return;
 }
 if(currentView==='festival'){event.preventDefault();calendar.turn(d);return}
 const isCast=currentView==='characters';
 if(isCast&&event.target.closest('#affiliations')){
   showPerson((activeGroup+d+affiliations.length)%affiliations.length);
   $('#affiliations [aria-pressed=true]').focus();
   return;
 }
 if(isCast)stepPerson(d);
 else showStory((activeChapter+d+chapters.length)%chapters.length);
 if(event.target.closest('.roster,.chapters'))$(isCast?'.strip .roster [aria-pressed=true]':'.chapters [aria-pressed=true]').focus();
}
document.addEventListener('keydown',horizontalKey);
const atlas=createAtlas(places,icon,()=>{location.hash='market'});
const market=createMarket();
let currentView;
const portrait=matchMedia('(orientation:portrait)');
function mapLayout(){
 const mobile=phone.matches&&(currentView==='map'||currentView==='market');
 document.body.classList.toggle('phoneMap',mobile);
 document.body.classList.toggle('turnedMap',mobile&&portrait.matches);
}
function updateLayout(){
 document.body.classList.toggle('phone',phone.matches);
 mapLayout();
}
phone.addEventListener('change',updateLayout);
portrait.addEventListener('change',mapLayout);
updateLayout();
function navigate(){
 const page=location.hash.slice(1);
 const next=['characters','map','market','festival'].includes(page)?page:'world';
 if(currentView===next)return;
 $$('dialog[open]').forEach(d=>d.close());
 const returning=currentView==='market'&&next==='map';
 const navPage=next==='market'?'map':next;
 currentView=next;
 mapLayout();
 $$('main>section').forEach(s=>s.hidden=s.id!==next);
 $$('nav a').forEach(a=>a.hash==='#'+navPage?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(next==='world'&&!$('#landscape').hasAttribute('src'))showStory(activeChapter,false);
 if(next==='characters'&&!activePerson)showPerson(0,undefined,false);
 if(next==='festival')calendar.open();
 $('#openCast').hidden=next!=='characters';
 if(next==='map')atlas.show();
 else atlas.hide();
 if(next==='market')market.show();
 else market.hide();
 if(returning)document.querySelector('.fastNav button').focus({preventScroll:true});
 restart($('#'+next),'enter');
 document.title=(next==='market'?'데미스 시장':$('nav [aria-current]').textContent)+' | 아틀라스 이송 총관';
}
window.addEventListener('hashchange',navigate);
navigate();

const full=$('#full');
function fullMode(){
 const active=!!document.fullscreenElement;
 const name=active?'전체 화면 종료':'전체 화면';
 full.innerHTML=icon(active?'restore':'full');
 full.setAttribute('aria-label',name);full.title=name;
}
if(!document.fullscreenEnabled)full.hidden=true;
document.addEventListener('fullscreenchange',fullMode);
full.onclick=async()=>{
 try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else await document.documentElement.requestFullscreen();
 }catch{announce('현재 브라우저에서 전체 화면을 사용할 수 없어요.')}
};
setupSound($('#sound'),icon,announce);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 for(let i=0;i<28;i++){
   const dust=document.createElement('b'),size=1+Math.random()*2.2;
   Object.assign(dust.style,{left:Math.random()*98+'%',top:Math.random()*100+'%',width:size+'px',height:size+'px',animationDuration:(9+Math.random()*10)+'s',animationDelay:(-Math.random()*19)+'s'});
   $('.motes').append(dust);
 }
}
