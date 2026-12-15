/* [퍼블] 체험: 빌려온 데모를 남은 자리에 맞춰 축소 */
{
/* 체험: 모바일에서 빌려온 데모(웹보팅 폰·아이패드·스크린·앱)를 남은 자리에 맞춰 축소 */
const W=document.getElementById("tour");
if(W){const B=document.getElementById("trBor"),LF=W.querySelector(".trl");
 let busy=false;
 const fit=()=>{
  if(busy||!B||!LF)return;busy=true;
  try{
   const P=W.querySelector(".trp");
   if(!W.classList.contains("on")||innerWidth>700){B.style.removeProperty("--bz");if(P)P.style.removeProperty("--pz");return}
   const cs=getComputedStyle(LF);
   const box={width:LF.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),
              height:LF.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)};
   if(!W.classList.contains("bor")){
    B.style.removeProperty("--bz");
    if(!P||W.classList.contains("pick"))return;
    P.style.setProperty("--pz","1");
    const r=P.getBoundingClientRect();
    if(!r.width||!r.height)return;
    const z=Math.min(1,box.width/r.width,box.height/r.height);
    P.style.setProperty("--pz",Math.max(.5,z).toFixed(3));
    return;
   }
   if(P)P.style.removeProperty("--pz");
   B.style.setProperty("--bz","1");
   const kids=[...B.children];if(!kids.length)return;
   let w=0,h=0;
   kids.forEach(c=>{const r=c.getBoundingClientRect();w=Math.max(w,r.width);h+=r.height+10});
   if(!w||!h)return;
   const z=Math.min(1,box.width/w,(box.height-4)/h);
   B.style.setProperty("--bz",Math.max(.45,z).toFixed(3));
  }finally{busy=false}
 };
 const run=()=>requestAnimationFrame(()=>setTimeout(fit,30));
 new MutationObserver(run).observe(W,{attributes:true,attributeFilter:["class","data-dev"]});
 new MutationObserver(run).observe(B,{childList:true});
 addEventListener("resize",run);addEventListener("orientationchange",run);
}}
