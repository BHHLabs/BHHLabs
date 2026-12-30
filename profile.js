"use strict";
const buttons=document.querySelectorAll(".filters button"),cards=document.querySelectorAll("#project-grid article");
buttons.forEach(button=>button.addEventListener("click",()=>{const f=button.dataset.filter;buttons.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));cards.forEach(card=>{card.hidden=f!=="all"&&card.dataset.category!==f})}));
