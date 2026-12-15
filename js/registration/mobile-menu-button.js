/* [퍼블] 등록 데모: 모바일 메뉴 버튼 */
{
const b=document.getElementById("rsMb"),B=document.getElementById("rsB");if(b&&B){
const set=o=>{B.classList.toggle("mopen",o);b.setAttribute("aria-expanded",o)};
b.addEventListener("click",e=>{e.stopPropagation();set(!B.classList.contains("mopen"))});
document.getElementById("rsNav").addEventListener("click",e=>{if(e.target.closest("button"))setTimeout(()=>set(false),60)});
B.addEventListener("click",e=>{if(!e.target.closest(".rs-nav,.rs-mb")&&B.classList.contains("mopen"))set(false)});
}}
