/* [퍼블] 떠 있는 문의 버튼: 연락처 안내 */
{
/* 플로팅 문의: 연락처 안내 */
const $=id=>document.getElementById(id),M=$("ctm");
const close=()=>{M.hidden=true;$("fct").focus()};
$("fct").addEventListener("click",()=>{M.hidden=false;setTimeout(()=>M.querySelector(".ctl").focus(),60)});$("ctx").addEventListener("click",close);
M.addEventListener("click",e=>{if(e.target===M)close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!M.hidden)close()});
}
