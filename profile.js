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

const audio=document.getElementById("bhh-audio"),musicBtn=document.querySelector(".music-btn"),panel=document.getElementById("music-panel"),play=document.getElementById("music-play"),volume=document.getElementById("music-volume"),status=document.getElementById("music-status"),close=document.querySelector(".music-close");
function trackState(message){const on=audio&&!audio.paused;musicBtn?.setAttribute("aria-pressed",String(on));musicBtn?.setAttribute("aria-label",on?"Tắt nhạc nền":"Bật nhạc nền");if(play)play.textContent=on?"Tạm dừng":"Phát nhạc";if(status)status.textContent=message||(on?"Đang phát nhạc nền.":"Nhạc nền đang tắt.")}
function rememberAudio(){try{sessionStorage.setItem("bhh-audio-pos",String(audio.currentTime||0));sessionStorage.setItem("bhh-audio-on",audio.paused?"0":"1")}catch{}}
async function startMusic(){try{await audio.play();trackState();rememberAudio()}catch{trackState("Trình duyệt chưa thể phát tự động. Hãy nhấn Phát nhạc.")}}
function toggleMusic(){if(audio.paused)startMusic();else{audio.pause();trackState();rememberAudio()}}
if(audio&&musicBtn&&panel){let resume=false;let pos=0;try{const v=Number(localStorage.getItem("bhh-volume")||".35");audio.volume=Number.isFinite(v)?Math.min(1,Math.max(0,v)):.35;volume.value=String(audio.volume);resume=sessionStorage.getItem("bhh-audio-on")==="1";pos=Number(sessionStorage.getItem("bhh-audio-pos")||0)}catch{audio.volume=.35}
 audio.addEventListener("loadedmetadata",()=>{if(Number.isFinite(pos)&&pos>0&&audio.duration)audio.currentTime=Math.min(pos,audio.duration-.05);pos=0},{once:true});
 musicBtn.addEventListener("click",()=>{panel.hidden=false;toggleMusic()});
 play.addEventListener("click",toggleMusic);close.addEventListener("click",()=>{panel.hidden=true;musicBtn.focus()});
 volume.addEventListener("input",()=>{audio.volume=Number(volume.value);try{localStorage.setItem("bhh-volume",volume.value)}catch{}});
 audio.addEventListener("play",()=>trackState());audio.addEventListener("pause",()=>trackState());audio.addEventListener("error",()=>trackState("Không tải được nhạc nền."));
 window.addEventListener("pagehide",rememberAudio);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){panel.hidden=true;musicBtn.focus()}});
 if(resume)startMusic();else trackState()
}
