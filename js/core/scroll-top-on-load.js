/* [퍼블] 접속 시 항상 맨 위에서 시작 */
{
/* 접속 시 항상 맨 위에서 시작: 주소의 #구역 표시와 이전 스크롤 위치를 무시 */
try{if("scrollRestoration" in history)history.scrollRestoration="manual"}catch(e){}
const top0=()=>{if(location.hash){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}window.scrollTo(0,0)};
top0();addEventListener("DOMContentLoaded",top0);addEventListener("load",()=>{top0();setTimeout(top0,60)});addEventListener("pageshow",top0);
/* 메뉴 클릭은 주소에 #을 남기지 않고 부드럽게 이동 */
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute("href").slice(1);const t=id&&document.getElementById(id);if(!t)return;e.preventDefault();t.scrollIntoView({behavior:"smooth",block:"start"})});
}
