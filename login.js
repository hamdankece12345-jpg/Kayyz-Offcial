const crypto = require("crypto");
exports.handler = async (event) => {
 if(event.httpMethod!=="POST") return {statusCode:405,body:"Method not allowed"};
 try {
  const {password}=JSON.parse(event.body||"{}");
  const expected=process.env.ADMIN_PASSWORD, secret=process.env.ADMIN_TOKEN_SECRET;
  if(!expected||!secret) return {statusCode:503,body:JSON.stringify({error:"Admin belum dikonfigurasi di Netlify environment variables."})};
  if(typeof password!=="string"||password.length>200||password!==expected) return {statusCode:401,body:JSON.stringify({error:"Password salah."})};
  const payload=Buffer.from(JSON.stringify({exp:Date.now()+8*60*60*1000})).toString("base64url");
  const sig=crypto.createHmac("sha256",secret).update(payload).digest("base64url");
  return {statusCode:200,headers:{"Content-Type":"application/json"},body:JSON.stringify({token:payload+"."+sig})};
 }catch{return {statusCode:400,body:JSON.stringify({error:"Permintaan tidak valid."})}}
};