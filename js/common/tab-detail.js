/* [퍼블] 탭 상세(네모칸) 레이아웃: 설명·현장 사진·데모 표시 */
{ /* 탭 상세 레이아웃(.mdx): 왼쪽 네모칸을 누르면 오른쪽에 설명·현장 사진·데모 표시
     현장 사진은 window.M2_PHOTOS(사진 목록)에서 data-photos 키로 가져와 그립니다. */
const EN=()=>document.documentElement.classList.contains("en");
/* 현장 사진: PC는 한 줄(MAX장)만 먼저 보여 주고, 더 있으면 다섯째 칸의 "+N"이나 제목 옆 펼치기로 모두 엽니다.
   모바일(860px 이하)은 한 줄 가로 스와이프로 넘기고, 사진 왼쪽 아래에 "현재 / 전체"를 표시합니다. */
const MAX=5;
const gLab=(g,b)=>{const o=g.classList.contains("open"),en=EN();b.innerHTML=(o?(en?"Collapse":"접기"):(en?"Expand":"펼치기"))+" <i></i>";b.setAttribute("aria-expanded",o)};
const gOpen=(g,o)=>{g.classList.toggle("open",o);const box=g.closest(".mdx-ph");if(!box)return;box.classList.toggle("open",o);const b=box.querySelector(".mdx-gb");if(b)gLab(g,b);if(o&&window.M2Fold)M2Fold.opened(box)};
function gCount(g){const n=g.parentElement.querySelector(".mdx-gc"),I=g.querySelectorAll("img");if(!n)return;n.hidden=I.length<2;if(!I.length)return;
 const max=g.scrollWidth-g.clientWidth;let i=0;if(max>4){const st=(I[1].offsetLeft-I[0].offsetLeft)||1;i=g.scrollLeft>=max-4?I.length-1:Math.round(g.scrollLeft/st)}n.textContent=(i+1)+" / "+I.length}
function photos(){document.querySelectorAll(".mdx [data-photos]").forEach(g=>{const L=(window.M2_PHOTOS||{})[g.dataset.photos]||[];const box=g.closest(".mdx-ph");if(box)box.hidden=!L.length;
 const im=p=>`<img src="${p.src}" alt="${((EN()&&p.en)||p.alt).replace(/"/g,"&quot;")}" loading="lazy">`,more=L.length>MAX;
 g.innerHTML=more?L.slice(0,MAX-1).map(im).join("")+`<button type="button" class="mdx-more" style="background-image:url('${L[MAX-1].src}')"><b>+${L.length-MAX+1}</b><span>${EN()?"More photos":"사진 더 보기"}</span></button>`+L.slice(MAX-1).map(im).join(""):L.map(im).join("");
 g.classList.toggle("has-more",more);if(!box)return;
 const c=box.querySelector(".mdx-pc");if(c)c.textContent=EN()?L.length+(L.length===1?" photo":" photos"):L.length+"장";
 let b=box.querySelector(".mdx-gb");
 if(more&&!b){b=document.createElement("button");b.type="button";b.className="mdx-gb";box.querySelector("h4").appendChild(b);b.addEventListener("click",()=>gOpen(g,!g.classList.contains("open")));
  if(window.M2Fold)M2Fold.reg(box,()=>g.classList.contains("open"),()=>gOpen(g,false))}
 if(b){b.hidden=!more;gLab(g,b)}
 if(!g.parentElement.classList.contains("mdx-gw")){const w=document.createElement("div");w.className="mdx-gw";g.before(w);w.appendChild(g);const n=document.createElement("span");n.className="mdx-gc";n.setAttribute("aria-hidden","true");w.appendChild(n);g.addEventListener("scroll",()=>gCount(g),{passive:true})}
 gCount(g)})}
photos();
document.addEventListener("click",e=>{const m=e.target.closest&&e.target.closest(".mdx-more");if(m)gOpen(m.parentElement,true)});
let lang=EN();new MutationObserver(()=>{if(EN()!==lang){lang=EN();photos()}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
function show(m,k,focus){const tiles=[...m.querySelectorAll(".mdx-tile")];tiles.forEach(t=>{const on=t.dataset.k===k;t.classList.toggle("on",on);t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1;if(on&&focus)t.focus()});
 m.querySelectorAll(".mdx-panel").forEach(p=>{const on=p.dataset.k===k;if(on&&p.hidden){p.hidden=false;p.classList.remove("in");void p.offsetWidth;p.classList.add("in")}else if(!on)p.hidden=true});
 wide(m);requestAnimationFrame(()=>dispatchEvent(new Event("resize")));
 if(matchMedia("(max-width:860px)").matches){const v=m.querySelector(".mdx-view");const y=v.getBoundingClientRect().top;if(y<60||y>innerHeight*.6)scrollBy({top:y-70,behavior:"smooth"})}
 else{const y=m.getBoundingClientRect().top;if(y<0)scrollBy({top:y-90,behavior:"smooth"})}}
/* 데모처럼 넓은 화면이 필요한 상세(.mdx-panel.wide)는 네모칸을 위쪽 한 줄로 올리고 전체 폭으로 보여 줍니다 */
function wide(m){m.classList.toggle("wide",!!m.querySelector(".mdx-panel.wide:not([hidden])"))}
document.querySelectorAll(".mdx").forEach(m=>{const nav=m.querySelector(".mdx-nav");
 nav.addEventListener("click",e=>{const t=e.target.closest(".mdx-tile");if(t)show(m,t.dataset.k)});
 nav.addEventListener("keydown",e=>{const L=[...nav.querySelectorAll(".mdx-tile")],i=L.indexOf(document.activeElement);if(i<0)return;let j=-1;
  if(e.key==="ArrowRight"||e.key==="ArrowDown")j=(i+1)%L.length;else if(e.key==="ArrowLeft"||e.key==="ArrowUp")j=(i-1+L.length)%L.length;else if(e.key==="Home")j=0;else if(e.key==="End")j=L.length-1;
  if(j>=0){e.preventDefault();show(m,L[j].dataset.k,true)}});
 m.querySelectorAll(".mdx-tile").forEach(t=>t.tabIndex=t.classList.contains("on")?0:-1);wide(m)});
/* 다른 곳에서 숨은 상세 안의 요소로 이동할 때(예: 데모 링크) 해당 항목을 먼저 엽니다 */
window.__mdxShow=el=>{const p=el&&el.closest&&el.closest(".mdx-panel");if(p&&p.hidden){const m=p.closest(".mdx");show(m,p.dataset.k)}};
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;window.__mdxShow(t);const a=t.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute("href").slice(1);if(!id)return;const el=document.getElementById(id);if(el)window.__mdxShow(el)},true);
}
