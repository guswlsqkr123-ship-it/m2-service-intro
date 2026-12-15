/* [퍼블] 갈라디너 관리자: 테이블 클릭 유도 */
{ /* 갈라디너 관리자: 테이블 클릭 유도 문구 — 명단 업로드 후 보이고, 테이블을 한 번 누르면 사라짐(처음부터 하면 다시) */
const tb=document.getElementById("gdTb"),hint=document.getElementById("gdTbH");
if(tb&&hint){let done=false;
 const sync=()=>{const ready=!!tb.querySelector("button[data-t]:not([disabled])");if(!ready)done=false;const on=ready&&!done;hint.hidden=!on;tb.classList.toggle("nudge",on)};
 new MutationObserver(sync).observe(tb,{childList:true});
 tb.addEventListener("click",e=>{if(e.target.closest("button[data-t]:not([disabled])")){done=true;sync()}});
 sync()}
}
