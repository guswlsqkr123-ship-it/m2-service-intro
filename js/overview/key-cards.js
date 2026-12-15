/* [퍼블] 개요 첫 화면 키워드 카드 */
{
/* 개요 첫 화면
   - 키워드 카드(#ovK .ovk-c): 카드나 펼치기 버튼을 누르면 설명이 열리고 닫힙니다(PC·모바일 동일).
     화면에 처음 들어올 때 한 번만 순서대로 나타납니다: .pre(숨김) → .go(등장 애니메이션) → 끝나면 .go 제거.
   - 체험 배너(.tourban.tb-fold): 제목 줄을 누르면 설명이 열립니다. */
const EN=()=>document.documentElement.classList.contains("en"),L=[];
const lab=(box,btn)=>{const o=box.classList.contains("open"),en=EN();btn.innerHTML=(o?(en?"Collapse":"접기"):(en?"Expand":"펼치기"))+" <i></i>";btn.setAttribute("aria-expanded",o)};
const ov=document.getElementById("ovK");
if(ov){
 ov.querySelectorAll(".ovk-c").forEach((c,i)=>{const b=c.querySelector(".ovk-b");c.style.setProperty("--i",i);
  c.addEventListener("click",()=>{c.classList.toggle("open");lab(c,b);if(c.classList.contains("open")&&window.M2Fold)M2Fold.opened(c)});L.push(()=>lab(c,b));
  if(window.M2Fold)M2Fold.reg(c,()=>c.classList.contains("open"),()=>{c.classList.remove("open");lab(c,b)})});
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&"IntersectionObserver" in window){
  ov.classList.add("pre");
  const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();
   ov.classList.replace("pre","go");setTimeout(()=>ov.classList.remove("go"),3200)},{threshold:.2});
  io.observe(ov)}
}
const tb=document.querySelector(".tourban.tb-fold");
if(tb){const h=tb.querySelector(".tb-h"),b=tb.querySelector(".tb-b");
 h.addEventListener("click",()=>{tb.classList.toggle("open");lab(tb,b);if(tb.classList.contains("open")&&window.M2Fold)M2Fold.opened(tb)});L.push(()=>lab(tb,b));
 if(window.M2Fold)M2Fold.reg(tb,()=>tb.classList.contains("open"),()=>{tb.classList.remove("open");lab(tb,b)})}
L.forEach(f=>f());
let en=EN();new MutationObserver(()=>{if(EN()!==en){en=EN();L.forEach(f=>f())}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
}
