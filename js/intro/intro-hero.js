/* [퍼블] 첫 화면: 체험 카드 열기, 서비스 카드와 왼쪽 배경 빛 연결, 스크롤·키·스와이프로 개요 이동 */
(function(){
const H=document.querySelector("header.top");if(!H)return;
const isIntro=()=>document.body.classList.contains("pg-intro");
H.classList.add("ion");

/* 행사 체험 카드: 역할 선택 화면 열기 */
H.querySelector("#hxTour").addEventListener("click",()=>window.__tourOpen&&window.__tourOpen(null,null,null));

/* 카드에 마우스·키보드 초점이 오면 빛의 위치(--ax, --ay)와 색조(--cool, --warm)를 조금 바꾸고, 벗어나면 기본값으로 되돌림 */
const bg=H.querySelector(".hx-bg"),cards=[...H.querySelectorAll(".hx-item")];
const still=matchMedia("(prefers-reduced-motion: reduce), (max-width: 999px)");
let back=0;
const aim=el=>{clearTimeout(back);if(still.matches)return;
 const i=cards.indexOf(el),row=i<0?-1:Math.floor(i/2),warm=i<0?1:i/(cards.length-1);
 bg.style.setProperty("--ax",(i%2===1?7:3)+"%");bg.style.setProperty("--ay",((row-1.5)*4).toFixed(1)+"%");
 bg.style.setProperty("--warm",warm.toFixed(2));bg.style.setProperty("--cool",(1-warm).toFixed(2))};
const rest=()=>{clearTimeout(back);back=setTimeout(()=>["--ax","--ay","--warm","--cool"].forEach(k=>bg.style.removeProperty(k)),140)};
H.querySelectorAll(".hx-item,.hx-tour").forEach(el=>{
 el.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")aim(el)});el.addEventListener("pointerleave",rest);
 el.addEventListener("focus",()=>{if(el.matches(":focus-visible"))aim(el)});el.addEventListener("blur",rest)});

/* 개요로 이동: 화면 끝에 닿아 있을 때만. 내용이 화면보다 길면 끝까지 스크롤한 뒤 한 번 더 내릴 때 넘어감 */
const atEnd=()=>scrollY+innerHeight>=document.documentElement.scrollHeight-4;
const busyUI=()=>!!document.querySelector("#tour.on,.tinv.on,#gv.on");
const next=()=>{if(isIntro()&&!busyUI()&&window.__pgGo)window.__pgGo("overview")};
let endAt=atEnd()?1:0,last=0;
const mark=()=>{endAt=atEnd()?endAt||Date.now():0};
addEventListener("scroll",mark,{passive:true});addEventListener("resize",mark);
const ready=()=>{mark();return endAt&&Date.now()-endAt>350};
addEventListener("wheel",e=>{if(!isIntro()||e.deltaY<20||!ready()||Date.now()-last<1200)return;last=Date.now();next()},{passive:true});
let from=null;
addEventListener("touchstart",e=>{from=isIntro()&&ready()?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
addEventListener("touchend",e=>{if(!from)return;const dx=Math.abs(from[0]-e.changedTouches[0].clientX),dy=from[1]-e.changedTouches[0].clientY;from=null;if(dy>70&&dy>dx*1.2)next()},{passive:true});
addEventListener("keydown",e=>{if(!isIntro()||!["ArrowDown","PageDown"," "].includes(e.key)||e.target.closest("a,button,input,textarea,select,[contenteditable]")&&e.key===" "||e.target.closest("input,textarea,select,[contenteditable]"))return;if(ready()){e.preventDefault();next()}});
})();
