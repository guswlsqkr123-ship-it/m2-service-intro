/* [퍼블] 데모 바로 가기 링크(data-tab) */
{
document.addEventListener("click",e=>{const a=e.target.closest(".demo-go[data-tab]");if(!a)return;const b=document.querySelector(`.vqtabs [data-p="${a.dataset.tab}"]`);if(b&&b.getAttribute("aria-selected")!=="true")b.click();const t=document.getElementById("vqDemo");setTimeout(()=>{t.classList.remove("flash");void t.offsetWidth;t.classList.add("flash")},700)},true);
}
