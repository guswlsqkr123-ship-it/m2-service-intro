/* [퍼블·개발] 콘텐츠 보호: 우클릭·복사·저장·인쇄 차단, 캡처 시 가림 — 서버 쪽 접근 제한과 함께 유지 */
{
/* 콘텐츠 보호: 우클릭·복사·드래그·저장·인쇄 단축키 차단, 화면 캡처 시도 시 가림 */
const g=document.createElement("div");g.className="guard";g.innerHTML="<div><b>보호된 화면입니다</b>엠투커뮤니티 제안 자료는 캡처·복사할 수 없습니다.<br><small style='opacity:.7'>화면을 누르면 다시 볼 수 있습니다.</small></div>";document.body.appendChild(g);
const t=document.createElement("div");t.className="gtoast";document.body.appendChild(t);let tt=0;
const toast=m=>{t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),1600)};
const editable=e=>e&&e.closest&&e.closest("input,textarea,select,[contenteditable]");
const cover=()=>{g.classList.add("on")};const uncover=()=>g.classList.remove("on");
g.addEventListener("click",uncover);
document.addEventListener("contextmenu",e=>{e.preventDefault();toast("복사, 화면캡처는 불가능합니다")});
["copy","cut"].forEach(k=>document.addEventListener(k,e=>{if(editable(e.target))return;e.preventDefault();try{e.clipboardData.setData("text/plain","")}catch(_){}toast("복사할 수 없는 자료입니다")}));
document.addEventListener("selectstart",e=>{if(!editable(e.target))e.preventDefault()});
document.addEventListener("dragstart",e=>{if(e.target.tagName==="IMG"||!editable(e.target))e.preventDefault()});
const clear=()=>{try{navigator.clipboard&&navigator.clipboard.writeText("")}catch(_){}};
document.addEventListener("keydown",e=>{const k=(e.key||"").toLowerCase(),m=e.ctrlKey||e.metaKey;
 if(k==="printscreen"){e.preventDefault();cover();clear();toast("화면 캡처는 사용할 수 없습니다");return}
 if(m&&e.shiftKey&&["3","4","5","s"].includes(k)){e.preventDefault();cover();clear();return}
 if(k==="f12"||(m&&e.shiftKey&&["i","j","c"].includes(k))||(m&&["u","s","p"].includes(k))||(m&&["c","x","a"].includes(k)&&!editable(e.target))){e.preventDefault();toast("사용할 수 없는 기능입니다")}
},true);
document.addEventListener("keyup",e=>{if((e.key||"").toLowerCase()==="printscreen"){clear();cover()}},true);
addEventListener("beforeprint",cover);addEventListener("afterprint",uncover);
/* 모바일: 앱 전환 화면·백그라운드 미리보기에서 내용 가리기, 길게 누르기 저장 차단 */
document.addEventListener("visibilitychange",()=>{if(document.hidden)cover()});addEventListener("pagehide",cover);addEventListener("blur",()=>{if(matchMedia("(pointer:coarse)").matches)cover()});
document.addEventListener("touchstart",e=>{if(e.target.tagName==="IMG")e.target.style.webkitTouchCallout="none"},{passive:true});
}
