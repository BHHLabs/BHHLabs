"use strict";
(()=>{
 const $=id=>document.getElementById(id), txt=(id,v)=>{$(id).textContent=v};
 const wishes={
 family:"Năm mới, con chúc cả nhà luôn mạnh khỏe, bình an và có thật nhiều những bữa cơm sum vầy. Mong năm 2027 sẽ dịu dàng với mọi người, để nhà mình lúc nào cũng đầy ắp tiếng cười.",
 friend:"Chúc bạn một năm 2027 thật nhiều sức khỏe, niềm vui và những chuyến đi đáng nhớ. Mong mọi dự định đều thuận lợi, và chúng ta vẫn có thật nhiều chuyện để kể cho nhau.",
 love:"Chúc người mình thương một năm mới bình an. Mong mỗi ngày của bạn đều có niềm vui, mỗi ước mơ đều có thêm cơ hội thành hiện thực. Cảm ơn vì đã xuất hiện trong cuộc đời mình.",
 general:"Chúc mừng năm mới 2027! Chúc bạn và gia đình luôn mạnh khỏe, bình an, hạnh phúc. Mong mọi nỗ lực đều được đền đáp và mỗi ngày đều có một lý do để mỉm cười."
 };
 const sample="Mong năm mới sẽ mang đến cho bạn những ngày bình an, những điều nhỏ bé đủ làm lòng mình ấm áp.";
 let link="",shortCode="",card=null,activeMode="compose",composeRun=0,routeRun=0,existingURL="",isLong=false;
 function clearShare(){composeRun++;link="";shortCode="";$("share-panel").hidden=true;txt("share-status","");$("short-code-label").hidden=true;$("copy-code").hidden=true;$("create-button").disabled=false;$("create-button").textContent="✧ Tạo thiệp năm mới"}
 function preview(){txt("preview-to",$("to").value.trim()||"người bạn thương");txt("preview-from",$("from").value.trim()||"Người gửi");txt("preview-wish",$("wish").value.trim()||sample);txt("counter",$("wish").value.length+"/500");clearShare()}
 for(const id of ["to","from","wish"])$(id).addEventListener("input",preview);
 $("preset").addEventListener("change",()=>{const t=wishes[$("preset").value];if(t){$("wish").value=t;preview()}});
 function showMode(mode){activeMode=mode;$("compose").hidden=mode!=="compose";$("receive").hidden=mode!=="receive";$("invalid").hidden=mode!=="invalid";$("loading").hidden=mode!=="loading";$("hero").classList.toggle("is-recipient",mode==="receive");document.title=mode==="receive"?"Bạn có một lá thư năm mới! · 2027":"Đêm giao thừa 2027 · Thiệp năm mới"}
 async function route(){const run=++routeRun;try{const r=NYShort.route(location.href);if(!r){showMode("compose");return}isLong=r.kind==="long";if(!isLong)showMode("loading");const data=isLong?r.letter:await NYShort.read(r.code);if(run!==routeRun)return;card=data;existingURL="";$("existing-short").hidden=true;$("shorten-existing").hidden=!isLong;$("shorten-existing").disabled=false;txt("sealed-to",card.to);txt("receive-to",card.to);txt("receive-from",card.from);txt("receive-wish",card.wish);$("opened").hidden=true;$("sealed").hidden=false;showMode("receive")}catch{if(run===routeRun)showMode("invalid")}}
 function newCard(){routeRun++;history.replaceState(null,"",location.pathname);card=null;showMode("compose");window.scrollTo({top:0,behavior:"smooth"})}
 function openLetter(){if(activeMode!=="receive"||!card)return;$("sealed").hidden=true;$("opened").hidden=false;burstAt(.5,.28,108);$("opened").scrollIntoView({block:"start",behavior:"smooth"})}
 $("open-letter").addEventListener("click",openLetter);$("open-text").addEventListener("click",openLetter);
 $("create-own").addEventListener("click",newCard);$("invalid-home").addEventListener("click",newCard);$("retry-letter").addEventListener("click",route);
 window.addEventListener("hashchange",route);route();
 function drawQR(url){
  const qr=new noelQR.QRCode(-1,noelQR.level.M);qr.addData(url);qr.make();
  const canvas=$("qr"),ctx=canvas.getContext("2d"),n=qr.getModuleCount(),unit=Math.max(3,Math.floor(480/(n+8))),size=(n+8)*unit;
  canvas.width=canvas.height=size;ctx.fillStyle="#fff";ctx.fillRect(0,0,size,size);ctx.fillStyle="#112231";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*unit,(y+4)*unit,unit,unit);
  return qr;
 }
 $("compose-form").addEventListener("submit",async e=>{
  e.preventDefault();try{
   const data=NYCodec.normalize({to:$("to").value,from:$("from").value,wish:$("wish").value});const run=++composeRun;$("create-button").disabled=true;$("create-button").textContent="Đang tạo mã thiệp…";let code="";try{code=await NYShort.create(data)}catch{}if(run!==composeRun)return;shortCode=code;link=code?NYShort.url(location.href,code):NYCodec.makeURL(location.href,data);$("create-button").disabled=false;$("create-button").textContent="✧ Tạo thiệp năm mới";$("short-code-label").hidden=!code;$("copy-code").hidden=!code;txt("short-code-label",code?"Mã thiệp: "+code:"");
   $("share-link").value=link;$("preview-link").href=link;$("share-panel").hidden=false;$("download-qr").disabled=false;
   try{drawQR(link);$("qr").hidden=false;txt("share-status",shortCode?"Link ngắn đã sẵn sàng. Gửi link hoặc QR nhé!":"Máy chủ chưa phản hồi, đã tạo link nén dự phòng.")}catch{$("qr").hidden=true;$("download-qr").disabled=true;txt("share-status","Lời chúc dài nên QR chưa tạo được. Anh chị vẫn có thể gửi link.")}
   $("share-panel").scrollIntoView({block:"start",behavior:"smooth"});burstAt(.5,.3,78);
  }catch{$("create-button").disabled=false;$("create-button").textContent="✧ Tạo thiệp năm mới";alert("Vui lòng nhập đủ tên người nhận, người gửi và lời chúc hợp lệ.")}
 });
 async function copyLink(){if(!link)return;try{await navigator.clipboard.writeText(link);txt("share-status","Đã sao chép nguyên link thiệp.")}catch{try{$("share-link").focus();$("share-link").select();if(document.execCommand("copy")){txt("share-status","Đã sao chép nguyên link thiệp.");return}}catch{}txt("share-status","Hãy nhấn giữ vào link và chọn Sao chép.")}}
 $("copy").addEventListener("click",copyLink);$("copy-code").addEventListener("click",async()=>{if(!link||!shortCode)return;try{await navigator.clipboard.writeText(link+"\nMã thiệp: "+shortCode);txt("share-status","Đã sao chép link và mã thiệp.")}catch{copyLink()}});$("share-link").addEventListener("click",()=>$("share-link").select());
 $("share").addEventListener("click",async()=>{if(!link)return;if(navigator.share){try{await navigator.share({title:"Chúc mừng năm mới 2027",text:"Một lá thư năm mới dành cho bạn!"+(shortCode?"\nMã thiệp: "+shortCode:""),url:link});txt("share-status","Đã mở chia sẻ thiệp.")}catch(e){if(e.name!=="AbortError")copyLink()}}else copyLink()});
 $("download-qr").addEventListener("click",()=>{if(!link||$("qr").hidden)return;const q=$("qr"),c=document.createElement("canvas"),w=620;c.width=w;c.height=w+106;const ctx=c.getContext("2d");ctx.fillStyle="#0b2031";ctx.fillRect(0,0,w,c.height);ctx.fillStyle="#f3ca83";ctx.textAlign="center";ctx.font="bold 26px Georgia";ctx.fillText("CHÚC MỪNG NĂM MỚI 2027",w/2,44);ctx.fillStyle="#fff";ctx.fillRect(44,65,532,532);ctx.imageSmoothingEnabled=false;ctx.drawImage(q,50,71,520,520);ctx.fillStyle="#f9edcf";ctx.font="17px system-ui";ctx.fillText(shortCode?"Mã thiệp: "+shortCode:"Quét mã để mở thiệp của bạn",w/2,640);ctx.font="13px system-ui";ctx.fillText("ĐÊM GIAO THỪA · BHH LABS",w/2,674);const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="thiep-nam-moi-2027-qr.png";a.click();txt("share-status","Đã tạo ảnh QR để tải xuống.")});
 $("shorten-existing").addEventListener("click",async()=>{if(!card||!isLong||!confirm("Tạo mã ngắn sẽ lưu lời chúc trên máy chủ BHH. Ai có mã/link đều xem được. Tiếp tục?"))return;const run=routeRun,data=card;$("shorten-existing").disabled=true;txt("existing-status","Đang tạo mã thiệp…");$("existing-short").hidden=false;try{const code=await NYShort.create(data);if(run!==routeRun)return;existingURL=NYShort.url(location.href,code);$("existing-link").value=existingURL;txt("existing-status","Mã thiệp: "+code+" · Link cũ vẫn mở được.")}catch{if(run===routeRun)txt("existing-status","Chưa tạo được mã ngắn. Anh có thể dùng lại link cũ.")}finally{if(run===routeRun)$("shorten-existing").disabled=false}});
 $("existing-copy").addEventListener("click",async()=>{if(!existingURL)return;try{await navigator.clipboard.writeText(existingURL);txt("existing-status","Đã sao chép link ngắn.")}catch{$("existing-link").focus();$("existing-link").select();txt("existing-status","Hãy sao chép link trong ô trên.")}});
 const target=Date.parse("2027-01-01T00:00:00+07:00");
 function countdown(){const s=Math.max(0,Math.ceil((target-Date.now())/1000));$("countdown").hidden=s===0;$("year-message").hidden=s!==0;if(!s)return;txt("days",String(Math.floor(s/86400)).padStart(2,"0"));txt("hours",String(Math.floor(s/3600)%24).padStart(2,"0"));txt("minutes",String(Math.floor(s/60)%60).padStart(2,"0"));txt("seconds",String(s%60).padStart(2,"0"))}
 countdown();setInterval(countdown,1000);
 const fx=$("fireworks"),ctx=fx.getContext("2d"),media=matchMedia("(prefers-reduced-motion: reduce)");let effects=!media.matches,spots=[],W=0,H=0,last=0,raf=0,previous=0;
 function size(){const dpi=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;fx.width=Math.round(W*dpi);fx.height=Math.round(H*dpi);ctx.setTransform(dpi,0,0,dpi,0,0)}
 addEventListener("resize",size);size();
 const coinLayer=$("coin-rain");for(let i=0;i<14;i++){const c=document.createElement("i");c.className="gold-coin";const side=i%2===0;const x=(side?3+Math.random()*27:70+Math.random()*27);c.style.setProperty("--x",x+"%");c.style.setProperty("--size",(13+Math.random()*14)+"px");c.style.setProperty("--duration",(7+Math.random()*7)+"s");c.style.setProperty("--delay",(-Math.random()*14)+"s");coinLayer.append(c)}
 const palette=["#fbd78a","#ffb97b","#f9e5b3","#a8e6e2","#ef8792","#fff6dc"];
 function burstAt(x,y,count=48){if(!effects||!W||!H)return;const color=palette[Math.floor(Math.random()*palette.length)],cx=x*W,cy=y*H;for(let i=0;i<count&&spots.length<480;i++){const a=i*Math.PI*2/count+Math.random()*.14,v=.9+Math.random()*2.7;spots.push({x:cx,y:cy,px:cx,py:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,max:.75+Math.random()*.8,color,size:.8+Math.random()*1.6})}}
 function draw(t){if(!effects){raf=0;return}const step=Math.min(2,(t-(previous||t))/16.67);previous=t;ctx.clearRect(0,0,W,H);if(t-last>1600){last=t;const x= Math.random()<.5?.09+Math.random()*.2:.73+Math.random()*.18;burstAt(x,.12+Math.random()*.24,36+Math.floor(Math.random()*25))}
  for(const p of spots){p.px=p.x;p.py=p.y;p.vx*=Math.pow(.982,step);p.vy=p.vy*Math.pow(.982,step)+.041*step;p.x+=p.vx*step;p.y+=p.vy*step;p.life-=.0095*step/p.max;const a=Math.max(0,p.life);ctx.globalAlpha=a*.75;ctx.strokeStyle=p.color;ctx.lineWidth=p.size;ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.globalAlpha=a;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size*.65,0,Math.PI*2);ctx.fill()}
  ctx.globalAlpha=1;spots=spots.filter(p=>p.life>0);raf=requestAnimationFrame(draw)}
 function setEffects(newValue){effects=newValue;document.body.classList.toggle("effects-off",!effects);$("effects").setAttribute("aria-pressed",String(effects));txt("effects","Hiệu ứng: "+(effects?"Bật":"Tắt"));if(!effects){cancelAnimationFrame(raf);raf=0;spots=[];ctx.clearRect(0,0,W,H)}else if(!raf){previous=0;last=-2000;raf=requestAnimationFrame(draw)}}
 $("effects").addEventListener("click",()=>setEffects(!effects));media.addEventListener?.("change",e=>setEffects(!e.matches));setEffects(effects);
})();
