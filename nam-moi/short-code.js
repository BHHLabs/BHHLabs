"use strict";
/* Public RPC already used by BHH Labs' Giáng Sinh greeting site. No privileged key. */
const NYShort=(()=>{
 const endpoint="https://iavhpxcacndguotcfnau.supabase.co",publicKey="sb_publishable_P5lZn4uTDyRvNMztRU1Q6A_J9V0M0fr",valid=/^\d{14}$/;
 async function call(path,data){
   const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),10000);
   try{const r=await fetch(endpoint+"/rest/v1/rpc/"+path,{method:"POST",headers:{"Content-Type":"application/json",apikey:publicKey},body:JSON.stringify(data),signal:ctl.signal});if(!r.ok)throw Error("unavailable");return await r.json()}finally{clearTimeout(timer)}
 }
 async function create(data){const x=NYCodec.normalize(data),code=await call("noel_short_create_v1",{p_letter:{name:x.to,from:x.from,wish:x.wish}});if(typeof code!=="string"||!valid.test(code))throw Error("invalid code");return code}
 async function read(code){if(!valid.test(code))throw Error("bad code");const r=await call("noel_short_read_v1",{p_code:code});if(!r)throw Error("not found");return NYCodec.normalize({to:r.name,from:r.from,wish:r.wish})}
 function url(base,code){if(!valid.test(code))throw Error("bad code");const u=new URL(base);u.hash="";u.search="";u.searchParams.set("m",code);return u.href}
 function route(base){const u=new URL(base);const m=u.searchParams.get("m");if(m!==null){if(u.searchParams.getAll("m").length!==1||!valid.test(m))throw Error("bad code");return {kind:"short",code:m}}if(u.hash.startsWith("#m=")){const code=u.hash.slice(3);if(!valid.test(code))throw Error("bad code");return {kind:"short",code}}const letter=NYCodec.readURL(u.href);return letter?{kind:"long",letter}:null}
 return {create,read,url,route};
})();
