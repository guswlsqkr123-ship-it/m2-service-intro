/* [퍼블] 메뉴 바 고정 여부 표시 */
{
/* 메뉴 바가 화면 맨 위에 붙었는지 표시 → 언어·밝기 버튼 보이기 */
const nav=document.querySelector("body>nav")||document.querySelector("nav"),h=document.documentElement;
if(nav){let q=0;const chk=()=>{q=0;h.classList.toggle("navstuck",nav.getBoundingClientRect().top<=1)};
const on=()=>{if(!q){q=1;requestAnimationFrame(chk)}};
addEventListener("scroll",on,{passive:true});addEventListener("resize",on);addEventListener("hashchange",()=>setTimeout(chk,60));
new MutationObserver(on).observe(document.body,{attributes:true,attributeFilter:["class"]});chk();setTimeout(chk,400)}
}
