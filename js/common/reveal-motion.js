/* [퍼블] 스크롤 등장 모션 */
{
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* 추가 요소에도 스크롤 등장 모션 */
const zs=".spd,.atd,.vqtabs,.vqpane,.dz,.rgd,.epd,.sgd,section h3,.dzlead";
const io=("IntersectionObserver" in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px -60px 0px"}):null;
document.querySelectorAll(zs).forEach(el=>{if(el.classList.contains("rv"))return;el.classList.add("rv");if(el.matches(".spd,.atd,.vqpane,.dz,.rgd,.epd,.sgd"))el.classList.add("rv-z");if(io&&!RM)io.observe(el);else el.classList.add("in")});
/* 상단 현위치: 각 탭 아래 진행 막대 */
const nav=document.querySelector("nav");const sc=nav.querySelector(".scroll");
const links=[...sc.querySelectorAll('a[href^="#"]')];const secs=links.map(a=>document.getElementById(a.getAttribute("href").slice(1)));
const pct=document.createElement("span");pct.className="pct";nav.appendChild(pct);
let last=-1,raf=0;
function upd(){raf=0;if(window.__pg){links.forEach(a=>{a.classList.toggle("cur",a.getAttribute("href")==="#"+window.__pg);a.classList.remove("done")});return}const H=document.documentElement.scrollHeight-innerHeight;const y=scrollY;pct.textContent=Math.round(H>0?Math.min(1,y/H)*100:0)+"%";
 const mark=y+innerHeight*.35;let cur=-1;
 secs.forEach((s,k)=>{if(!s)return;const t=s.offsetTop,h=s.offsetHeight;let p=(mark-t)/h;if(y>=H-2)p=1;p=Math.max(0,Math.min(1,p));links[k].style.setProperty("--p",p.toFixed(3));if(mark>=t)cur=k});
 if(y>=H-2)cur=secs.length-1;
 links.forEach((a,k)=>{a.classList.toggle("cur",k===cur);a.classList.toggle("done",k<cur)});
 if(cur!==last){last=cur;if(cur>=0){const a=links[cur];const L=a.offsetLeft-(sc.clientWidth-a.offsetWidth)/2;sc.scrollTo({left:L,behavior:RM?"auto":"smooth"})}}
}
addEventListener("scroll",()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});addEventListener("resize",upd);addEventListener("load",upd);upd();
}
