/* [퍼블] 데모마다 '눌러보세요' 표시(나머지 탭) */
{
/* 데모마다 눌러볼 곳 표시 (추가분) */
const T=[["#vqDemo button:nth-of-type(2)","보팅 데모도 보기"],[".rgtabs button:nth-of-type(2)","눌러보세요"],["#spPick [data-i=\"1\"]","VIP 체험"],["#atQr button","QR 스캔하기"],["#crcSet","눌러보세요"],["#epCg","카테고리를 눌러 보세요"],["#apLogin","LOGIN을 눌러 로그인해 보세요"],["#apUq button","알림 보내기"],[".on-lang button:nth-of-type(2)","영문 화면 보기"]];
T.forEach(([s,t])=>{const el=document.querySelector(s);if(!el||el.classList.contains("try"))return;el.classList.add("try");const tag=document.createElement("span");tag.className="trytag";tag.textContent=t;
 const cs=getComputedStyle(el);if(cs.position==="static")el.style.position="relative";el.style.overflow="visible";el.appendChild(tag);
 void 0});
}
