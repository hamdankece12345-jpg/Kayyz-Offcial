const crypto=require("crypto");
const {getStore}=require("@netlify/blobs");
function response(statusCode,data){return {statusCode,headers:{"Content-Type":"application/json","Cache-Control":"no-store"},body:JSON.stringify(data)}}
function authorized(event){
 const secret=process.env.ADMIN_TOKEN_SECRET, h=event.headers.authorization||event.headers.Authorization||"";
 if(!secret||!h.startsWith("Bearer "))return false;
 const parts=h.slice(7).split(".");if(parts.length!==2)return false;
 const [payload,sig]=parts,expected=crypto.createHmac("sha256",secret).update(payload).digest("base64url");
 if(sig.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(expected)))return false;
 try{return JSON.parse(Buffer.from(payload,"base64url").toString()).exp>Date.now()}catch{return false}
}
exports.handler=async(event)=>{
 try{
  const store=getStore("kayyz-xiter-posts");
  if(event.httpMethod==="GET"){
   const obj=await store.get("posts",{type:"json"});return response(200,Array.isArray(obj)?obj:[]);
  }
  if(event.httpMethod==="POST"){
   if(!authorized(event))return response(401,{error:"Sesi admin tidak valid. Login kembali."});
   const p=JSON.parse(event.body||"{}");
   if(typeof p.title!=="string"||!p.title.trim()||typeof p.link!=="string"||!/^https:\/\//i.test(p.link))return response(400,{error:"Nama APK dan link HTTPS wajib diisi."});
   if(p.image&&!/^https:\/\//i.test(p.image))return response(400,{error:"URL gambar harus HTTPS."});
   const old=await store.get("posts",{type:"json"});const posts=Array.isArray(old)?old:[];
   posts.unshift({id:crypto.randomUUID(),title:p.title.slice(0,100),version:String(p.version||"").slice(0,40),category:String(p.category||"game").slice(0,30),icon:String(p.icon||"📦").slice(0,8),image:String(p.image||"").slice(0,1000),link:p.link.slice(0,2000),description:String(p.description||"").slice(0,300),createdAt:new Date().toISOString()});
   await store.setJSON("posts",posts.slice(0,300));return response(200,{ok:true});
  }
  return response(405,{error:"Method not allowed"});
 }catch(e){return response(500,{error:"Server error: "+e.message})}
};