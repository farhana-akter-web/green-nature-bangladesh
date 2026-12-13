/* Fresh Basket Bangladesh - Vanilla JS store engine */
const CATEGORIES=["Fresh Vegetables","Fresh Fruits","Leafy Vegetables","Organic Vegetables","Seasonal Fruits","Potatoes and Onions","Fresh Tomatoes","Carrots","Cucumber","Green Chili","Cauliflower","Cabbage","Mango","Apple","Orange","Banana","Grapes"];
const CAT_IMG={"Fresh Vegetables":"veg-mix","Fresh Fruits":"fruit-mix","Leafy Vegetables":"leafy","Organic Vegetables":"hero-organic","Seasonal Fruits":"mango","Potatoes and Onions":"potato","Fresh Tomatoes":"tomato","Carrots":"carrot","Cucumber":"cucumber","Green Chili":"chili","Cauliflower":"cauliflower","Cabbage":"cabbage","Mango":"mango","Apple":"apple","Orange":"orange","Banana":"banana","Grapes":"grapes"};
/* price = price for base unit (1kg / 1 piece / 1 bunch). old = regular price */
const PRODUCTS=[
{id:1,name:"Fresh Deshi Tomato",bn:"দেশি টমেটো",cat:"Fresh Tomatoes",price:80,old:110,unit:"kg",img:"tomato",rating:4.8,reviews:324,stock:60,badge:"Best Seller",desc:"Firm, juicy deshi tomatoes picked at dawn from local farms. Perfect for curries, salads and sauces."},
{id:2,name:"Organic Tomato (Chemical-Free)",bn:"অর্গানিক টমেটো",cat:"Organic Vegetables",price:140,old:170,unit:"kg",img:"tomato",rating:4.9,reviews:156,stock:35,organic:true,desc:"Grown without chemical fertilisers or pesticides. Naturally ripened for a rich, tangy flavour."},
{id:3,name:"Fresh Potato (Deshi Alu)",bn:"দেশি আলু",cat:"Potatoes and Onions",price:55,old:70,unit:"kg",img:"potato",rating:4.7,reviews:512,stock:200,badge:"Best Seller",desc:"Everyday deshi potatoes, cleaned and graded. Ideal for bharta, curries and fries."},
{id:4,name:"Red Onion (Peyaj)",bn:"লাল পেঁয়াজ",cat:"Potatoes and Onions",price:95,old:120,unit:"kg",img:"onion",rating:4.6,reviews:438,stock:150,desc:"Dry, well-cured red onions with strong flavour. A kitchen essential for every Bangladeshi home."},
{id:5,name:"Sweet Carrot (Gajor)",bn:"মিষ্টি গাজর",cat:"Carrots",price:90,old:115,unit:"kg",img:"carrot",rating:4.8,reviews:267,stock:80,desc:"Crunchy, naturally sweet carrots rich in beta-carotene. Great raw, juiced or cooked."},
{id:6,name:"Organic Carrot",bn:"অর্গানিক গাজর",cat:"Organic Vegetables",price:150,old:185,unit:"kg",img:"carrot",rating:4.9,reviews:98,stock:40,organic:true,desc:"Chemical-free carrots from certified organic plots, harvested fresh every morning."},
{id:7,name:"Fresh Cucumber (Shosha)",bn:"তাজা শসা",cat:"Cucumber",price:70,old:90,unit:"kg",img:"cucumber",rating:4.7,reviews:301,stock:90,desc:"Cool, crisp cucumbers with thin skin. Perfect for salads, raita and detox water."},
{id:8,name:"Green Chili (Kacha Morich)",bn:"কাঁচা মরিচ",cat:"Green Chili",price:160,old:200,unit:"kg",img:"chili",rating:4.8,reviews:289,stock:45,badge:"Spicy Hot",desc:"Fresh, fiery green chilies that lift any dish. Hand-sorted, no rotten pieces."},
{id:9,name:"Cauliflower (Phulkopi)",bn:"ফুলকপি",cat:"Cauliflower",price:65,old:85,unit:"piece",img:"cauliflower",rating:4.6,reviews:178,stock:55,desc:"Large, white, tightly-packed cauliflower heads. Sweet and tender when cooked."},
{id:10,name:"Cabbage (Badhakopi)",bn:"বাঁধাকপি",cat:"Cabbage",price:55,old:75,unit:"piece",img:"cabbage",rating:4.5,reviews:143,stock:65,desc:"Fresh green cabbage, crisp leaves and sweet heart. Great for bhaji and salads."},
];
PRODUCTS.push(
{id:11,name:"Palong Shak (Spinach)",bn:"পালং শাক",cat:"Leafy Vegetables",price:40,old:55,unit:"bunch",img:"leafy",rating:4.7,reviews:214,stock:70,desc:"Tender spinach bunches, washed and ready to cook. Rich in iron and vitamins."},
{id:12,name:"Lal Shak (Red Amaranth)",bn:"লাল শাক",cat:"Leafy Vegetables",price:35,old:45,unit:"bunch",img:"leafy",rating:4.6,reviews:167,stock:60,desc:"Fresh red amaranth leaves, a beloved Bangladeshi shak, picked the same morning."},
{id:13,name:"Organic Leafy Greens Mix",bn:"অর্গানিক শাক",cat:"Organic Vegetables",price:90,old:120,unit:"bunch",img:"leafy",rating:4.9,reviews:87,stock:30,organic:true,desc:"Seasonal organic shak bundle grown without chemicals in Savar partner farms."},
{id:14,name:"Himsagar Mango",bn:"হিমসাগর আম",cat:"Mango",price:320,old:400,unit:"kg",img:"mango",rating:5.0,reviews:642,stock:120,badge:"Season Special",desc:"The king of Bangladeshi mangoes — fibreless, honey-sweet Himsagar from Rajshahi orchards."},
{id:15,name:"Langra Mango",bn:"ল্যাংড়া আম",cat:"Seasonal Fruits",price:280,old:340,unit:"kg",img:"mango",rating:4.9,reviews:388,stock:90,desc:"Aromatic Langra mangoes, naturally ripened without carbide. Pure seasonal joy."},
{id:16,name:"Fuji Apple (Imported)",bn:"ফুজি আপেল",cat:"Apple",price:340,old:420,unit:"kg",img:"apple",rating:4.8,reviews:296,stock:75,desc:"Crisp, sweet Fuji apples, carefully stored to keep their crunch and shine."},
{id:17,name:"Malta Orange",bn:"মাল্টা",cat:"Orange",price:260,old:320,unit:"kg",img:"orange",rating:4.7,reviews:231,stock:85,desc:"Juicy Malta oranges full of vitamin C. Sweet-tangy and perfect for juicing."},
{id:18,name:"Sagor Banana",bn:"সাগর কলা",cat:"Banana",price:120,old:150,unit:"dozen",img:"banana",rating:4.8,reviews:354,stock:100,badge:"Best Seller",desc:"Naturally ripened Sagor bananas — sweet, soft and full of energy for the family."},
{id:19,name:"Champa Banana",bn:"চাঁপা কলা",cat:"Fresh Fruits",price:90,old:110,unit:"dozen",img:"banana",rating:4.6,reviews:198,stock:80,desc:"Small, fragrant Champa bananas with a honey-like sweetness children love."},
{id:20,name:"Black Grapes (Angur)",bn:"কালো আঙুর",cat:"Grapes",price:380,old:460,unit:"kg",img:"grapes",rating:4.8,reviews:176,stock:50,desc:"Plump, sweet black grapes, seedless and freshly packed for snacking."},
{id:21,name:"Green Grapes",bn:"সবুজ আঙুর",cat:"Fresh Fruits",price:340,old:410,unit:"kg",img:"grapes",rating:4.7,reviews:142,stock:45,desc:"Crisp green grapes with a refreshing sweet-tart bite."},
{id:22,name:"Mixed Vegetable Basket",bn:"মিশ্র সবজির ঝুড়ি",cat:"Fresh Vegetables",price:450,old:580,unit:"basket",img:"veg-mix",rating:4.9,reviews:421,stock:40,badge:"Value Pack",desc:"A ready weekly basket: tomato, potato, onion, carrot, cucumber, chili and seasonal greens (approx. 5kg)."},
{id:23,name:"Seasonal Fruit Basket",bn:"মৌসুমি ফলের ঝুড়ি",cat:"Seasonal Fruits",price:850,old:1050,unit:"basket",img:"fruit-mix",rating:4.9,reviews:263,stock:30,badge:"Gift Ready",desc:"A premium gift basket of the season's best fruits — mango, apple, orange, banana and grapes."},
{id:24,name:"Organic Vegetable Box",bn:"অর্গানিক সবজি বক্স",cat:"Organic Vegetables",price:650,old:800,unit:"box",img:"hero-organic",rating:5.0,reviews:189,stock:25,organic:true,desc:"A weekly organic box from partner farms: 6-8 chemical-free vegetables, approx. 4kg."},
{id:25,name:"Fresh Brinjal (Begun)",bn:"বেগুন",cat:"Fresh Vegetables",price:85,old:105,unit:"kg",img:"veg-mix",rating:4.5,reviews:156,stock:70,desc:"Glossy purple brinjals, low-seed and tender. Perfect for begun bhaja and curries."},
{id:26,name:"Sweet Pumpkin (Misti Kumra)",bn:"মিষ্টি কুমড়া",cat:"Fresh Vegetables",price:60,old:80,unit:"kg",img:"veg-mix",rating:4.6,reviews:134,stock:65,desc:"Deep-orange sweet pumpkin, naturally sweet and rich in vitamin A."},
{id:27,name:"Lemon (Lebu) - 4 pcs",bn:"লেবু",cat:"Fresh Fruits",price:60,old:80,unit:"pack",img:"orange",rating:4.7,reviews:245,stock:110,desc:"Fragrant deshi lemons, juicy and thin-skinned. A must for every meal."},
{id:28,name:"Papaya (Paka Pepe)",bn:"পাকা পেঁপে",cat:"Seasonal Fruits",price:110,old:140,unit:"kg",img:"fruit-mix",rating:4.6,reviews:167,stock:55,desc:"Sweet ripe papaya, great for digestion and a healthy breakfast."}
);
const PROMOS={FRESH10:{pct:10,label:"10% off"},MANGO15:{pct:15,label:"15% off"},FREEDEL:{pct:0,freeDel:true,label:"Free delivery"}};
const fmt=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
let cart=store.get("fb_cart",[]),wishlist=store.get("fb_wish",[]),orders=store.get("fb_orders",[]),user=store.get("fb_user",null);
const byId=id=>PRODUCTS.find(p=>p.id==id);
function variants(p){
 if(p.unit==="kg")return[{label:"500g",price:Math.round(p.price/2),old:Math.round(p.old/2)},{label:"1kg",price:p.price,old:p.old},{label:"2kg",price:Math.round(p.price*1.9),old:p.old*2}];
 if(p.unit==="piece")return[{label:"1 piece",price:p.price,old:p.old},{label:"2 pieces",price:Math.round(p.price*1.9),old:p.old*2}];
 if(p.unit==="dozen")return[{label:"6 pcs",price:Math.round(p.price/2),old:Math.round(p.old/2)},{label:"1 dozen",price:p.price,old:p.old}];
 if(p.unit==="bunch")return[{label:"1 bunch",price:p.price,old:p.old},{label:"3 bunches",price:Math.round(p.price*2.7),old:p.old*3}];
 return[{label:"1 "+p.unit,price:p.price,old:p.old}];
}
const defaultVariant=p=>variants(p)[p.unit==="kg"||p.unit==="dozen"?1:0];
function stars(r){let h="";for(let i=1;i<=5;i++)h+=`<i class="bi bi-star${i<=Math.round(r)?"-fill":""}"></i>`;return `<span class="stars">${h}</span>`}
function toast(msg,icon="check-circle-fill"){let w=$(".toast-wrap");if(!w){w=document.createElement("div");w.className="toast-wrap";document.body.appendChild(w)}
 const t=document.createElement("div");t.className="fb-toast";t.innerHTML=`<i class="bi bi-${icon} text-warning"></i><span>${msg}</span>`;w.appendChild(t);setTimeout(()=>t.remove(),3200)}
function saveCart(){store.set("fb_cart",cart);updateBadges()}
function updateBadges(){const n=cart.reduce((a,i)=>a+i.qty,0);$$(".cart-count").forEach(e=>e.textContent=n);$$(".wish-count").forEach(e=>e.textContent=wishlist.length);
 const acc=$("#accountLabel");if(acc)acc.textContent=user?user.name.split(" ")[0]:"Login"}
function addToCart(id,variantLabel,qty=1,buyNow=false){const p=byId(id);const v=variants(p).find(x=>x.label===variantLabel)||defaultVariant(p);
 const key=id+"|"+v.label;const ex=cart.find(i=>i.key===key);
 if(ex)ex.qty+=qty;else cart.push({key,id,variant:v.label,price:v.price,qty});
 saveCart();toast(`${p.name} (${v.label}) added to cart`,"cart-check-fill");
 if(buyNow)location.href="checkout.html";else renderDrawer()}
function toggleWish(id,btn){const i=wishlist.indexOf(id);
 if(i>=0){wishlist.splice(i,1);toast("Removed from wishlist","heart")}else{wishlist.push(id);toast("Saved to wishlist","heart-fill")}
 store.set("fb_wish",wishlist);updateBadges();
 $$(`.wish-btn[data-id="${id}"]`).forEach(b=>{b.classList.toggle("active",wishlist.includes(id));b.innerHTML=`<i class="bi bi-heart${wishlist.includes(id)?"-fill":""}"></i>`});
 if(document.body.dataset.page==="wishlist")renderWishlist()}
function productCard(p){const v=defaultVariant(p);const off=Math.round((1-v.price/v.old)*100);const wished=wishlist.includes(p.id);
 return `<article class="product-card reveal">
  <div class="product-img"><span class="discount-badge">-${off}%</span>${p.organic?'<span class="organic-badge"><i class="bi bi-leaf-fill"></i> Organic</span>':p.badge?`<span class="organic-badge">${p.badge}</span>`:""}
  <button class="wish-btn ${wished?"active":""}" data-id="${p.id}" onclick="toggleWish(${p.id},this)" aria-label="Wishlist"><i class="bi bi-heart${wished?"-fill":""}"></i></button>
  <a href="product-details.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="${p.name}" loading="lazy"></a></div>
  <div class="product-body"><span class="product-cat">${p.cat}</span>
  <a class="product-name" href="product-details.html?id=${p.id}">${p.name}</a>
  <div class="small text-muted">${p.bn}</div>
  <div>${stars(p.rating)} <span class="small text-muted">${p.rating} (${p.reviews})</span></div>
  <div class="mt-2"><span class="price" data-price>${fmt(v.price)}</span><span class="old-price" data-old>${fmt(v.old)}</span></div>
  <div class="d-flex align-items-center gap-2 mt-2 mb-3"><select class="variant-select" onchange="cardVariant(this,${p.id})">
   ${variants(p).map(x=>`<option ${x.label===v.label?"selected":""}>${x.label}</option>`).join("")}</select>
   <span class="small ${p.stock<40?"text-danger":"text-success"} fw-bold"><i class="bi bi-check-circle-fill"></i> ${p.stock<40?"Only "+p.stock+" left":"In stock"}</span></div>
  <div class="mt-auto d-flex gap-2"><button class="btn btn-green flex-fill" onclick="addFromCard(this,${p.id})"><i class="bi bi-cart-plus"></i> Add to Cart</button>
  <button class="btn btn-outline-green" onclick="addFromCard(this,${p.id},true)">Buy Now</button></div></div></article>`}
function cardVariant(sel,id){const p=byId(id);const v=variants(p).find(x=>x.label===sel.value);const card=sel.closest(".product-card");
 card.querySelector("[data-price]").textContent=fmt(v.price);card.querySelector("[data-old]").textContent=fmt(v.old)}
function addFromCard(btn,id,buy=false){const sel=btn.closest(".product-card").querySelector(".variant-select");addToCart(id,sel?sel.value:null,1,buy)}
function renderInto(sel,list){const el=$(sel);if(el)el.innerHTML=list.length?list.map(p=>`<div class="col-6 col-md-4 col-xl-3">${productCard(p)}</div>`).join(""):`<div class="col-12"><div class="empty-state"><i class="bi bi-search"></i><h4 class="fw-bold mt-3">No products found</h4><p class="text-muted">Try another search or category.</p></div></div>`;observeReveals()}
/* Cart drawer */
function renderDrawer(){const box=$("#drawerItems");if(!box)return;
 box.innerHTML=cart.length?cart.map(i=>{const p=byId(i.id);return `<div class="drawer-item"><img src="images/${p.img}.jpg" alt="">
 <div class="flex-fill"><b class="small">${p.name}</b><div class="small text-muted">${i.variant} × ${i.qty}</div><b class="text-green">${fmt(i.price*i.qty)}</b></div>
 <button class="btn btn-sm btn-light" onclick="removeItem('${i.key}')"><i class="bi bi-trash text-danger"></i></button></div>`}).join("")
 :`<div class="text-center py-5"><i class="bi bi-basket fs-1 text-success"></i><p class="mt-2 fw-bold">Your basket is empty</p></div>`;
 const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);const el=$("#drawerSubtotal");if(el)el.textContent=fmt(sub)}
function removeItem(key){cart=cart.filter(i=>i.key!==key);saveCart();renderDrawer();if(["cart","checkout"].includes(document.body.dataset.page))location.reload()}
function setQty(key,qty){const i=cart.find(x=>x.key===key);if(!i)return;i.qty=Math.max(1,Math.min(50,qty));saveCart();renderCartPage();renderDrawer()}
/* Totals: Dhaka inside 60, outside 120, free >= 1000 (inside) / promo */
function totals(zone="inside",promoCode=""){const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);
 const promo=PROMOS[(promoCode||"").toUpperCase()];const discount=promo?Math.round(sub*promo.pct/100):0;
 let delivery=sub===0?0:(zone==="inside"?60:120);
 if(zone==="inside"&&sub>=1000)delivery=0;if(promo&&promo.freeDel)delivery=0;
 return{sub,discount,delivery,total:sub-discount+delivery,promo}}
function summaryHTML(t){return `
 <div class="summary-row"><span>Subtotal</span><b>${fmt(t.sub)}</b></div>
 ${t.discount?`<div class="summary-row text-success"><span>Promo discount</span><b>−${fmt(t.discount)}</b></div>`:""}
 <div class="summary-row"><span>Delivery charge</span><b>${t.delivery===0?'<span class="text-success">FREE</span>':fmt(t.delivery)}</b></div>
 <div class="summary-row summary-total"><span>Total</span><span>${fmt(t.total)}</span></div>`}
/* Home */
function initHome(){
 const vegCats=["Fresh Vegetables","Leafy Vegetables","Potatoes and Onions","Fresh Tomatoes","Carrots","Cucumber","Green Chili","Cauliflower","Cabbage"];
 const fruitCats=["Fresh Fruits","Seasonal Fruits","Mango","Apple","Orange","Banana","Grapes"];
 const catCard=c=>`<div class="col-6 col-md-4 col-lg-3"><a class="cat-card reveal" href="shop.html?cat=${encodeURIComponent(c)}">
  <img src="images/${CAT_IMG[c]}.jpg" alt="${c}" loading="lazy"><h3>${c}</h3><p>${PRODUCTS.filter(p=>p.cat===c).length} products · Shop now <i class="bi bi-arrow-right"></i></p></a></div>`;
 const vc=$("#vegCats");if(vc)vc.innerHTML=vegCats.map(catCard).join("");
 const fc=$("#fruitCats");if(fc)fc.innerHTML=fruitCats.map(catCard).join("");
 renderInto("#organicGrid",PRODUCTS.filter(p=>p.organic).slice(0,4));
 renderInto("#bestGrid",[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,8));
 renderInto("#dealGrid",[...PRODUCTS].sort((a,b)=>(1-b.price/b.old)-(1-a.price/a.old)).slice(0,4));
 startCountdown()}
function startCountdown(){const el=$("#countdown");if(!el)return;
 const tick=()=>{const now=new Date();const end=new Date();end.setHours(23,59,59,999);let s=Math.max(0,Math.floor((end-now)/1000));
  const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;
  el.innerHTML=[[h,"Hours"],[m,"Minutes"],[sec,"Seconds"]].map(([v,l])=>`<div><b>${String(v).padStart(2,"0")}</b><span>${l}</span></div>`).join("")};
 tick();setInterval(tick,1000)}
/* Shop */
let shopState={cat:"All",q:"",sort:"featured",max:1000,minRating:0};
function initShop(){const params=new URLSearchParams(location.search);
 shopState.cat=params.get("cat")||"All";shopState.q=params.get("q")||"";
 const pills=$("#catPills");pills.innerHTML=["All",...CATEGORIES].map(c=>`<button class="filter-pill ${c===shopState.cat?"active":""}" onclick="setCat('${c.replace(/'/g,"\\'")}')">${c}</button>`).join("");
 const si=$("#shopSearch");si.value=shopState.q;si.addEventListener("input",e=>{shopState.q=e.target.value;applyShop()});
 $("#sortSelect").addEventListener("change",e=>{shopState.sort=e.target.value;applyShop()});
 $("#priceRange").addEventListener("input",e=>{shopState.max=+e.target.value;$("#priceLabel").textContent=fmt(shopState.max);applyShop()});
 $("#ratingSelect").addEventListener("change",e=>{shopState.minRating=+e.target.value;applyShop()});
 applyShop()}
function setCat(c){shopState.cat=c;$$("#catPills .filter-pill").forEach(b=>b.classList.toggle("active",b.textContent===c));applyShop()}
function applyShop(){let list=PRODUCTS.filter(p=>(shopState.cat==="All"||p.cat===shopState.cat)
 &&p.price<=shopState.max&&p.rating>=shopState.minRating
 &&(p.name+" "+p.bn+" "+p.cat).toLowerCase().includes(shopState.q.toLowerCase()));
 if(shopState.sort==="low")list.sort((a,b)=>a.price-b.price);
 if(shopState.sort==="high")list.sort((a,b)=>b.price-a.price);
 if(shopState.sort==="rating")list.sort((a,b)=>b.rating-a.rating);
 if(shopState.sort==="discount")list.sort((a,b)=>(1-b.price/b.old)-(1-a.price/a.old));
 $("#resultCount").textContent=list.length+" products found"+(shopState.cat!=="All"?" in "+shopState.cat:"");
 renderInto("#shopGrid",list)}
/* Product details */
const REVIEWS=[{n:"Fatema Rahman",a:"Dhaka",r:5,t:"Very fresh quality, delivered within 2 hours. The packaging was clean and neat. Highly recommended!"},{n:"Ariful Islam",a:"Chattogram",r:5,t:"Price is reasonable compared to the local bazar, and quality is much better. Regular customer now."},{n:"Sharmin Akter",a:"Sylhet",r:4,t:"Good freshness and taste. Delivery was slightly late once, but support was helpful."}];
function initDetails(){const id=+new URLSearchParams(location.search).get("id")||1;const p=byId(id)||PRODUCTS[0];
 document.title=p.name+" — Fresh Basket Bangladesh";
 $("#crumbCat").textContent=p.cat;$("#crumbName").textContent=p.name;
 const v=defaultVariant(p);const off=Math.round((1-v.price/v.old)*100);
 const thumbs=[p.img,"veg-mix","fruit-mix","hero-organic"].filter((x,i,a)=>a.indexOf(x)===i);
 $("#detailsWrap").innerHTML=`
 <div class="col-lg-6"><img id="mainImg" class="gallery-main" src="images/${p.img}.jpg" alt="${p.name}">
 <div class="d-flex gap-2 mt-3">${thumbs.map((t,i)=>`<img class="thumb ${i===0?"active":""}" src="images/${t}.jpg" onclick="swapImg(this,'${t}')" alt="">`).join("")}</div></div>
 <div class="col-lg-6"><span class="product-cat">${p.cat}</span>
 <h1 class="fw-bold mt-1">${p.name}</h1><div class="text-muted">${p.bn}</div>
 <div class="my-2">${stars(p.rating)} <b>${p.rating}</b> <span class="text-muted">(${p.reviews} reviews)</span> · <span class="text-success fw-bold"><i class="bi bi-check-circle-fill"></i> In stock (${p.stock})</span></div>
 <div class="d-flex align-items-baseline gap-2"><span class="price fs-2" id="dPrice">${fmt(v.price)}</span><span class="old-price fs-5" id="dOld">${fmt(v.old)}</span><span class="badge bg-danger">Save ${off}%</span></div>
 <p class="text-muted mt-3">${p.desc}</p>
 <label class="fw-bold small">Select pack size</label>
 <div class="d-flex gap-2 flex-wrap my-2" id="variantBtns">${variants(p).map(x=>`<button class="filter-pill ${x.label===v.label?"active":""}" onclick="pickVariant(this,${p.id},'${x.label}')">${x.label} · ${fmt(x.price)}</button>`).join("")}</div>
 <div class="d-flex align-items-center gap-3 flex-wrap mt-4">
  <div class="qty-box"><button onclick="stepQty(-1)">−</button><input id="dQty" value="1"><button onclick="stepQty(1)">+</button></div>
  <button class="btn btn-green btn-lg flex-fill" onclick="addDetails(${p.id})"><i class="bi bi-cart-plus"></i> Add to Cart</button>
  <button class="btn btn-amber btn-lg" onclick="addDetails(${p.id},true)">Buy Now</button>
  <button class="icon-btn wish-btn position-static" data-id="${p.id}" onclick="toggleWish(${p.id},this)"><i class="bi bi-heart${wishlist.includes(p.id)?"-fill":""}"></i></button></div>
 <div class="row g-3 mt-4 text-center">
  ${[["truck","Delivery in 2-4 hrs","Inside Dhaka"],["shield-check","Quality checked","Freshness guaranteed"],["cash-coin","bKash / Nagad / COD","Easy payment"],["arrow-counterclockwise","Easy replacement","If quality is poor"]].map(x=>`<div class="col-6 col-md-3"><div class="feature-card p-3"><i class="bi bi-${x[0]} fs-3 text-green"></i><div class="fw-bold small mt-1">${x[1]}</div><div class="small text-muted">${x[2]}</div></div></div>`).join("")}
 </div></div>`;
 renderReviews(p);
 renderInto("#relatedGrid",PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(PRODUCTS.filter(x=>x.cat!==p.cat)).slice(0,4))}
let pickedVariant=null;
function swapImg(el,img){$("#mainImg").src="images/"+img+".jpg";$$(".thumb").forEach(t=>t.classList.remove("active"));el.classList.add("active")}
function pickVariant(btn,id,label){pickedVariant=label;$$("#variantBtns .filter-pill").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
 const v=variants(byId(id)).find(x=>x.label===label);$("#dPrice").textContent=fmt(v.price);$("#dOld").textContent=fmt(v.old)}
function stepQty(d){const i=$("#dQty");i.value=Math.max(1,Math.min(50,+i.value+d))}
function addDetails(id,buy=false){addToCart(id,pickedVariant,+$("#dQty").value||1,buy);if(!buy)openDrawer()}
function renderReviews(p){const mine=store.get("fb_reviews_"+p.id,[]);
 $("#reviewList").innerHTML=[...mine,...REVIEWS].map(r=>`<div class="review-card mb-3"><div class="d-flex gap-3">
 <div class="avatar">${r.n[0]}</div><div><b>${r.n}</b> <span class="text-muted small">· ${r.a}</span><div>${stars(r.r)}</div>
 <p class="mb-0 mt-1 text-muted">${r.t}</p></div></div></div>`).join("")}
function submitReview(e){e.preventDefault();const id=+new URLSearchParams(location.search).get("id")||1;
 const list=store.get("fb_reviews_"+id,[]);list.unshift({n:$("#rvName").value,a:$("#rvArea").value||"Bangladesh",r:+$("#rvRating").value,t:$("#rvText").value});
 store.set("fb_reviews_"+id,list);e.target.reset();renderReviews(byId(id));toast("Thank you! Your review was posted.","star-fill")}
/* Cart page */
function renderCartPage(){const box=$("#cartItems");if(!box)return;
 if(!cart.length){box.innerHTML=`<div class="empty-state"><i class="bi bi-basket"></i><h4 class="fw-bold mt-3">Your basket is empty</h4>
 <p class="text-muted">Add some fresh vegetables and fruits to get started.</p><a href="shop.html" class="btn btn-green">Start Shopping</a></div>`;
 $("#cartSummary").innerHTML="";return}
 box.innerHTML=cart.map(i=>{const p=byId(i.id);return `<div class="cart-item mb-3"><img src="images/${p.img}.jpg" alt="">
 <div class="flex-fill"><a href="product-details.html?id=${p.id}" class="fw-bold">${p.name}</a>
 <div class="small text-muted">${i.variant} · ${fmt(i.price)} each</div>
 <div class="qty-box mt-2"><button onclick="setQty('${i.key}',${i.qty-1})">−</button><input value="${i.qty}" onchange="setQty('${i.key}',+this.value)"><button onclick="setQty('${i.key}',${i.qty+1})">+</button></div></div>
 <div class="text-end"><b class="text-green fs-5">${fmt(i.price*i.qty)}</b><br>
 <button class="btn btn-sm btn-outline-danger mt-2" onclick="removeItem('${i.key}')"><i class="bi bi-trash"></i> Remove</button></div></div>`}).join("");
 updateCartSummary()}
function updateCartSummary(){const zone=$("#zoneSelect")?$("#zoneSelect").value:"inside";
 const promo=sessionStorage.getItem("fb_promo")||"";const t=totals(zone,promo);
 const pct=Math.min(100,t.sub/1000*100);
 $("#cartSummary").innerHTML=`<h5 class="fw-bold mb-3">Order Summary</h5>
 <label class="small fw-bold">Delivery area</label>
 <select id="zoneSelect" class="form-select mb-3" onchange="updateCartSummary()">
  <option value="inside" ${zone==="inside"?"selected":""}>Inside Dhaka — ৳60</option>
  <option value="outside" ${zone==="outside"?"selected":""}>Outside Dhaka — ৳120</option></select>
 <div class="small mb-1">${t.sub>=1000?'<b class="text-success">You unlocked FREE delivery inside Dhaka!</b>':`Add <b>${fmt(1000-t.sub)}</b> more for free delivery inside Dhaka`}</div>
 <div class="free-ship mb-3"><div style="width:${pct}%"></div></div>
 <div class="input-group mb-2"><input id="promoInput" class="form-control" placeholder="Promo code (try FRESH10)" value="${promo}">
 <button class="btn btn-green rounded-end" onclick="applyPromo()">Apply</button></div>
 <div class="small text-muted mb-3">Codes: FRESH10 · MANGO15 · FREEDEL</div>
 ${summaryHTML(t)}
 <a href="checkout.html" class="btn btn-green w-100 btn-lg mt-3">Proceed to Checkout <i class="bi bi-arrow-right"></i></a>
 <a href="shop.html" class="btn btn-outline-green w-100 mt-2">Continue Shopping</a>`}
function applyPromo(){const code=$("#promoInput").value.trim().toUpperCase();
 if(PROMOS[code]){sessionStorage.setItem("fb_promo",code);toast("Promo applied: "+PROMOS[code].label,"ticket-perforated-fill")}
 else{sessionStorage.removeItem("fb_promo");toast("Invalid promo code","x-circle-fill")}
 updateCartSummary()}
/* Checkout */
const BD_PHONE=/^01[3-9]\d{8}$/;
function initCheckout(){if(!cart.length){$("#checkoutWrap").innerHTML=`<div class="empty-state"><i class="bi bi-basket"></i>
 <h4 class="fw-bold mt-3">Your basket is empty</h4><p class="text-muted">Add products before checkout.</p>
 <a href="shop.html" class="btn btn-green">Go to Shop</a></div>`;return}
 if(user){$("#coName").value=user.name;$("#coPhone").value=user.phone||""}
 renderCheckoutSummary();
 $$('input[name="zone"]').forEach(r=>r.addEventListener("change",renderCheckoutSummary));
 $$('input[name="payment"]').forEach(r=>r.addEventListener("change",()=>{
  const v=document.querySelector('input[name="payment"]:checked').value;
  $("#txnWrap").style.display=v==="Cash on Delivery"?"none":"block";
  $("#txnLabel").textContent=v+" Transaction ID (TrxID)";
  $("#payNote").textContent=v==="Cash on Delivery"?"Pay in cash when your order arrives at your door."
   :`Send money to our ${v} merchant number 01712-345678, then enter the Transaction ID below.`}))}
function renderCheckoutSummary(){const zone=document.querySelector('input[name="zone"]:checked')?.value||"inside";
 const t=totals(zone,sessionStorage.getItem("fb_promo")||"");
 $("#checkoutItems").innerHTML=cart.map(i=>{const p=byId(i.id);return `<div class="d-flex gap-3 py-2 border-bottom">
 <img src="images/${p.img}.jpg" style="width:56px;height:56px;object-fit:cover;border-radius:12px" alt="">
 <div class="flex-fill"><b class="small">${p.name}</b><div class="small text-muted">${i.variant} × ${i.qty}</div></div>
 <b>${fmt(i.price*i.qty)}</b></div>`}).join("");
 $("#checkoutTotals").innerHTML=summaryHTML(t)}
function placeOrder(e){e.preventDefault();
 const phone=$("#coPhone").value.trim();
 if(!BD_PHONE.test(phone)){toast("Enter a valid Bangladeshi mobile number (01XXXXXXXXX)","phone-fill");$("#coPhone").focus();return}
 const payment=document.querySelector('input[name="payment"]:checked').value;
 if(payment!=="Cash on Delivery"&&$("#txnId").value.trim().length<6){toast("Enter your "+payment+" Transaction ID","credit-card-fill");return}
 const zone=document.querySelector('input[name="zone"]:checked').value;
 const t=totals(zone,sessionStorage.getItem("fb_promo")||"");
 const order={id:"FBB"+Date.now().toString().slice(-8),date:new Date().toLocaleString("en-GB"),
  name:$("#coName").value,phone,division:$("#coDivision").value,district:$("#coDistrict").value,
  upazila:$("#coUpazila").value,address:$("#coAddress").value,zone,payment,
  txn:$("#txnId").value.trim(),items:cart,...t,status:0};
 orders.unshift(order);store.set("fb_orders",orders);cart=[];saveCart();sessionStorage.removeItem("fb_promo");
 $("#checkoutWrap").innerHTML=`<div class="text-center py-5">
 <div class="mx-auto mb-4" style="width:96px;height:96px;border-radius:50%;background:#dcfce7;display:grid;place-items:center">
 <i class="bi bi-check-lg text-success" style="font-size:3rem"></i></div>
 <h2 class="fw-bold text-success">Order Placed Successfully!</h2>
 <p class="text-muted">Dhonnobad, ${order.name}! Your fresh basket is being prepared.</p>
 <div class="summary-card mx-auto text-start" style="max-width:520px">
 <div class="summary-row"><span>Order ID</span><b>${order.id}</b></div>
 <div class="summary-row"><span>Payment</span><b>${order.payment}</b></div>
 <div class="summary-row"><span>Delivery to</span><b>${order.upazila}, ${order.district}</b></div>
 <div class="summary-row"><span>Estimated delivery</span><b>${zone==="inside"?"Today, within 2-4 hours":"Within 24-48 hours"}</b></div>
 <div class="summary-row summary-total"><span>Total payable</span><span>${fmt(order.total)}</span></div></div>
 <div class="mt-4 d-flex gap-2 justify-content-center flex-wrap">
 <a href="my-orders.html" class="btn btn-green btn-lg">Track My Order</a>
 <a href="shop.html" class="btn btn-outline-green btn-lg">Continue Shopping</a></div></div>`;
 window.scrollTo({top:0,behavior:"smooth"})}
/* Orders */
function initOrders(){const box=$("#ordersWrap");
 if(!orders.length){box.innerHTML=`<div class="empty-state"><i class="bi bi-box-seam"></i><h4 class="fw-bold mt-3">No orders yet</h4>
 <p class="text-muted">Your orders will appear here after checkout.</p><a href="shop.html" class="btn btn-green">Order Fresh Now</a></div>`;return}
 const steps=["Order Placed","Preparing","On the Way","Delivered"];
 box.innerHTML=orders.map((o,idx)=>`<div class="order-card mb-4">
 <div class="d-flex justify-content-between flex-wrap gap-2"><div><b class="fs-5">${o.id}</b>
 <div class="small text-muted">${o.date} · ${o.payment} · ${o.upazila}, ${o.district}</div></div>
 <span class="badge ${o.status===3?"bg-success":o.status<0?"bg-danger":"bg-warning text-dark"} align-self-start fs-6">${o.status<0?"Cancelled":steps[o.status]}</span></div>
 <div class="status-steps">${steps.map((s,i)=>`<div class="status-step ${o.status>=i&&o.status>=0?"done":""}"><i class="bi bi-${["receipt","basket","truck","house-check"][i]}"></i>${s}</div>`).join("")}</div>
 <div class="mt-2">${o.items.map(i=>{const p=byId(i.id);return `<div class="d-flex justify-content-between small py-1 border-bottom"><span>${p?p.name:"Item"} <span class="text-muted">(${i.variant} × ${i.qty})</span></span><b>${fmt(i.price*i.qty)}</b></div>`}).join("")}</div>
 <div class="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
 <b class="fs-5">Total: <span class="text-green">${fmt(o.total)}</span></b>
 <div class="d-flex gap-2">${o.status>=0&&o.status<3?`<button class="btn btn-outline-green btn-sm" onclick="advanceOrder(${idx})">Simulate Next Step</button>
 <button class="btn btn-outline-danger btn-sm" onclick="cancelOrder(${idx})">Cancel Order</button>`:""}
 <button class="btn btn-green btn-sm" onclick="reorder(${idx})"><i class="bi bi-arrow-repeat"></i> Reorder</button></div></div></div>`).join("")}
function advanceOrder(i){orders[i].status=Math.min(3,orders[i].status+1);store.set("fb_orders",orders);initOrders();toast("Order status updated","truck")}
function cancelOrder(i){orders[i].status=-1;store.set("fb_orders",orders);initOrders();toast("Order cancelled","x-circle-fill")}
function reorder(i){orders[i].items.forEach(it=>{const ex=cart.find(c=>c.key===it.key);if(ex)ex.qty+=it.qty;else cart.push({...it})});
 saveCart();toast("Items added back to your basket","cart-check-fill");setTimeout(()=>location.href="cart.html",700)}
/* Wishlist / Auth / forms */
function renderWishlist(){const list=PRODUCTS.filter(p=>wishlist.includes(p.id));
 if(!list.length){$("#wishGrid").innerHTML=`<div class="col-12"><div class="empty-state"><i class="bi bi-heart"></i>
 <h4 class="fw-bold mt-3">Your wishlist is empty</h4><p class="text-muted">Tap the heart on any product to save it here.</p>
 <a href="shop.html" class="btn btn-green">Discover Fresh Products</a></div></div>`;return}
 renderInto("#wishGrid",list)}
function handleLogin(e){e.preventDefault();const phone=$("#liPhone").value.trim();
 if(!BD_PHONE.test(phone)){toast("Enter a valid Bangladeshi mobile number","phone-fill");return}
 const saved=store.get("fb_account",null);
 user={name:saved&&saved.phone===phone?saved.name:"Fresh Customer",phone};
 store.set("fb_user",user);toast("Welcome back, "+user.name+"!","person-check-fill");
 setTimeout(()=>location.href="my-orders.html",800)}
function handleRegister(e){e.preventDefault();const phone=$("#rgPhone").value.trim();
 if(!BD_PHONE.test(phone)){toast("Enter a valid Bangladeshi mobile number (01XXXXXXXXX)","phone-fill");return}
 if($("#rgPass").value!==$("#rgPass2").value){toast("Passwords do not match","shield-exclamation");return}
 const acc={name:$("#rgName").value,phone,email:$("#rgEmail").value};
 store.set("fb_account",acc);user={name:acc.name,phone};store.set("fb_user",user);
 toast("Account created. Welcome to Fresh Basket Bangladesh!","person-check-fill");
 setTimeout(()=>location.href="index.html",900)}
function logout(){user=null;localStorage.removeItem("fb_user");updateBadges();toast("Logged out successfully","box-arrow-right")}
function subscribeNewsletter(e){e.preventDefault();toast("Subscribed! Fresh offers will reach your inbox.","envelope-check-fill");e.target.reset()}
function sendContact(e){e.preventDefault();toast("Message sent! We will reply within 24 hours.","send-check-fill");e.target.reset()}
/* Header search */
function initSearch(){$$(".global-search").forEach(input=>{const box=input.parentElement.querySelector(".search-suggest");
 input.addEventListener("input",()=>{const q=input.value.trim().toLowerCase();
  if(q.length<2){box.style.display="none";return}
  const hits=PRODUCTS.filter(p=>(p.name+" "+p.bn+" "+p.cat).toLowerCase().includes(q)).slice(0,6);
  box.innerHTML=hits.length?hits.map(p=>`<a href="product-details.html?id=${p.id}"><img src="images/${p.img}.jpg" alt="">
   <span class="flex-fill"><b class="small">${p.name}</b><br><span class="small text-muted">${p.cat}</span></span><b class="text-green">${fmt(p.price)}</b></a>`).join("")
   :`<div class="p-3 small text-muted">No match for "${input.value}"</div>`;
  box.style.display="block"});
 input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();location.href="shop.html?q="+encodeURIComponent(input.value)}});
 document.addEventListener("click",e=>{if(!input.parentElement.contains(e.target))box.style.display="none"})})}
function openDrawer(){renderDrawer();const el=$("#cartDrawer");if(el&&window.bootstrap)bootstrap.Offcanvas.getOrCreateInstance(el).show()}
function observeReveals(){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("visible");io.unobserve(en.target)}}),{threshold:.08});
 $$(".reveal:not(.visible)").forEach(el=>io.observe(el))}
document.addEventListener("DOMContentLoaded",()=>{updateBadges();renderDrawer();initSearch();observeReveals();
 const page=document.body.dataset.page;
 if(page==="home")initHome();if(page==="shop")initShop();if(page==="details")initDetails();
 if(page==="cart")renderCartPage();if(page==="checkout")initCheckout();if(page==="orders")initOrders();
 if(page==="wishlist")renderWishlist();
 const bt=$("#backTop");if(bt){addEventListener("scroll",()=>bt.style.display=scrollY>500?"block":"none");
 bt.onclick=()=>scrollTo({top:0,behavior:"smooth"})}});
