"use strict";
/* Personal greetings are encoded locally in the URL fragment. No server storage. */
const NYCodec=(()=>{
 const limit=4096, enc=new TextEncoder(),dec=new TextDecoder("utf-8",{fatal:true});
 function clean(v,n,required=true){if(typeof v!=="string")throw Error("bad text");const s=v.normalize("NFC").trim();if((required&&!s)||s.length>n)throw Error("bad text");return s}
 function normalize(x){if(!x||Array.isArray(x)||typeof x!=="object")throw Error("bad letter");return {to:clean(x.to,50),from:clean(x.from,50),wish:clean(x.wish,500)}}
 function b64(b){let s="";for(const x of b)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
 function un64(s){if(!/^[A-Za-z0-9_-]{1,3000}$/.test(s)||s.length%4===1)throw Error("bad code");return Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))}
 function pack(x){const r=normalize(x),b=enc.encode(JSON.stringify([r.to,r.from,r.wish]));if(b.length>limit)throw Error("too large");const raw="u"+b64(b),zip="z"+b64(noelCompression.deflate(b,{level:9}));return zip.length<raw.length?zip:raw}
 function unpack(s){
  if(typeof s!=="string"||s.length>3001||!["u","z"].includes(s[0]))throw Error("bad link");
  let b=un64(s.slice(1));
  if(s[0]==="z"){const inf=new noelCompression.Inflate({chunkSize:512}),chunks=[];let n=0;
    inf.onData=c=>{n+=c.length;if(n>limit)throw Error("too large");chunks.push(c)};
    if(!inf.push(b,true)||inf.err)throw Error("invalid compression");b=new Uint8Array(n);let pos=0;for(const chunk of chunks){b.set(chunk,pos);pos+=chunk.length}}
  if(b.length>limit)throw Error("too large");const a=JSON.parse(dec.decode(b));if(!Array.isArray(a)||a.length!==3)throw Error("bad letter");return normalize({to:a[0],from:a[1],wish:a[2]})
 }
 function makeURL(base,x){const u=new URL(base);u.search="";u.hash="thu="+pack(x);return u.href}
 function readURL(url){const u=new URL(url);if(!u.hash)return null;if(!u.hash.startsWith("#thu="))throw Error("bad link");return unpack(u.hash.slice(5))}
 return {pack,unpack,makeURL,readURL,normalize};
})();
