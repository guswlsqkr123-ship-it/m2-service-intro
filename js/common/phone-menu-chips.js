/* [퍼블] 휴대폰 아래 메뉴 칩 */
{
/* 휴대폰 아래 메뉴 칩: 누르면 휴대폰 상단 메뉴를 그대로 누른 것과 같음 */
document.addEventListener("click",e=>{const b=e.target.closest(".qmn button");if(!b)return;const w=b.closest(".qmn");const ph=document.querySelector("#"+w.dataset.ph+" .uph");if(!ph)return;
 const t=[...ph.querySelectorAll(".tb>*")].find(x=>(x.dataset.t||x.textContent.replace(/\s/g,""))===b.dataset.t);t&&t.click();
 });
const sync=()=>document.querySelectorAll(".qmn").forEach(w=>{const o=document.querySelector("#"+w.dataset.ph+" .uph .tb .on");w.querySelectorAll("button").forEach(x=>x.classList.toggle("on",!!o&&o.dataset.t===x.dataset.t))});
document.addEventListener("click",()=>setTimeout(sync,0));
}
