
// ===== PRODUCT DATA: edit freely. Add real photos via images:["url1","url2","url3"] =====
const WA="923000000000"; // your WhatsApp number
const C={Black:"#1b1b1b",White:"#f4f2ee",Beige:"#c9b08f",Grey:"#8d8f93",Olive:"#6b6a45",Burgundy:"#610F19",Navy:"#1f2c4d",Teal:"#1f7a6b",Green:"#2e8b57",Sage:"#9aa89f",Ciel:"#6f9fdc",Royal:"#1f3fae"};
const P=[
["Classic Scrub Set \u00b7 Teal", "Men", "scrub", 3490, ["Teal"], 1, 1],
["Classic Scrub Set \u00b7 Burgundy", "Men", "scrub", 3490, ["Burgundy"], 1, 0],
["Classic Scrub Set \u00b7 Navy", "Men", "scrub", 3490, ["Navy"], 1, 0],
["Classic Scrub Set \u00b7 Black", "Men", "scrub", 3490, ["Black"], 1, 0],
["Prime Scrub Set \u00b7 Burgundy", "Men", "scrub", 3590, ["Burgundy"], 1, 1],
["Prime Scrub Set \u00b7 Navy", "Men", "scrub", 3590, ["Navy"], 1, 0],
["Prime Scrub Set \u00b7 Teal", "Men", "scrub", 3590, ["Teal"], 1, 0],
["Prime Scrub Set \u00b7 Black", "Men", "scrub", 3590, ["Black"], 1, 0],
["Signature Scrub Set \u00b7 Burgundy", "Women", "scrub", 3490, ["Burgundy"], 1, 1],
["Signature Scrub Set \u00b7 Navy", "Women", "scrub", 3490, ["Navy"], 1, 0],
["Signature Scrub Set \u00b7 Teal", "Women", "scrub", 3490, ["Teal"], 1, 0],
["Signature Scrub Set \u00b7 Black", "Women", "scrub", 3490, ["Black"], 1, 0],
["Pro Scrub Set \u00b7 Navy", "Men", "scrub", 3490, ["Navy"], 0, 1],
["Pro Scrub Set \u00b7 Burgundy", "Men", "scrub", 3490, ["Burgundy"], 1, 0],
["Pro Scrub Set \u00b7 Teal", "Men", "scrub", 3490, ["Teal"], 1, 0],
["Pro Scrub Set \u00b7 Black", "Men", "scrub", 3490, ["Black"], 1, 0],
["Wrap Scrub Top \u00b7 Sage", "Men", "top", 3290, ["Sage"], 1, 0],
["Essential Scrub Set \u00b7 Ciel", "Women", "scrub", 3290, ["Ciel"], 0, 1],
["Essential Scrub Set \u00b7 Burgundy", "Women", "scrub", 3290, ["Burgundy"], 1, 0],
["Essential Scrub Set \u00b7 Teal", "Women", "scrub", 3290, ["Teal"], 1, 0],
["Essential Scrub Set \u00b7 Black", "Women", "scrub", 3290, ["Black"], 1, 0],
["Comfort Scrub Set \u00b7 Royal", "Women", "scrub", 3390, ["Royal"], 1, 0],
["Comfort Scrub Set \u00b7 Burgundy", "Women", "scrub", 3390, ["Burgundy"], 1, 0],
["Comfort Scrub Set \u00b7 Teal", "Women", "scrub", 3390, ["Teal"], 1, 0],
["Comfort Scrub Set \u00b7 Black", "Women", "scrub", 3390, ["Black"], 1, 0],
["Scrub Cap \u00b7 Teal", "Unisex", "cap", 990, ["Teal"], 1, 1],
["Scrub Cap \u00b7 Green", "Unisex", "cap", 990, ["Green"], 1, 1],
["Scrub Cap \u00b7 Burgundy", "Unisex", "cap", 990, ["Burgundy"], 1, 1],
["Scrub Cap \u00b7 Navy", "Unisex", "cap", 990, ["Navy"], 1, 0],
["Scrub Cap \u00b7 Black", "Unisex", "cap", 990, ["Black"], 1, 0],
["Scrub Cap \u00b7 Royal", "Unisex", "cap", 990, ["Royal"], 1, 0]
].map((a,i)=>({id:i+1,name:a[0],g:a[1],type:a[2],price:a[3],colors:a[4],sizes:(a[2]=="acc"||a[2]=="cap")?["One Size"]:["XS","S","M","L","XL","XXL"],isNew:a[5],best:a[6],pop:100-i*3,images:[],desc:"Premium cotton-blend "+a[0].toLowerCase()+" with a modern fit, reinforced stitching and all-day comfort."}));
const IMG={
 "Classic Scrub Set \u00b7 Teal": {
  "Teal": [
   "images/products/classic-scrub-set-teal-1.jpg",
   "images/products/classic-scrub-set-teal-2.jpg"
  ]
 },
 "Classic Scrub Set \u00b7 Burgundy": {
  "Burgundy": [
   "images/products/classic-scrub-set-burgundy-1.jpg"
  ]
 },
 "Classic Scrub Set \u00b7 Navy": {
  "Navy": [
   "images/products/classic-scrub-set-navy-1.jpg"
  ]
 },
 "Classic Scrub Set \u00b7 Black": {
  "Black": [
   "images/products/classic-scrub-set-black-1.jpg"
  ]
 },
 "Prime Scrub Set \u00b7 Burgundy": {
  "Burgundy": [
   "images/products/prime-scrub-set-burgundy-1.jpg",
   "images/products/prime-scrub-set-burgundy-2.jpg"
  ]
 },
 "Prime Scrub Set \u00b7 Navy": {
  "Navy": [
   "images/products/prime-scrub-set-navy-1.jpg"
  ]
 },
 "Prime Scrub Set \u00b7 Teal": {
  "Teal": [
   "images/products/prime-scrub-set-teal-1.jpg"
  ]
 },
 "Prime Scrub Set \u00b7 Black": {
  "Black": [
   "images/products/prime-scrub-set-black-1.jpg"
  ]
 },
 "Signature Scrub Set \u00b7 Burgundy": {
  "Burgundy": [
   "images/products/signature-scrub-set-burgundy-1.jpg",
   "images/products/prime-scrub-set-burgundy-1.jpg"
  ]
 },
 "Signature Scrub Set \u00b7 Navy": {
  "Navy": [
   "images/products/signature-scrub-set-navy-1.jpg"
  ]
 },
 "Signature Scrub Set \u00b7 Teal": {
  "Teal": [
   "images/products/signature-scrub-set-teal-1.jpg"
  ]
 },
 "Signature Scrub Set \u00b7 Black": {
  "Black": [
   "images/products/signature-scrub-set-black-1.jpg"
  ]
 },
 "Pro Scrub Set \u00b7 Navy": {
  "Navy": [
   "images/products/pro-scrub-set-navy-1.jpg",
   "images/products/classic-scrub-set-teal-2.jpg"
  ]
 },
 "Pro Scrub Set \u00b7 Burgundy": {
  "Burgundy": [
   "images/products/pro-scrub-set-burgundy-1.jpg"
  ]
 },
 "Pro Scrub Set \u00b7 Teal": {
  "Teal": [
   "images/products/pro-scrub-set-teal-1.jpg"
  ]
 },
 "Pro Scrub Set \u00b7 Black": {
  "Black": [
   "images/products/pro-scrub-set-black-1.jpg"
  ]
 },
 "Wrap Scrub Top \u00b7 Sage": {
  "Sage": [
   "images/products/wrap-scrub-top-sage-1.jpg"
  ]
 },
 "Essential Scrub Set \u00b7 Ciel": {
  "Ciel": [
   "images/products/essential-scrub-set-ciel-1.jpg",
   "images/products/essential-scrub-set-ciel-2.jpg"
  ]
 },
 "Essential Scrub Set \u00b7 Burgundy": {
  "Burgundy": [
   "images/products/essential-scrub-set-burgundy-1.jpg"
  ]
 },
 "Essential Scrub Set \u00b7 Teal": {
  "Teal": [
   "images/products/essential-scrub-set-teal-1.jpg"
  ]
 },
 "Essential Scrub Set \u00b7 Black": {
  "Black": [
   "images/products/essential-scrub-set-black-1.jpg"
  ]
 },
 "Comfort Scrub Set \u00b7 Royal": {
  "Royal": [
   "images/products/comfort-scrub-set-royal-1.jpg"
  ]
 },
 "Comfort Scrub Set \u00b7 Burgundy": {
  "Burgundy": [
   "images/products/comfort-scrub-set-burgundy-1.jpg"
  ]
 },
 "Comfort Scrub Set \u00b7 Teal": {
  "Teal": [
   "images/products/comfort-scrub-set-teal-1.jpg"
  ]
 },
 "Comfort Scrub Set \u00b7 Black": {
  "Black": [
   "images/products/comfort-scrub-set-black-1.jpg"
  ]
 },
 "Scrub Cap \u00b7 Teal": {
  "Teal": [
   "images/products/scrub-cap-teal-1.jpg"
  ]
 },
 "Scrub Cap \u00b7 Green": {
  "Green": [
   "images/products/scrub-cap-green-1.jpg"
  ]
 },
 "Scrub Cap \u00b7 Burgundy": {
  "Burgundy": [
   "images/products/scrub-cap-burgundy-1.jpg"
  ]
 },
 "Scrub Cap \u00b7 Navy": {
  "Navy": [
   "images/products/scrub-cap-navy-1.jpg"
  ]
 },
 "Scrub Cap \u00b7 Black": {
  "Black": [
   "images/products/scrub-cap-black-1.jpg"
  ]
 },
 "Scrub Cap \u00b7 Royal": {
  "Royal": [
   "images/products/scrub-cap-royal-1.jpg"
  ]
 }
};P.forEach(p=>{if(IMG[p.name])p.im=IMG[p.name]});
const TY={scrub:"Scrub Sets",top:"Scrub Tops",cap:"Caps"};
const SH={scrub:"M18 24L40 12L50 28L60 12L82 24L78 66L68 62V90H32V62L22 66Z",tee:"M18 22L36 12Q50 24 64 12L82 22L74 40L66 35V90H34V35L26 40Z",shirt:"M16 24L36 12L50 26L64 12L84 24L80 70L68 66V92H32V66L20 70Z",hoodie:"M14 30L38 14Q50 4 62 14L86 30L82 72L68 68V92H32V68L18 72Z",jacket:"M14 26L38 12L50 30L62 12L86 26L84 76L68 72V92H32V72L16 76Z",acc:"M20 62Q20 30 50 30Q80 30 80 62L96 66L96 72L20 72Z"};
SH.top=SH.scrub;SH.cap=SH.acc;const L=n=>localStorage.getItem(n);
let cartD=[],wish=[];try{cartD=JSON.parse(L("sp_cart")||"[]");wish=JSON.parse(L("sp_wish")||"[]");cartD=cartD.filter(i=>i&&P[i.id-1]&&P[i.id-1].sizes.includes(i.s)&&P[i.id-1].colors.includes(i.c)&&Number.isInteger(i.qty)&&i.qty>0&&i.qty<=20).map(i=>({id:i.id,s:i.s,c:i.c,qty:i.qty,hex:/^#[0-9a-f]{6}$/i.test(i.hex||"")?i.hex:undefined}));wish=wish.filter(x=>Number.isInteger(x)&&P[x-1])}catch(e){cartD=[];wish=[]}
const save=()=>{try{localStorage.setItem("sp_cart",JSON.stringify(cartD));localStorage.setItem("sp_wish",JSON.stringify(wish))}catch(e){}};
const S={g:"",t:"",s:"",c:"",max:15000,q:"",so:"pop",f:""};
const $=id=>document.getElementById(id),pf=n=>"PKR "+n.toLocaleString();
const gi=(p,col)=>p.im?(p.im[col]||p.im[p.colors[0]]||[]):p.images;const art=(p,col,v=0)=>{const I=gi(p,col);if(I[v])return`<img class="bg" src="${I[v]}" alt="" aria-hidden="true"><img class="mi" src="${I[v]}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:contain;object-position:50% 50%">`;const f=C[col]||"#999",d=v==2?"transform:scale(2.2);transform-origin:50% 35%":v==1?"transform:scaleX(-1);transform-origin:center":"";
return`<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><g style="${d}"><path d="${SH[p.type]}" fill="${f}" stroke="#0003" stroke-width=".6"/>${v==1?"":p.type=="shirt"||p.type=="jacket"?'<path d="M50 26V90" stroke="#0004" stroke-width=".8"/>':p.type=="hoodie"?'<path d="M40 22Q50 40 60 22" fill="none" stroke="#0004"/>':""}</g></svg>`};
const toast=m=>{const t=$("toast");t.textContent=m;t.style.display="block";clearTimeout(t._t);t._t=setTimeout(()=>t.style.display="none",1800)};
function setG(g){S.g=g;S.f="";render();}function setF(f){S.f=f;S.g="";render();}
function clr(){Object.assign(S,{g:"",t:"",s:"",c:"",max:15000,q:"",f:""});$("pr").value=15000;$("q").value="";render()}
function list(){let r=P.filter(p=>(!S.g||p.g==S.g||p.g=="Unisex")&&(!S.t||p.type==S.t)&&(!S.s||p.sizes.includes(S.s))&&(!S.c||p.colors.includes(S.c))&&p.price<=S.max&&p.name.toLowerCase().includes(S.q.toLowerCase())&&(S.f=="new"?p.isNew:S.f=="best"?p.best:S.f=="wish"?wish.includes(p.id):1));
return r.sort((a,b)=>S.so=="lo"?a.price-b.price:S.so=="hi"?b.price-a.price:S.so=="new"?b.id-a.id:b.pop-a.pop)}
function render(){const r=list();$("pv").textContent=S.max.toLocaleString();$("sc").value=S.t;
$("pills").innerHTML=`<button class="pill ${S.t?"":"on"}" onclick="S.t='';render()">All Clothing</button>`+Object.entries(TY).map(([k,v])=>`<button class="pill ${S.t==k?"on":""}" onclick="S.t='${k}';render()">${v}</button>`).join("");
$("fg").innerHTML=["Men","Women"].map(g=>`<label><input type="checkbox" style="width:auto" ${S.g==g?"checked":""} onchange="S.g=this.checked?'${g}':'';render()">${g}</label>`).join("");
$("fs").innerHTML=["XS","S","M","L","XL","XXL"].map(s=>`<span class="sz ${S.s==s?"on":""}" onclick="S.s=S.s=='${s}'?'':'${s}';render()">${s}</span>`).join("");
$("fc").innerHTML=Object.keys(C).map(c=>`<span class="sw ${S.c==c?"on":""}" title="${c}" style="background:${C[c]}" onclick="S.c=S.c=='${c}'?'':'${c}';render()"></span>`).join("");
$("ttl").textContent=S.f=="wish"?"Wishlist":S.f=="new"?"New Arrivals":S.f=="best"?"Best Sellers":S.g||"All Products";$("cn").textContent=r.length+" found";
$("grid").innerHTML=r.map(p=>`<div class="card"><div class="im" onclick="view(${p.id})">${art(p,p.colors[0])}${p.isNew?'<span class="tag">NEW</span>':p.best?'<span class="tag">BEST SELLER</span>':""}<button class="wb" onclick="event.stopPropagation();tw(${p.id})">${wish.includes(p.id)?"♥":"♡"}</button></div><div class="inf"><b>${p.name}</b><span>${pf(p.price)}</span><div class="dots">${p.colors.map(c=>`<i style="background:${C[c]}" title="${c}"></i>`).join("")}</div><div class="acts"><button onclick="view(${p.id})">Quick View</button><button onclick="${p.sizes.length>1?"view("+p.id+")":"add("+p.id+",'"+p.sizes[0]+"','"+p.colors[0]+"',1)"}">Add to Cart</button></div></div></div>`).join("")||"<p>No products match.</p>";
$("wc").textContent=wish.length;$("cc").textContent=cartD.reduce((a,b)=>a+b.qty,0);$("ctt").textContent=pf(tot());save()}
function tw(id){wish=wish.includes(id)?wish.filter(x=>x!=id):[...wish,id];render()}
function add(id,s,c,q,hex){hex=/^#[0-9a-f]{6}$/i.test(hex||"")?hex.toLowerCase():undefined;const k=cartD.find(i=>i.id==id&&i.s==s&&i.c==c&&i.hex==hex);k?k.qty=Math.min(20,k.qty+q):cartD.push({id,s,c,qty:Math.min(20,q),hex});render();toast("Added to cart");}
const tot=()=>cartD.reduce((a,i)=>a+i.qty*P[i.id-1].price,0);
function openCart(){drawCart();cart.classList.add("on")}
function drawCart(){$("cl").innerHTML=cartD.map((i,n)=>{const p=P[i.id-1];return`<div class="li"><div class="im">${art(p,i.c)}</div><div style="flex:1"><b>${p.name}</b><br>${cn(i)} · ${i.s}<br>${pf(p.price)} × ${i.qty} = <b>${pf(p.price*i.qty)}</b><div class="q"><button onclick="qty(${n},-1)">−</button> ${i.qty} <button onclick="qty(${n},1)">+</button> <button style="width:auto;padding:0 8px" onclick="qty(${n},-99)">Remove</button></div></div></div>`}).join("")||"<p>Your cart is empty.</p>";
$("ct").innerHTML=cartD.length?`<div style="font-size:14px;line-height:1.8">Subtotal: ${pf(tot())}<br>Delivery: ${ship()?pf(ship()):"Free"}<br><b style="font-size:16px">Total: ${pf(tot()+ship())}</b></div><br><button class="btn" onclick="checkout()">Checkout</button>`:""}
function qty(n,d){cartD[n].qty=Math.min(20,cartD[n].qty+d);if(cartD[n].qty<1)cartD.splice(n,1);render();drawCart()}
function checkout(){if(!cartD.length)return;cart.classList.remove("on");pm.classList.remove("on");$("os").innerHTML=cartD.map(i=>`${P[i.id-1].name} (${cn(i)}, ${i.s}) × ${i.qty}`).join("<br>")+`<br>Subtotal: ${pf(tot())}<br>Delivery: ${ship()?pf(ship()):"Free"}<br><b>Total: ${pf(tot()+ship())}</b>`;co.classList.add("on")}
function place(e){e.preventDefault();if($("hp").value||Date.now()-(window.lo||0)<5000||!cartD.length)return;window.lo=Date.now();const id="SP-"+Math.floor(100000+Math.random()*900000);
/* INTEGRATION POINT: send order + payment to your backend/gateway here */
try{localStorage.setItem("sp_last",id)}catch(x){}cartD=[];render();co.classList.remove("on");toast("Order "+id+" placed (demo, no backend yet)")}
function track(){const v=$("tk").value.trim();$("tr").innerHTML=!v?"Enter an order ID.":/^SP-\d{6}$/i.test(v)?`Order <b>${esc(v.toUpperCase())}</b>: Processing → Packed → Out for delivery.<br><i>Demo status. Connect your order API.</i>`:"Invalid order ID. Format: SP-123456"}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ship=()=>cartD.length&&tot()<5000?250:0;
const go=()=>{render();$("shop").scrollIntoView()};const setT=t=>{S.t=t;S.f="";render()};
const fam=p=>P.filter(x=>x.name.split(" · ")[0]==p.name.split(" · ")[0]);
function swc(id){const s=cur.s,q=cur.q;view(id);if(P[id-1].sizes.includes(s))cur.s=s;cur.q=q;pd()}
const cn=i=>i.hex?"Custom "+i.hex.toUpperCase():i.c;
let recent=[];try{recent=JSON.parse(L("sp_recent")||"[]").filter(x=>/^#[0-9a-f]{6}$/i.test(x)).slice(0,10)}catch(e){}
const hsv2rgb=(h,s,v)=>{h=((h%360)+360)%360;const c=v*s,x=c*(1-Math.abs((h/60)%2-1)),m=v-c;let r=0,g=0,b=0;if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}return[r+m,g+m,b+m]};
const CZ={};
function prep(src,cb){const c=CZ[src];if(c)return cb(c);const im=new Image();im.onload=()=>{const w=im.naturalWidth,h=im.naturalHeight,cv=document.createElement("canvas");cv.width=w;cv.height=h;const x=cv.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0);let d;try{d=x.getImageData(0,0,w,h)}catch(e){return cb(null)}
const px=d.data,n=w*h,H=new Float32Array(n),S=new Float32Array(n),V=new Float32Array(n),hist=new Float32Array(36);
for(let i=0;i<n;i++){const r=px[4*i]/255,g=px[4*i+1]/255,b=px[4*i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),dl=mx-mn;let hh=0;if(dl){hh=mx==r?((g-b)/dl)%6:mx==g?(b-r)/dl+2:(r-g)/dl+4;hh*=60;if(hh<0)hh+=360}H[i]=hh;S[i]=mx?dl/mx:0;V[i]=mx;if(S[i]>.35&&V[i]>.15&&!(hh>=5&&hh<45))hist[Math.floor(hh/10)%36]++}
let bi=0,bv=0;for(let i=0;i<36;i++){const t=hist[i]+hist[(i+35)%36]+hist[(i+1)%36];if(t>bv){bv=t;bi=i}}
let dom=bi*10+5,lo=22,hi=22;if(dom>315||dom<10){dom=352;lo=24;hi=10}
const W=new Float32Array(n),idx=[];let ss=0,vs=0,cnt=0;
for(let i=0;i<n;i++){const dd=((H[i]-dom+540)%360)-180;let w1=dd<0?(dd>=-lo?(dd>-lo+6?1:(dd+lo)/6):0):(dd<=hi?(dd<hi-6?1:(hi-dd)/6):0);w1*=Math.min(1,Math.max(0,(S[i]-.18)/.12))*Math.min(1,Math.max(0,(V[i]-.06)/.08));W[i]=w1;if(w1>=.01)idx.push(i);if(w1>.5){ss+=S[i];vs+=V[i];cnt++}}
const o={w,h,d,S,V,W,idx,ss:cnt?ss/cnt:1,vs:cnt?vs/cnt:1,ok:cnt>200};CZ[src]=o;cb(o)};im.onerror=()=>cb(null);im.src=src}
function recolorURL(o,hex){const n=parseInt(hex.slice(1),16),R=(n>>16)/255,G=((n>>8)&255)/255,B=(n&255)/255,mx=Math.max(R,G,B),mn=Math.min(R,G,B),dl=mx-mn;let th=0;if(dl){th=mx==R?((G-B)/dl)%6:mx==G?(B-R)/dl+2:(R-G)/dl+4;th*=60;if(th<0)th+=360}const ts=mx?dl/mx:0,tv=mx;
if(!o.oc){o.oc=document.createElement("canvas");o.oc.width=o.w;o.oc.height=o.h;o.ox=o.oc.getContext("2d");o.od=new ImageData(new Uint8ClampedArray(o.d.data),o.w,o.h)}
const sr=o.d.data,ds=o.od.data,I=o.idx;
for(let k=0;k<I.length;k++){const i=I[k],w=o.W[i],q=hsv2rgb(th,Math.min(1,o.S[i]*ts/o.ss),Math.min(1,o.V[i]*tv/o.vs));ds[4*i]=sr[4*i]*(1-w)+q[0]*255*w;ds[4*i+1]=sr[4*i+1]*(1-w)+q[1]*255*w;ds[4*i+2]=sr[4*i+2]*(1-w)+q[2]*255*w}
o.ox.putImageData(o.od,0,0);return o.oc.toDataURL("image/jpeg",.88)}
let raf=0;
function applyCustom(){const imgs=document.querySelectorAll("#mimg img");if(!imgs.length||!cur.custom)return;const p=P[cur.id-1],src=gi(p,cur.c)[cur.v];if(!src)return;prep(src,o=>{if(!o||!o.ok){toast("Custom color preview is not available for this photo");return}{const u=recolorURL(o,cur.custom);imgs.forEach(i=>i.src=u)}})}
function setCustom(hex,commit){if(!/^#[0-9a-f]{6}$/i.test(hex))return;hex=hex.toLowerCase();cur.custom=hex;const a=$("hx"),b=$("nc"),c=$("cpv");if(a&&document.activeElement!==a)a.value=hex;if(b)b.value=hex;if(c)c.style.background=hex;
if(commit){recent=[hex,...recent.filter(x=>x!=hex)].slice(0,10);try{localStorage.setItem("sp_recent",JSON.stringify(recent))}catch(e){}drawRecent()}
cancelAnimationFrame(raf);raf=requestAnimationFrame(applyCustom)}
const hxin=v=>{if(/^#[0-9a-f]{6}$/i.test(v))setCustom(v,false)};
function resetC(){cur.custom=null;pd()}
function drawRecent(){const r=$("rc");if(r)r.innerHTML=recent.map(h=>`<span class="sw" style="background:${h}" title="${h}" onclick="setCustom('${h}',true)"></span>`).join("")||'<span style="font-size:12px;color:var(--m)">None yet</span>'}
const picker=()=>`<details class="cp" ${cur.custom||cur.cpOpen?"open":""} ontoggle="cur.cpOpen=this.open"><summary style="cursor:pointer"><b style="font-size:13px">Pick any color</b> <span style="font-size:11px;color:var(--m)">custom color preview</span></summary><div style="font-size:11px;color:var(--m);margin-top:6px">Move over the bar to preview</div><div id="spec" class="spec"></div><div id="spec2" class="spec2"></div><div class="row" style="align-items:center"><span class="sw" id="cpv" style="background:${cur.custom||"#ffffff"}"></span><input id="hx" maxlength="7" value="${cur.custom||"#ffffff"}" style="width:100px" oninput="hxin(this.value)" aria-label="Hex color"><input type="color" id="nc" value="${cur.custom||"#ffffff"}" oninput="setCustom(this.value,true)" style="width:46px;padding:2px;height:40px" aria-label="Color picker"><button class="btn o" style="padding:9px 14px" onclick="resetC()">Reset</button></div><div style="font-size:12px;color:var(--m);margin-top:6px">Recent colors</div><div id="rc" class="row" style="margin:2px 0"></div></details>`;
function bindPicker(){const sp=$("spec"),s2=$("spec2");if(!sp)return;
const pos=(e,el)=>{const r=el.getBoundingClientRect();return[Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))]};
const hx=(r,g,b)=>"#"+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,"0")).join("");
const f1=(e,c)=>{const[x,y]=pos(e,sp),a=y<.4?0:(y-.4)/.6,q=hsv2rgb(x*359,1,1);setCustom(hx(q[0]*255*(1-a)+128*a,q[1]*255*(1-a)+128*a,q[2]*255*(1-a)+128*a),c)};
const f2=(e,c)=>{const v=255*(1-pos(e,s2)[0]);setCustom(hx(v,v,v),c)};
[[sp,f1],[s2,f2]].forEach(([el,f])=>{el.onpointermove=e=>f(e,false);el.onpointerdown=e=>{try{el.setPointerCapture(e.pointerId)}catch(x){}f(e,false)};el.onpointerup=e=>f(e,true)});drawRecent()}
let z={k:1,x:0,y:0},pts=new Map(),pd0=0,mv=0,multi=false;
function zclamp(){const v=$("zv"),W=v.clientWidth,H=v.clientHeight;z.k=Math.min(8,Math.max(1,z.k));z.x=Math.min(0,Math.max(W*(1-z.k),z.x));z.y=Math.min(0,Math.max(H*(1-z.k),z.y));$("zi").style.transform=`translate(${z.x}px,${z.y}px) scale(${z.k})`;$("zl").textContent=Math.round(z.k*100)+"%";v.style.cursor=z.k>1?"grab":"zoom-in"}
function zat(nk,mx,my){nk=Math.min(8,Math.max(1,nk));const r=nk/z.k;z.x=mx-(mx-z.x)*r;z.y=my-(my-z.y)*r;z.k=nk;zclamp()}
function zb(f){const v=$("zv");zat(z.k*f,v.clientWidth/2,v.clientHeight/2)}
function zreset(){z={k:1,x:0,y:0};zclamp()}
function zoom(){const el=document.querySelector("#mimg img.mi");if(!el){toast("Zoom works on photos");return}
$("lbi").innerHTML=`<button class="x" onclick="lb.classList.remove('on')" aria-label="Close">×</button><div id="zv"><img id="zi" alt="Zoom" src="${el.src}" draggable="false"></div><div class="zc"><button onclick="zb(1.5)">＋</button><button onclick="zb(.67)">－</button><button onclick="zreset()">Reset</button><b id="zl">100%</b><span style="color:var(--m)">Scroll / pinch to zoom · drag to move · tap to zoom in</span></div>`;
lb.classList.add("on");z={k:1,x:0,y:0};pts=new Map();multi=false;const v=$("zv");
v.addEventListener("wheel",e=>{e.preventDefault();const r=v.getBoundingClientRect();zat(z.k*(e.deltaY<0?1.25:.8),e.clientX-r.left,e.clientY-r.top)},{passive:false});
v.onpointerdown=e=>{try{v.setPointerCapture(e.pointerId)}catch(x){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size==1)mv=0;if(pts.size==2){multi=true;const[a,b]=[...pts.values()];pd0=Math.hypot(a.x-b.x,a.y-b.y)}};
v.onpointermove=e=>{if(!pts.has(e.pointerId))return;const o=pts.get(e.pointerId),dx=e.clientX-o.x,dy=e.clientY-o.y;mv+=Math.abs(dx)+Math.abs(dy);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(pts.size==2){const[a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y),r=v.getBoundingClientRect();if(pd0)zat(z.k*d/pd0,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);pd0=d}else if(z.k>1){z.x+=dx;z.y+=dy;zclamp()}};
const up=e=>{const was=pts.has(e.pointerId);pts.delete(e.pointerId);if(!was)return;if(pts.size==0){if(mv<6&&!multi){const r=v.getBoundingClientRect();z.k>1?zreset():zat(3,e.clientX-r.left,e.clientY-r.top)}multi=false}};
v.onpointerup=up;v.onpointercancel=up}
document.addEventListener("keydown",e=>{if(e.key=="Escape"){lb.classList.remove("on");pm.classList.remove("on")}});
function addCur(){if(!cur.s){toast("Please select a size");return}add(cur.id,cur.s,cur.c,cur.q,cur.custom);cur.added=1;pd()}
function buyCur(){if(!cur.s){toast("Please select a size");return}add(cur.id,cur.s,cur.c,cur.q,cur.custom);checkout()}
let cur={};
function view(id){const p=P[id-1];cur={id,c:p.colors[0],s:p.sizes.length>1?"":p.sizes[0],q:1,v:0};pd()}
function pd(){const ad=cur.added;cur.added=0;const p=P[cur.id-1],rel=P.filter(x=>x.type==p.type&&x.id!=p.id).slice(0,4);
$("pb").innerHTML=`<button class="x" onclick="pm.classList.remove('on')">×</button><div class="pd"><div><div class="im" id="mimg" onclick="zoom()">${art(p,cur.c,cur.v)}<span class="tag" style="left:auto;right:10px;background:#171717"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" style="vertical-align:-1px;margin-right:4px"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>Click to zoom</span></div><div class="th">${(gi(p,cur.c).length?gi(p,cur.c).map((_,v)=>v):[0,1,2]).map(v=>`<div class="im ${cur.v==v?"on":""}" onclick="cur.v=${v};pd()">${art(p,cur.c,v)}</div>`).join("")}</div></div>
<div><h2 style="margin:0">${p.name}</h2><h3 style="color:var(--b)">${pf(p.price)}</h3><p style="font-size:14px">${p.desc}</p><b>Color: ${cur.c}</b><div>${fam(p).map(x=>`<span class="sw ${x.id==p.id?"on":""}" title="${x.colors[0]}" style="background:${C[x.colors[0]]}" onclick="swc(${x.id})"></span>`).join("")}</div>${picker()}<b>Size</b> ${cur.s?"":'<span style="font-size:12px;color:var(--b)">Select a size to add to cart</span>'}<div>${p.sizes.map(s=>`<span class="sz ${cur.s==s?"on":""}" onclick="cur.s='${s}';pd()">${s}</span>`).join("")}</div><br><div class="q"><button onclick="cur.q=Math.max(1,cur.q-1);pd()">−</button> ${cur.q} <button onclick="cur.q++;pd()">+</button></div><div class="row"><button class="btn" ${cur.s?"":"disabled"} onclick="addCur()">Add to Cart</button><button class="btn o" ${cur.s?"":"disabled"} onclick="buyCur()">Buy Now</button><button class="btn o" onclick="tw(${p.id});pd()">${wish.includes(p.id)?"♥":"♡"}</button></div>${ad?`<div class="okp">&#10003; Added to cart · ${cartD.reduce((a,b)=>a+b.qty,0)} item(s) · Total ${pf(tot()+ship())}<div class="row"><button class="btn" onclick="pm.classList.remove('on');openCart()">View Cart</button><button class="btn o" onclick="checkout()">Checkout</button></div></div>`:""}
<details><summary>Size guide</summary>S: chest 36" · M: 38" · L: 40" · XL: 42" · XXL: 44". Unsure? <a target="_blank" rel="noopener noreferrer" href="https://wa.me/${WA}" style="text-decoration:underline">Ask us on WhatsApp</a>.</details><details><summary>Shipping & returns</summary>3–5 day delivery. 7-day exchange on unworn items.</details></div></div>
<h3>Related Products</h3><div class="grid">${rel.map(x=>`<div class="card"><div class="im" onclick="view(${x.id})">${art(x,x.colors[0])}</div><div class="inf"><b>${x.name}</b><span>${pf(x.price)}</span></div></div>`).join("")}</div>`;pm.classList.add("on");bindPicker();applyCustom()}
{const q=P.find(x=>x.name.startsWith("Prime Scrub Set"));$("rack").innerHTML=`<img src="${q.im[q.colors[0]][1]}" alt="Stitch Prime scrubs on hangers" style="width:100%;max-width:460px;height:100%;min-height:500px;max-height:540px;object-fit:cover;object-position:50% 20%;display:block;border-radius:230px 230px 0 0">`;}
$("wa").href=$("wal").href="https://wa.me/"+WA;render();
