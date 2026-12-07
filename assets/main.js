document.documentElement.classList.add("js");
/* Sylora v1.0.3 */
const WA_NUMBER="919999999999"; // <-- replace with your WhatsApp number (country code + number, no + or spaces)
const WA_TEXT="Hello Sylora, I would like to know more about your stay and events.";
const wa=t=>`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t||WA_TEXT)}`;
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa||"");a.target="_blank";a.rel="noopener"});
const hdr=document.querySelector(".hdr"),toTop=document.querySelector(".top");
const onScroll=()=>{const y=scrollY;hdr.classList.toggle("solid",y>40);toTop.classList.toggle("show",y>700);
 const b=document.querySelector(".hero .bg");if(b&&y<900)b.style.translate=`0 ${y*.18}px`};
addEventListener("scroll",onScroll,{passive:true});onScroll();
toTop.onclick=()=>scrollTo({top:0});
const menu=document.querySelector(".menu"),bg=document.querySelector(".burger");
bg.onclick=()=>{const o=menu.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.innerHTML=`<svg class="i"><use href="assets/icons.svg#${o?"close":"menu"}"/></svg>`};
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".rv,.title").forEach((el,i)=>{io.observe(el)});
// stagger inside grids
document.querySelectorAll(".grid,.feat,.stats,.mason").forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty("--d",i*.09+"s")));
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const n=+e.target.dataset.n,s=e.target.dataset.s||"";let t0;const f=t=>{t0??=t;const p=Math.min((t-t0)/1800,1);e.target.textContent=Math.floor((1-Math.pow(1-p,3))*n)+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
document.querySelectorAll("[data-n]").forEach(el=>co.observe(el));
// card tilt
if(matchMedia("(hover:hover)").matches)document.querySelectorAll(".card").forEach(c=>{c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateY(-6px)`});c.addEventListener("mouseleave",()=>c.style.transform="")});
// page transition
document.querySelectorAll("a[href]").forEach(a=>{const h=a.getAttribute("href");if(!h||h[0]=="#"||a.target||/^(https?:|mailto:|tel:)/.test(h))return;a.addEventListener("click",e=>{e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=h,380)})});
addEventListener("pageshow",e=>{if(e.persisted)document.body.classList.remove("leaving")});
// forms -> WhatsApp
document.querySelectorAll("form[data-form]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(f);const t=[...d].map(([k,v])=>`${k}: ${v}`).join("\n");window.open(wa(`Enquiry from website\n${t}`),"_blank","noopener")}));
// gallery
const lb=document.querySelector(".lb");
document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("on"));b.classList.add("on");document.querySelectorAll(".mason .g").forEach(g=>g.classList.toggle("hide",b.dataset.f!="all"&&g.dataset.c!=b.dataset.f))});
document.querySelectorAll(".mason .g").forEach(g=>g.onclick=()=>{const p=g.querySelector(".ph"),q=lb.querySelector(".ph");q.className=p.className;q.innerHTML=p.innerHTML;lb.classList.add("open")});
if(lb){lb.onclick=()=>lb.classList.remove("open");addEventListener("keydown",e=>e.key=="Escape"&&lb.classList.remove("open"))}

setTimeout(()=>document.querySelectorAll(".rv:not(.in)").forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight*1.2)e.classList.add("in")}),1500);
