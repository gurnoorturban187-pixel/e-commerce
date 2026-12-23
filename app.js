const products = [
  {id:1,name:"Everyday Carry Tote",category:"Accessories",price:1299,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85"},
  {id:2,name:"Studio Wireless Headphones",category:"Tech",price:3499,tag:"NEW",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"},
  {id:3,name:"Soft Form Ceramic Vase",category:"Home",price:899,tag:"JUST IN",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85"},
  {id:4,name:"Daily Ritual Bottle",category:"Wellness",price:749,tag:"EVERYDAY",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85"},
  {id:5,name:"Sculpted Shoulder Bag",category:"Accessories",price:2199,tag:"POPULAR",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85"},
  {id:6,name:"Minimal Desk Speaker",category:"Tech",price:2799,tag:"NEW",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85"},
  {id:7,name:"Calm Space Candle",category:"Home",price:599,tag:"SMALL JOY",image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85"},
  {id:8,name:"Slow Morning Journal",category:"Wellness",price:449,tag:"THOUGHTFUL PICK",image:"https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=85"}
];
const money = value => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);
const grid = document.querySelector("#product-grid");
const cart = new Map();
const favorites = new Set();
let activeCategory = "All";
let searchTerm = "";
let toastTimer;
function showToast(message){const toast=document.querySelector("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200)}
function renderProducts(){
  let visible=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&p.name.toLowerCase().includes(searchTerm));
  const sort=document.querySelector("#sort-select").value;
  if(sort==="low")visible.sort((a,b)=>a.price-b.price);
  if(sort==="high")visible.sort((a,b)=>b.price-a.price);
  grid.innerHTML=visible.map((p,i)=>`<article class="product-card" style="animation-delay:${i*45}ms">
    <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span>
    <button class="wishlist ${favorites.has(p.id)?"active":""}" data-wishlist="${p.id}" aria-label="${favorites.has(p.id)?"Remove from":"Add to"} wishlist" aria-pressed="${favorites.has(p.id)}">♡</button>
    <button class="quick-add" data-add="${p.id}">Add to bag — ${money(p.price)}</button></div>
    <div class="product-meta"><div><p class="product-category">${p.category}</p><h3 class="product-name">${p.name}</h3></div><p class="product-price">${money(p.price)}</p></div>
  </article>`).join("");
  document.querySelector("#no-results").hidden=visible.length!==0;
}
function addToCart(id){cart.set(id,(cart.get(id)||0)+1);renderCart();showToast("Added to your bag ✳")}
function renderCart(){
  const entries=[...cart.entries()];
  const count=entries.reduce((sum,[,qty])=>sum+qty,0);
  const total=entries.reduce((sum,[id,qty])=>sum+products.find(p=>p.id===id).price*qty,0);
  document.querySelector(".cart-count").textContent=count;
  document.querySelector("#drawer-count").textContent="("+count+")";
  document.querySelector("#cart-subtotal").textContent=money(total);
  document.querySelector("#cart-empty").hidden=count!==0;
  document.querySelector("#drawer-footer").hidden=count===0;
  document.querySelector("#cart-items").innerHTML=entries.map(([id,qty])=>{const p=products.find(item=>item.id===id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="quantity-controls"><button data-qty="${id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${qty}</span><button data-qty="${id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${id}">Remove</button></div>`}).join("");
}
function openCart(){document.querySelector("#overlay").hidden=false;document.querySelector("#cart-drawer").classList.add("open");document.querySelector("#cart-drawer").setAttribute("aria-hidden","false");document.body.classList.add("no-scroll")}
function closeCart(){document.querySelector("#overlay").hidden=true;document.querySelector("#cart-drawer").classList.remove("open");document.querySelector("#cart-drawer").setAttribute("aria-hidden","true");document.body.classList.remove("no-scroll")}
document.addEventListener("click",event=>{
 const add=event.target.closest("[data-add]");if(add){addToCart(Number(add.dataset.add));return}
 const wish=event.target.closest("[data-wishlist]");if(wish){const id=Number(wish.dataset.wishlist);favorites.has(id)?favorites.delete(id):favorites.add(id);renderProducts();showToast(favorites.has(id)?"Saved to your wishlist ♡":"Removed from wishlist");return}
 const filter=event.target.closest("[data-category]");if(filter){activeCategory=filter.dataset.category;document.querySelectorAll(".filter-chip").forEach(btn=>btn.classList.toggle("active",btn.dataset.category===activeCategory));renderProducts();return}
 const nav=event.target.closest("[data-nav-category]");if(nav){activeCategory=nav.dataset.navCategory;document.querySelectorAll(".filter-chip").forEach(btn=>btn.classList.toggle("active",btn.dataset.category===activeCategory));renderProducts()}
 const qty=event.target.closest("[data-qty]");if(qty){const id=Number(qty.dataset.qty);const next=(cart.get(id)||0)+Number(qty.dataset.delta);next<=0?cart.delete(id):cart.set(id,next);renderCart();return}
 const remove=event.target.closest("[data-remove]");if(remove){cart.delete(Number(remove.dataset.remove));renderCart()}
});
document.querySelector(".cart-toggle").addEventListener("click",openCart);
document.querySelector(".drawer-close").addEventListener("click",closeCart);
document.querySelector("#overlay").addEventListener("click",closeCart);
document.querySelector(".continue-shopping").addEventListener("click",()=>{closeCart();document.querySelector("#shop").scrollIntoView({behavior:"smooth"})});
document.querySelector(".checkout-button").addEventListener("click",()=>showToast("Demo checkout only — no payment was taken."));
document.querySelector("#sort-select").addEventListener("change",renderProducts);
document.querySelector(".search-toggle").addEventListener("click",()=>{const panel=document.querySelector(".search-panel");panel.hidden=!panel.hidden;if(!panel.hidden)document.querySelector("#search-input").focus()});
document.querySelector(".search-close").addEventListener("click",()=>{document.querySelector(".search-panel").hidden=true;document.querySelector("#search-input").value="";searchTerm="";renderProducts()});
document.querySelector("#search-input").addEventListener("input",event=>{searchTerm=event.target.value.trim().toLowerCase();activeCategory="All";document.querySelectorAll(".filter-chip").forEach(btn=>btn.classList.toggle("active",btn.dataset.category==="All"));renderProducts()});
document.querySelector(".account-button").addEventListener("click",()=>showToast("Account sign-in will be connected in the backend phase."));
document.querySelector(".menu-toggle").addEventListener("click",()=>{const nav=document.querySelector(".desktop-nav");const open=nav.style.display==="flex";nav.style.cssText=open?"":"display:flex;position:absolute;top:64px;left:0;right:0;margin:0;padding:22px 6%;background:var(--paper);border-bottom:1px solid var(--line);flex-direction:column;gap:20px"}); 
document.querySelector("#newsletter-form").addEventListener("submit",event=>{event.preventDefault();document.querySelector("#newsletter-message").textContent="Thanks for your interest! This demo form does not send or store emails.";event.target.reset()});
document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeCart();document.querySelector(".search-panel").hidden=true}});
renderProducts();renderCart();