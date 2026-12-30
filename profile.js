"use strict";
document.documentElement.classList.add("js-enabled");
const theme=document.querySelector(".theme-btn");
function setTheme(dark){document.documentElement.dataset.theme=dark?"dark":"light";theme?.setAttribute("aria-pressed",String(dark));theme?.setAttribute("aria-label",dark?"Chuyển sang chế độ sáng":"Chuyển sang chế độ tối")}
try{setTheme(localStorage.getItem("bhh-theme")==="dark")}catch{setTheme(false)}
theme?.addEventListener("click",()=>{const dark=document.documentElement.dataset.theme!=="dark";setTheme(dark);try{localStorage.setItem("bhh-theme",dark?"dark":"light")}catch{}});
const menu=document.querySelector(".menu-btn"),nav=document.getElementById("nav");
function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false")}
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav?.classList.contains("open")){closeMenu();menu.focus()}});
const input=document.getElementById("catalog-search"),cards=[...document.querySelectorAll("#search-grid [data-search]")],empty=document.querySelector(".no-results");
function normalized(value){return value.toLocaleLowerCase("vi").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}
input?.addEventListener("input",()=>{const q=normalized(input.value.trim());let shown=0;for(const card of cards){card.hidden=!normalized(card.dataset.search).includes(q);if(!card.hidden)shown++}if(empty)empty.hidden=shown!==0});
const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();


const audio=document.getElementById("bhh-audio"),musicBtn=document.querySelector(".music-btn"),panel=document.getElementById("music-panel"),play=document.getElementById("music-play"),volume=document.getElementById("music-volume"),status=document.getElementById("music-status"),close=document.querySelector(".music-close"),select=document.getElementById("track-select"),title=document.getElementById("track-title"),time=document.getElementById("track-time"),seek=document.getElementById("music-seek"),modeBtn=document.getElementById("music-mode");
const tracks=[{title:"Bình yên",file:"/assets/bhh-ambient.mp3"},{title:"Đêm trên mạng",file:"/assets/dem-tren-mang.mp3"},{title:"Mây qua phố",file:"/assets/may-qua-pho.mp3"},{title:"Tín hiệu xanh",file:"/assets/tin-hieu-xanh.mp3"}];
let selected=0,mode="all",pendingPosition=0,intended=false;
const fmt=n=>Number.isFinite(n)?String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.floor(n%60)).padStart(2,"0"):"00:00";
function showTime(){if(time)time.textContent=fmt(audio.currentTime)+" / "+fmt(audio.duration);if(seek){seek.value=Number.isFinite(audio.duration)&&audio.duration>0?String(audio.currentTime/audio.duration*100):"0";seek.disabled=!Number.isFinite(audio.duration)}}
function trackState(message){const on=audio&&!audio.paused;musicBtn?.setAttribute("aria-pressed",String(on));musicBtn?.setAttribute("aria-label",on?"Tắt nhạc nền":"Bật nhạc nền");if(play)play.textContent=on?"Ⅱ Dừng":"▶ Phát";panel?.classList.toggle("playing",Boolean(on));if(status)status.textContent=message||(on?"Đang phát: "+tracks[selected].title:"Nhạc nền đang tắt.")+(mode==="all"?" · Luân phiên":" · Lặp một bài");if(modeBtn){modeBtn.textContent=mode==="all"?"↻":"↻1";modeBtn.title=mode==="all"?"Luân phiên tất cả bài":"Lặp một bài";modeBtn.setAttribute("aria-label","Đổi chế độ phát: "+modeBtn.title)}showTime()}
function rememberAudio(){try{sessionStorage.setItem("bhh-audio-pos",String(audio.currentTime||0));sessionStorage.setItem("bhh-audio-track",String(selected));sessionStorage.setItem("bhh-audio-on",intended?"1":"0");localStorage.setItem("bhh-audio-mode",mode)}catch{}}
async function startMusic(){intended=true;try{await audio.play();trackState();rememberAudio()}catch{intended=false;trackState("Nhấn Phát để bắt đầu nhạc nền.");rememberAudio()}}
function toggleMusic(){if(audio.paused)startMusic();else{intended=false;audio.pause();trackState();rememberAudio()}}
function setTrack(index,go=false,offset=0){selected=(index+tracks.length)%tracks.length;pendingPosition=offset;audio.pause();audio.src=tracks[selected].file;audio.load();select.value=String(selected);title.textContent=tracks[selected].title;intended=go;trackState();rememberAudio();if(go)startMusic()}
if(audio&&musicBtn&&panel&&select){
 let resume=false,pos=0;try{const v=Number(localStorage.getItem("bhh-volume")||".35");audio.volume=Number.isFinite(v)?Math.min(1,Math.max(0,v)):.35;volume.value=String(audio.volume);resume=sessionStorage.getItem("bhh-audio-on")==="1";pos=Number(sessionStorage.getItem("bhh-audio-pos")||0);const idx=Number(sessionStorage.getItem("bhh-audio-track")||0);selected=Number.isInteger(idx)&&idx>=0&&idx<tracks.length?idx:0;mode=localStorage.getItem("bhh-audio-mode")==="one"?"one":"all"}catch{audio.volume=.35}
 audio.addEventListener("loadedmetadata",()=>{if(Number.isFinite(pendingPosition)&&pendingPosition>0&&audio.duration)audio.currentTime=Math.min(pendingPosition,Math.max(0,audio.duration-.05));pendingPosition=0;showTime()});
 audio.addEventListener("timeupdate",showTime);
 audio.addEventListener("ended",()=>{if(!intended)return;if(mode==="one"){audio.currentTime=0;startMusic()}else setTrack(selected+1,true)});
 audio.addEventListener("play",()=>trackState());audio.addEventListener("pause",()=>trackState());audio.addEventListener("error",()=>trackState("Không tải được bài nhạc. Thử chọn bài khác."));
 musicBtn.addEventListener("click",()=>{panel.hidden=false;toggleMusic()});play.addEventListener("click",toggleMusic);close.addEventListener("click",()=>{panel.hidden=true;musicBtn.focus()});
 document.getElementById("music-prev").addEventListener("click",()=>setTrack(selected-1,!audio.paused));
 document.getElementById("music-next").addEventListener("click",()=>setTrack(selected+1,!audio.paused));
 select.addEventListener("change",()=>setTrack(Number(select.value),!audio.paused));
 modeBtn.addEventListener("click",()=>{mode=mode==="all"?"one":"all";trackState();rememberAudio()});
 seek.addEventListener("input",()=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(seek.value)/100});
 volume.addEventListener("input",()=>{audio.volume=Number(volume.value);try{localStorage.setItem("bhh-volume",volume.value)}catch{}});
 window.addEventListener("pagehide",rememberAudio);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){panel.hidden=true;musicBtn.focus()}});
 setTrack(selected,resume,pos)
}
