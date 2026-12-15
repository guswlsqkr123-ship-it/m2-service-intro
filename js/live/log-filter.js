/* [퍼블] 현장 운영 로그: QR 태그 종류별 보기 */
{ /* QR 태그 기록: 전체·셀프출력·입장·퇴장 종류별로 보기 (VIP 출력은 셀프출력에 포함) */
const F=document.getElementById("lgF"),L=document.getElementById("log");
if(F&&L)F.addEventListener("click",e=>{const b=e.target.closest("button[data-f]");if(!b)return;F.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));L.dataset.f=b.dataset.f});
}
