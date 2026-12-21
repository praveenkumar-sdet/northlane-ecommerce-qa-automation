// Original synthetic storefront; no actual payment, products or employer data.
import http from 'node:http';
import { randomUUID, scryptSync, timingSafeEqual, randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const products=[
 {id:'a1',name:'Orbit Wireless Headphones',category:'Audio',price:89,stock:8,icon:'🎧',color:'#dce5e8'},
 {id:'a2',name:'Pulse Portable Speaker',category:'Audio',price:49,stock:5,icon:'🔊',color:'#e8dfd0'},
 {id:'w1',name:'Tempo Smart Watch',category:'Wearables',price:129,stock:10,icon:'⌚',color:'#d8e5d9'},
 {id:'w2',name:'Stride Fitness Tracker',category:'Wearables',price:39,stock:0,icon:'⌚',color:'#e9e1e6'},
 {id:'t1',name:'Studio Mechanical Keyboard',category:'Workspace',price:79,stock:6,icon:'⌨️',color:'#e1e5db'},
 {id:'t2',name:'Arc Wireless Mouse',category:'Workspace',price:29,stock:12,icon:'🖱️',color:'#e8dfd0'}
];
const accounts=new Map(),sessions=new Map();
const salt=randomBytes(16).toString('hex');
const hash=(password,s)=>scryptSync(password,s,64);
accounts.set('demo@example.test',{name:'Demo Shopper',email:'demo@example.test',salt,digest:hash('Demo123!',salt),orders:[]});
const json=(res,status,data,headers={})=>{res.writeHead(status,{'content-type':'application/json; charset=utf-8',...headers});res.end(JSON.stringify(data));};
function error(res,status,message){return json(res,status,{error:message});}
const item=(id)=>products.find(p=>p.id===id);
function state(req,res){
 const sid=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('shop_session='))?.split('=')[1];
 if(sid&&sessions.has(sid))return sessions.get(sid);
 const id=randomUUID(),s={id,email:null,cart:{},wishlist:[],coupon:null};
 sessions.set(id,s);res.setHeader('Set-Cookie', 'shop_session='+id+'; Path=/; HttpOnly; SameSite=Lax');return s;
}
const view=s=>({user:s.email?{name:accounts.get(s.email).name,email:s.email}:null,cart:Object.entries(s.cart).map(([id,quantity])=>({...item(id),quantity})),wishlist:s.wishlist,coupon:s.coupon});
const totals=s=>{const subtotal=Object.entries(s.cart).reduce((n,[id,q])=>n+item(id).price*q,0),discount=s.coupon==='WELCOME10'?Math.round(subtotal*10)/100:0;return {subtotal,discount,total:Math.round((subtotal-discount)*100)/100};};
async function body(req){let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>20000)throw new Error('Body too large');}return JSON.parse(raw||'{}');}
export function createServer(){
 return http.createServer(async(req,res)=>{
  const url=new URL(req.url,'http://localhost'),method=req.method,p=url.pathname;
  try{
   if(method==='GET'&&p==='/'){res.writeHead(200,{'content-type':'text/html; charset=utf-8'});return res.end(await readFile(path.join(root,'storefront.html')));}
   if(method==='GET'&&p==='/health')return json(res,200,{status:'ok'});
   if(!p.startsWith('/api/'))return error(res,404,'Not found');
   const s=state(req,res);
   if(method==='GET'&&p==='/api/products'){
    const q=(url.searchParams.get('q')||'').toLowerCase(),category=url.searchParams.get('category'),sort=url.searchParams.get('sort'),inStock=url.searchParams.get('inStock')==='true';
    let rows=products.filter(x=>(!q||x.name.toLowerCase().includes(q))&&(!category||x.category===category)&&(!inStock||x.stock>0));
    if(sort==='price-asc')rows.sort((a,b)=>a.price-b.price);if(sort==='price-desc')rows.sort((a,b)=>b.price-a.price);
    return json(res,200,rows);
   }
   if(method==='GET'&&p.startsWith('/api/products/')){const product=item(p.split('/').pop());return product?json(res,200,product):error(res,404,'Product not found');}
   if(method==='GET'&&p==='/api/session')return json(res,200,{...view(s),totals:totals(s)});
   if(method==='POST'&&p==='/api/register'){
    const {name,email,password}=await body(req);if(typeof name!=='string'||!name.trim()||typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email)||typeof password!=='string'||password.length<8||password.length>100)return error(res,400,'Enter a name, valid email and password of at least 8 characters');
    const key=email.toLowerCase();if(accounts.has(key))return error(res,409,'Account already exists');
    const salt=randomBytes(16).toString('hex');accounts.set(key,{name:name.trim(),email:key,salt,digest:hash(password,salt),orders:[]});s.email=key;return json(res,201,view(s));
   }
   if(method==='POST'&&p==='/api/login'){
    const {email,password}=await body(req);const a=typeof email==='string'&&accounts.get(email.toLowerCase());
    if(!a||typeof password!=='string'||password.length>100||!timingSafeEqual(hash(password,a.salt),a.digest))return error(res,401,'Invalid email or password');
    s.email=a.email;return json(res,200,view(s));
   }
   if(method==='POST'&&p==='/api/logout'){s.email=null;s.cart={};s.wishlist=[];s.coupon=null;return json(res,200,view(s));}
   if(method==='POST'&&p==='/api/wishlist'){const {id}=await body(req);if(!item(id))return error(res,404,'Product not found');s.wishlist=s.wishlist.includes(id)?s.wishlist.filter(x=>x!==id):[...s.wishlist,id];return json(res,200,view(s));}
   if(method==='PUT'&&p==='/api/cart'){
    const {id,quantity}=await body(req),product=item(id);if(!product)return error(res,404,'Product not found');
    if(!Number.isInteger(quantity)||quantity<0||quantity>product.stock)return error(res,400,'Quantity exceeds available stock or is invalid');
    if(quantity===0)delete s.cart[id];else s.cart[id]=quantity;if(!Object.keys(s.cart).length)s.coupon=null;return json(res,200,{...view(s),totals:totals(s)});
   }
   if(method==='POST'&&p==='/api/coupon'){const {code}=await body(req);if(!Object.keys(s.cart).length||code!=='WELCOME10')return error(res,400,'Coupon is invalid or cart is empty');s.coupon=code;return json(res,200,{...view(s),totals:totals(s)});}
   if(method==='DELETE'&&p==='/api/coupon'){s.coupon=null;return json(res,200,{...view(s),totals:totals(s)});}
   if(method==='POST'&&p==='/api/checkout'){
    if(!s.email)return error(res,401,'Sign in before checkout');const {name,address,postalCode}=await body(req);
    if(![name,address,postalCode].every(x=>typeof x==='string'&&x.trim()))return error(res,400,'Complete the delivery details');
    if(!Object.keys(s.cart).length)return error(res,400,'Cart is empty');
    if(Object.entries(s.cart).some(([id,q])=>q>item(id).stock))return error(res,409,'Stock changed; update your cart');
    const order={id:randomUUID().slice(0,8).toUpperCase(),items:view(s).cart.map(({id,name,price,quantity})=>({id,name,price,quantity})),...totals(s),status:'Confirmed',createdAt:new Date().toISOString()};
    for(const [id,q] of Object.entries(s.cart))item(id).stock-=q;
    accounts.get(s.email).orders.unshift(order);s.cart={};s.coupon=null;return json(res,201,order);
   }
   if(method==='GET'&&p==='/api/orders'){if(!s.email)return error(res,401,'Sign in to view orders');return json(res,200,accounts.get(s.email).orders);}
   return error(res,404,'Not found');
  }catch(e){return error(res,400,'Invalid request');}
 });
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))createServer().listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('Storefront demo on http://127.0.0.1:'+(process.env.PORT||4173)));
