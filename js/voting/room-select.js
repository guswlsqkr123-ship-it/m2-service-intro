/* [퍼블] 보팅: 참가자 휴대폰 Room 1 / Room 2 선택 */
{
/* 참가자 휴대폰: Room 1 / Room 2 선택 */
document.querySelectorAll("#voting .uph .rm").forEach(r=>{const sp=[...r.children];sp.forEach((x,i)=>{x.setAttribute("role","button");x.tabIndex=0;if(i===0)x.classList.add("on");const f=()=>sp.forEach(y=>y.classList.toggle("on",y===x));x.addEventListener("click",f);x.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})})});
}
