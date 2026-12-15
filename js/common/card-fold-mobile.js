/* [퍼블] 모바일: 설명 카드 접기 */
{
/* 모바일: 설명 카드는 접어 두고 '펼치기'로 열기 */
const sel=["#regist .two>.card","#attend .grid3>.card","#attend .two>.card","#voting .two>.card","#event .grid3.g2>.card"];
document.querySelectorAll(sel.join(",")).forEach(c=>{const h=c.querySelector(":scope>h4");if(!h)return;c.classList.add("fold");
 const b=document.createElement("button");b.type="button";b.className="fbt";b.innerHTML="펼치기 <i>▾</i>";h.appendChild(b);
 h.addEventListener("click",e=>{if(!matchMedia("(max-width:600px)").matches)return;e.preventDefault();const o=c.classList.toggle("open");b.firstChild.textContent=o?"접기 ":"펼치기 "})});
}
