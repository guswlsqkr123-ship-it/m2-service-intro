/* [퍼블] 보팅 데모: 안내 버튼 동작 */
(function(){const act=k=>{const $=q=>document.querySelector(q);
 if(k==="qtab"){const t=[...document.querySelectorAll("#vqQ .uph .tb>*")].find(x=>!x.classList.contains("on"));t&&t.click()}
 if(k==="vtab"){const t=[...document.querySelectorAll("#vqV .uph .tb>*")].find(x=>!x.classList.contains("on"));t&&t.click()}
 if(k==="qsel"){const b=$("#ipList .sel");b&&b.click()}
 if(k==="vstart"){const b=$("#vcStart");b&&!b.disabled&&b.click()}
 if(k==="vclose"){const b=$("#vcClose");b&&!b.disabled&&b.click()}
 if(k==="vpick"){const c=$("#upCir");if(c&&c.getAttribute("aria-disabled")!=="true"){const bs=c.querySelectorAll("button");bs[Math.floor(Math.random()*bs.length)].click()}}};
document.addEventListener("click",e=>{const t=e.target.closest("[data-qgo]");if(t)act(t.dataset.qgo)});
document.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const t=e.target.closest&&e.target.closest("li[data-qgo]");if(t){e.preventDefault();act(t.dataset.qgo)}});})()
