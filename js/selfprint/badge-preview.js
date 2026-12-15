/* [퍼블] 명찰 예시 전환(data-bd) */
document.addEventListener("click",e=>{const b=e.target.closest("[data-bd]");if(!b)return;const x=b.closest(".bdx");x.querySelectorAll("[data-bd]").forEach(z=>z.classList.toggle("on",z===b));x.querySelectorAll("[data-bp]").forEach(p=>p.classList.toggle("on",p.dataset.bp===b.dataset.bd))})
