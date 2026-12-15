/* [퍼블] 모바일: 떠 있는 버튼(체험·문의·TOP)을 바로가기 버튼 하나로 묶기 */
/* 모바일(700px 이하): 떠 있는 버튼(체험·문의·TOP)을 바로가기 버튼 하나로 묶기 */
{
const K=document.getElementById("fdk"),Dm=document.getElementById("fdkDim"),B=document.body,mq=matchMedia("(max-width:700px)");
if(K&&Dm){
 const EN=()=>document.documentElement.classList.contains("en"),t=(k,e)=>EN()?e:k;
 let y0=0;
 const lab=()=>{const on=B.classList.contains("fdk-on");K.setAttribute("aria-label",on?t("바로가기 닫기","Close shortcuts"):t("바로가기 열기","Open shortcuts"));K.setAttribute("aria-expanded",on?"true":"false")};
 const set=on=>{B.classList.toggle("fdk-on",on);if(on){y0=scrollY;B.classList.remove("fdk-hint")}lab()};
 K.addEventListener("click",()=>set(!B.classList.contains("fdk-on")));
 Dm.addEventListener("click",()=>set(false));
 /* 펼친 버튼 중 하나를 누르면 그 기능을 열고 접기 */
 document.addEventListener("click",e=>{if(B.classList.contains("fdk-on")&&e.target.closest("#ftour,#fct,#ftop"))setTimeout(()=>set(false),0)});
 addEventListener("keydown",e=>{if(e.key==="Escape"&&B.classList.contains("fdk-on")){set(false);K.focus()}});
 addEventListener("scroll",()=>{if(B.classList.contains("fdk-on")&&Math.abs(scrollY-y0)>40)set(false)},{passive:true});
 mq.addEventListener("change",()=>set(false));
 /* 체험 안내 카드를 닫으면 PC는 체험 버튼에 이름표를 잠깐 띄움(.ftour.hi) → 모바일은 바로가기 버튼에 같은 안내 */
 const hint=f=>B.classList.toggle("fdk-hint",f.classList.contains("hi")&&mq.matches&&!B.classList.contains("fdk-on"));
 (function watch(){const f=document.getElementById("ftour");if(f){new MutationObserver(()=>hint(f)).observe(f,{attributes:true,attributeFilter:["class"]});hint(f)}else setTimeout(watch,400)})();
 new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});lab();
}
}
