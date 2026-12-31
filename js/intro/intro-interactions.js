/* [퍼블] 인트로 마이크로 인터랙션 */
{
/* 인트로 마이크로 인터랙션: 빛 따라오기, 타일 기울기, 자석 버튼, 누름 물결, 스크롤·키·스와이프로 개요 이동 */
const H=document.querySelector("header.top");
if(H){
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
H.classList.add("ion");
/* "행사 체험해 보기" 보조 버튼: 체험(투어) 시작 화면 열기 */
H.querySelectorAll(".ixd [data-cnt]").forEach(el=>{const n=+el.dataset.cnt;if(RM||!n)return;el.textContent="0";const t0=performance.now()+1300,D=1400;const f=now=>{const p=Math.min(1,Math.max(0,(now-t0)/D)),e=1-Math.pow(1-p,4);el.textContent=Math.round(n*e).toLocaleString();if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
const TB=H.querySelector("#ictaTour");if(TB)TB.addEventListener("click",()=>{if(window.__tourOpen)window.__tourOpen(null,null,null)});
/* 서비스 바로가기 설명 한 줄: 기본 접힘, "설명 펼치기"를 누르면 타일 전체에 표시 */
const IQ=H.querySelector(".iqk"),IT=H.querySelector("#iqT");
if(IQ&&IT){const EN=()=>document.documentElement.classList.contains("en");
 const lab=()=>{const o=IQ.classList.contains("open");IT.setAttribute("aria-expanded",String(o));IT.firstChild.textContent=(o?(EN()?"Hide details":"설명 접기"):(EN()?"Show details":"설명 펼치기"))+" "};
 IT.addEventListener("click",()=>{IQ.classList.toggle("open");lab()});
 new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});lab()}
if(fine&&!RM){
 H.addEventListener("pointermove",e=>{const r=H.getBoundingClientRect();H.style.setProperty("--mx",(e.clientX-r.left)+"px");H.style.setProperty("--my",(e.clientY-r.top)+"px")});
 H.querySelectorAll(".iq").forEach(t=>{
  t.addEventListener("pointermove",e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;t.style.setProperty("--ry",((x-.5)*4).toFixed(2)+"deg");t.style.setProperty("--rx",((.5-y)*4).toFixed(2)+"deg");t.style.setProperty("--px",(x*100)+"%");t.style.setProperty("--py",(y*100)+"%")});
  t.addEventListener("pointerleave",()=>{t.style.setProperty("--rx","0deg");t.style.setProperty("--ry","0deg")})});
 const c=H.querySelector(".icta");
 if(c){c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);c.style.setProperty("--gx",(dx*.1).toFixed(1)+"px");c.style.setProperty("--gy",(dy*.16).toFixed(1)+"px")});
  c.addEventListener("pointerleave",()=>{c.style.setProperty("--gx","0px");c.style.setProperty("--gy","0px")})}
}
H.addEventListener("pointerdown",e=>{const t=e.target.closest(".icta,.iq");if(!t||RM)return;const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,sp=document.createElement("span");sp.className="rpl";sp.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;t.appendChild(sp);setTimeout(()=>sp.remove(),700)});
const atEnd=()=>document.body.classList.contains("pg-intro")||window.scrollY+innerHeight>=document.documentElement.scrollHeight-6;
const busyUI=()=>[...document.querySelectorAll("#tour.on,.tinv.on,#gv")].some(x=>x.offsetParent||getComputedStyle(x).position==="fixed"&&getComputedStyle(x).display!=="none"&&getComputedStyle(x).visibility!=="hidden"&&getComputedStyle(x).opacity!=="0");
const adv=()=>{if(document.body.classList.contains("pg-intro")&&window.__pgGo&&!busyUI())window.__pgGo("overview")};
let wl=0;addEventListener("wheel",e=>{if(!document.body.classList.contains("pg-intro")||e.deltaY<20||!atEnd())return;const n=Date.now();if(n-wl<1200)return;wl=n;adv()},{passive:true});
let ty=null,tx=0;addEventListener("touchstart",e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});
addEventListener("touchend",e=>{if(ty==null||!document.body.classList.contains("pg-intro"))return;const dy=ty-e.changedTouches[0].clientY,dx=Math.abs(tx-e.changedTouches[0].clientX);ty=null;if(dy>70&&dy>dx*1.2&&atEnd())adv()},{passive:true});
addEventListener("keydown",e=>{if(!document.body.classList.contains("pg-intro"))return;if(e.target.closest&&e.target.closest("input,textarea,select,[contenteditable]"))return;if(["ArrowDown","PageDown"," "].includes(e.key)&&atEnd()){e.preventDefault();adv()}});
}
}
