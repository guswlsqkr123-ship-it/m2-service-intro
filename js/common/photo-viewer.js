/* [퍼블] 현장 사진 크게 보기(좌우 넘김·스와이프) */
{
/* 예시이미지 크게 보기: 좌우 버튼·키보드·스와이프·가로 스크롤로 넘김 */
const V=document.createElement("div");V.className="gv";V.id="gv";V.setAttribute("role","dialog");V.setAttribute("aria-modal","true");V.setAttribute("aria-label","사진 크게 보기");
V.innerHTML='<div class="gvh"><span class="gvc" id="gvC"></span><b id="gvT"></b><button type="button" class="gvx" id="gvX" aria-label="닫기">✕</button></div><div class="gvm"><div class="gvt" id="gvTr"></div><button type="button" class="gvn p" id="gvP" aria-label="이전 사진">‹</button><button type="button" class="gvn n" id="gvN" aria-label="다음 사진">›</button></div><p class="gvcap" id="gvCap"></p><div class="gvs-row" id="gvR"></div>';
document.body.appendChild(V);
const $=id=>document.getElementById(id),tr=$("gvTr"),row=$("gvR");let L=[],cur=0,last=null,lk=0;
document.querySelectorAll(".pop").forEach(p=>{if(p.querySelector("img"))p.dataset.hint=document.documentElement.lang==="en"?"Select a photo to view it larger":"사진을 선택하시면 크게 확대해 보실 수 있습니다"});
const sm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";
function upd(){$("gvC").textContent=(cur+1)+" / "+L.length;$("gvCap").textContent=L[cur]?L[cur].alt:"";$("gvP").disabled=cur<=0;$("gvN").disabled=cur>=L.length-1;[...row.children].forEach((b,i)=>b.setAttribute("aria-current",i===cur));const a=row.children[cur];if(a)a.scrollIntoView({block:"nearest",inline:"center"})}
function go(i,b){cur=Math.max(0,Math.min(L.length-1,i));tr.scrollTo({left:cur*tr.clientWidth,behavior:b||sm()});upd()}
function open(img){const pop=img.closest(".pop");L=[...pop.querySelectorAll("img")];cur=L.indexOf(img);last=document.activeElement;
 const card=pop.closest(".hov,.qhov,.card,.mdx-panel")||pop.parentElement;const h=card&&card.querySelector("h3,h4");let ti="";if(h){const c=h.cloneNode(true);c.querySelectorAll(".peek,.pop,.fbt").forEach(x=>x.remove());ti=c.textContent.trim()}$("gvT").textContent=ti;
 tr.innerHTML=L.map(x=>'<div class="gvs"><img src="'+x.getAttribute("src")+'" alt="'+x.alt.replace(/"/g,"&quot;")+'" draggable="false"></div>').join("");
 row.innerHTML=L.map((x,i)=>'<button type="button" aria-label="'+(i+1)+'번 사진" style="background-image:url(\''+x.getAttribute("src")+'\')"></button>').join("");
 V.classList.add("on");document.documentElement.style.overflow="hidden";requestAnimationFrame(()=>{go(cur,"auto");$("gvX").focus()})}
function close(){V.classList.remove("on");document.documentElement.style.overflow="";tr.innerHTML="";if(last&&last.focus)last.focus({preventScroll:true})}
document.addEventListener("click",e=>{const im=e.target.closest&&e.target.closest(".pop img");if(im){e.preventDefault();e.stopImmediatePropagation();open(im)}},true);
$("gvX").onclick=close;$("gvP").onclick=()=>go(cur-1);$("gvN").onclick=()=>go(cur+1);
row.addEventListener("click",e=>{const b=e.target.closest("button");if(b)go([...row.children].indexOf(b))});
V.addEventListener("click",e=>{if(e.target.classList.contains("gvs")||e.target===tr)close()});
let st=0;tr.addEventListener("scroll",()=>{clearTimeout(st);st=setTimeout(()=>{const i=Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));if(i!==cur){cur=i;upd()}},80)},{passive:true});
tr.addEventListener("wheel",e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();const n=Date.now();if(n-lk<350||Math.abs(e.deltaY)<4)return;lk=n;go(cur+(e.deltaY>0?1:-1))},{passive:false});
document.addEventListener("keydown",e=>{if(!V.classList.contains("on"))return;if(e.key==="Escape"){e.stopImmediatePropagation();close()}else if(e.key==="ArrowRight"){e.preventDefault();go(cur+1)}else if(e.key==="ArrowLeft"){e.preventDefault();go(cur-1)}else if(e.key==="Home")go(0);else if(e.key==="End")go(L.length-1)},true);
addEventListener("resize",()=>{if(V.classList.contains("on"))go(cur,"auto")});
}
