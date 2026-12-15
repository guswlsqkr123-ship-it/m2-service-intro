/* [퍼블] 메뉴별 페이지 전환(한 번에 한 탭만 보임) */
(function(){
const ids=[...document.querySelectorAll('nav .scroll a[href^="#"]')].map(a=>a.getAttribute("href").slice(1)).filter(id=>document.getElementById(id));
const lab=Object.fromEntries([...document.querySelectorAll('nav .scroll a[href^="#"]')].map(a=>[a.getAttribute("href").slice(1),a.textContent.trim()]));
const B=document.body;B.classList.add("paged");
ids.forEach((id,k)=>{const w=document.querySelector("#"+id+">.wrap");if(!w)return;const p=ids[k-1],n=ids[k+1];const d=document.createElement("div");d.className="pgr";d.innerHTML=(p?`<a class="pv" href="#${p}"><span>← 이전</span><b>${lab[p]}</b></a>`:"")+(n?`<a class="nx" href="#${n}"><span>다음 →</span><b>${lab[n]}</b></a>`:"");w.appendChild(d)});
function show(id,keep){if(id!=="intro"&&!ids.includes(id))id="overview";window.__pg=id;B.classList.toggle("pg-intro",id==="intro");ids.forEach(x=>document.getElementById(x).classList.toggle("pgon",x===id));ids.forEach(x=>B.classList.toggle("pg-"+x,x===id));
 document.querySelectorAll('nav .scroll a[href^="#"]').forEach(a=>{const on=a.getAttribute("href")==="#"+id;a.classList.toggle("cur",on);a.classList.remove("done");if(on){const sc=a.parentElement;sc.scrollTo({left:a.offsetLeft-(sc.clientWidth-a.offsetWidth)/2})}});
 if(!keep)window.scrollTo(0,0);try{history.replaceState(null,"","#"+id)}catch(e){}dispatchEvent(new Event("resize"));if(id==="intro"){const H=document.querySelector("header.top");if(H){H.classList.remove("ion");void H.offsetWidth;H.classList.add("ion")}}}
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;let busy=0;
function go(id){const back=id==="intro"&&window.__pg==="overview";if((window.__pg!=="intro"&&!back)||RM){show(id);return}if(busy)return;busy=1;const C=document.getElementById("pgCur");if(!C){show(id);busy=0;return}C.classList.remove("on","rv");void C.offsetWidth;if(back)C.classList.add("rv");C.classList.add("on");setTimeout(()=>{show(id);if(back)scrollTo(0,0)},430);setTimeout(()=>{C.classList.remove("on","rv");busy=0},1000)}
window.__pgGo=go;window.__pgShow=show;
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute("href").slice(1);if(!h)return;const t=document.getElementById(h);if(!t)return;
 if(ids.includes(h)){e.preventDefault();if(a.closest("header.top"))go(h);else show(h);return}
 const sec=t.closest("section.band");if(sec&&ids.includes(sec.id)&&sec.id!==window.__pg)show(sec.id,true)},true);
const h=(location.hash||"").slice(1);let start="intro";if(h){const t=document.getElementById(h);const sec=t&&t.closest("section.band");if(ids.includes(h))start=h;else if(sec&&ids.includes(sec.id))start=sec.id}
show(start,start!=="overview"&&!ids.includes(h));if(ids.includes(h)&&h!=="overview")window.scrollTo(0,0);
document.querySelector(".nlogo")?.addEventListener("click",()=>show("intro"));
/* 뒤로 가기·탭 복원으로 이전 화면이 그대로 돌아와도 첫 화면(인트로)부터 시작 */
addEventListener("pageshow",e=>{if(e.persisted)show("intro")});
})()
