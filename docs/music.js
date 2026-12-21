export const playlist=[
 ['01-demis','데미스 시장'],
 ['02-wagon','이송준비!'],
 ['03-karan','카란의 슬픈 전설'],
 ['04-days','평화로운 나날']
];

// Keep one media element for the entire page, including every menu and gallery.
export function setupSound(button,icon,announce){
 const player=document.querySelector('#bgm');
 let track=0, state='ready', request=0;
 player.volume=.35;
 function display(next){
  state=next;
  const active=state==='starting'||state==='playing';
  const action=active?'배경음 끄기':'배경음 켜기';
  button.setAttribute('aria-pressed',String(active));
  button.setAttribute('aria-label',action);
  button.title=action+' · '+playlist[track][1];
  button.innerHTML=icon(active?'sound':'mute');
 }
 function select(index){
  track=index%playlist.length;
  player.src='assets/bgm/'+playlist[track][0]+'.mp3';
 }
 function pause(next){
  request++;
  display(next);
  player.pause();
 }
 async function play(automatic=false){
  if(document.hidden){display('hidden');return}
  const ticket=++request;
  if(player.error)select(track);
  display('starting');
  try{
   await player.play();
   if(ticket===request)display('playing');
  }catch(error){
   if(ticket!==request)return;
   if(automatic&&error.name==='NotAllowedError'){
    display('ready');
    return;
   }
   display('off');
   announce('재생하려면 소리 버튼을 다시 눌러 주세요.');
  }
 }
 button.onclick=()=>{
  if(state==='playing'||state==='starting')pause('off');
  else play();
 };
 player.addEventListener('ended',()=>{
  if(!player.ended||state==='off')return;
  select(track+1);
  play(true);
 });
 player.addEventListener('pause',()=>{
  if(player.paused&&!player.ended&&state==='playing')display('off');
 });
 player.addEventListener('error',()=>{
  if(state!=='playing')return;
  pause('off');
  announce('음악을 불러오지 못했어요. 소리 버튼을 다시 눌러 주세요.');
 });
 // A blocked initial play can be retried by the first gesture, never after
 // an explicit pause. Ignore the sound button here to avoid toggling twice.
 function unlock(event){
  if(state!=='ready'||button.contains(event.target))return;
  if(event.type==='keydown'&&(event.repeat||event.metaKey||event.altKey||event.ctrlKey))return;
  play(true);
 }
 for(const event of ['pointerup','click','keydown'])document.addEventListener(event,unlock,true);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   if(state==='playing'||state==='starting')pause('hidden');
  }else if(state==='hidden')play(true);
 });
 select(0);
 play(true);
}
