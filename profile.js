"use strict";
document.documentElement.classList.add("js-enabled");
const menu=document.querySelector(".menu-toggle"),nav=document.getElementById("main-nav");
function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false")}
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeMenu();menu.focus()}});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu))}
const buttons=document.querySelectorAll(".filters button"),cards=document.querySelectorAll("#project-grid article");
buttons.forEach(button=>button.addEventListener("click",()=>{const f=button.dataset.filter;buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));cards.forEach(card=>{card.hidden=f!=="all"&&card.dataset.category!==f})}));
const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
