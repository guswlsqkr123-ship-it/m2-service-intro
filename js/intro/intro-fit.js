/* [퍼블] 인트로 한 화면 맞춤 */
{/* 인트로 한 화면 맞춤: 넘치면 전체를 살짝 줄임 */
const H=document.querySelector("header.top"),W=H&&H.querySelector(":scope>.wrap");
if(W){let q=0;const fit=()=>{q=0;if(!document.body.classList.contains("pg-intro")){W.style.removeProperty("--ifz");H.style.removeProperty("--ifz");return}
 H.style.setProperty("--ifz","1");const cs=getComputedStyle(H),av=H.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),nd=W.getBoundingClientRect().height;
 const z=nd>av?Math.max(.62,Math.floor(av/nd*1000)/1000):1;H.style.setProperty("--ifz",String(z))};
 const req=()=>{if(!q)q=requestAnimationFrame(fit)};
 addEventListener("resize",req);new MutationObserver(req).observe(document.body,{attributes:true,attributeFilter:["class"]});new MutationObserver(req).observe(document.documentElement,{attributes:true,attributeFilter:["class","lang"]});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(req);setTimeout(req,600);fit();window.__introFit=fit}
}
