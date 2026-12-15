/* [퍼블] 데모마다 '눌러보세요' 표시 */
{
const T=[["#mForm button","눌러보세요"],["#mScan","QR 스캔해보기"],["#aGo","추첨 시작!"],["#bGo","추첨 시작!"],["#rtGo","돌려보세요"],["#ltGo","응모해 보세요"],["#bbSw","켜보세요"],["#spScan","눌러보세요"],["#atLogin .btn","눌러보세요"],["#upSend","질문 보내기"],["#vcStart","클릭하세요"],["#onFill","눌러보세요"],["#rsB .rs-q .c1","눌러보세요"],["#epCg button","눌러보세요"],["#sgs .lg .bt","눌러보세요"],["#sgAuto","눌러보세요"]];
T.forEach(([s,t])=>{const el=document.querySelector(s);if(!el)return;el.classList.add("try");const tag=document.createElement("span");tag.className="trytag";tag.textContent=t;
 const cs=getComputedStyle(el);if(cs.position==="static")el.style.position="relative";if(cs.overflow!=="visible")el.style.overflow="visible";el.appendChild(tag);
 void 0});
}
