/* [퍼블] 현황판: 숫자 롤링 효과 */
{
/* 실시간 현황판: 숫자 집계 효과 (페이지 열 때 전체 롤링 + 값이 바뀌는 숫자마다 롤링) */
const L=document.getElementById("live");if(L){
const SEL="#lbd .lbf,#lbd .fl,#lbrG .ri,#lbrG .ra,#lbrG .ro,#lbrIn,#lbrOut,#lbCats .ca,#grp strong,#lbHrs .hv,#hours span";
let busy=false;
function scr(el,fin){if(el.classList.contains("lbf")||el.classList.contains("fl")){const is=[...el.children];if(!is.length)return;let n=0;const it=setInterval(()=>{busy=true;const F=n<5?fin:(el.dataset.v?[...el.dataset.v]:fin);is.forEach((d,k)=>{if(/\d/.test(fin[k]||""))d.textContent=n<5?String(Math.floor(Math.random()*10)):(F[k]??fin[k]);d.classList.remove("go");void d.offsetWidth;d.classList.add("go")});busy=false;if(++n>5)clearInterval(it)},70);return}
 let n=0;const it=setInterval(()=>{busy=true;el.textContent=n<4?fin.replace(/\d/g,()=>Math.floor(Math.random()*10)):fin;busy=false;if(++n>4){clearInterval(it);el.classList.remove("rl");void el.offsetWidth;el.classList.add("rl")}},60)}
function rollAll(){L.querySelectorAll(SEL).forEach(el=>{const fin=(el.classList.contains("lbf")||el.classList.contains("fl"))?[...el.children].map(d=>d.textContent):el.textContent;if(/\d/.test(Array.isArray(fin)?fin.join(""):fin))scr(el,fin)})}
new MutationObserver(ms=>{if(busy)return;const seen=new Set();ms.forEach(m=>{let t=m.target.nodeType===3?m.target.parentElement:m.target;if(!t)return;const el=t.closest(SEL);if(!el||seen.has(el)||el.classList.contains("lbf")||el.classList.contains("fl"))return;seen.add(el);el.classList.remove("rl");void el.offsetWidth;el.classList.add("rl")})}).observe(L,{subtree:true,childList:true,characterData:true});
let was=false;new MutationObserver(()=>{const on=L.classList.contains("pgon");if(on&&!was)setTimeout(rollAll,250);was=on}).observe(L,{attributes:true,attributeFilter:["class"]});
if(L.classList.contains("pgon")){was=true;setTimeout(rollAll,400)}}
}
