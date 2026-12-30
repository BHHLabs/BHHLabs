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
