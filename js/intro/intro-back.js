/* [퍼블] 개요 맨 위에서 위로 → 인트로 */
{/* 개요 맨 위에서 위로 스크롤·스와이프·키 → 인트로 */
const onOv=()=>window.__pg==="overview"&&!document.body.classList.contains("pg-intro");
const busyUI=()=>[...document.querySelectorAll("#tour.on,.tinv.on,#gv.on")].length>0;
let t0=0,wl=0;const mark=()=>{if(scrollY<=0){if(!t0)t0=Date.now()}else t0=0};addEventListener("scroll",mark,{passive:true});
const back=()=>{if(!onOv()||busyUI()||!window.__pgGo)return;const n=Date.now();if(n-wl<1200)return;wl=n;window.__pgGo("intro")};
const ready=()=>{mark();return scrollY<=0&&Date.now()-t0>350};
addEventListener("wheel",e=>{if(!onOv()||e.deltaY>-20)return;if(ready())back()},{passive:true});
let ty=null;addEventListener("touchstart",e=>{ty=onOv()&&ready()?e.touches[0].clientY:null;tx=e.touches[0].clientX},{passive:true});let tx=0;
addEventListener("touchend",e=>{if(ty==null)return;const dy=e.changedTouches[0].clientY-ty,dx=Math.abs(e.changedTouches[0].clientX-tx);ty=null;if(dy>90&&dy>dx*1.2&&scrollY<=0)back()},{passive:true});
addEventListener("keydown",e=>{if(!onOv()||!["ArrowUp","PageUp"].includes(e.key))return;if(e.target.closest&&e.target.closest("input,textarea,select,[contenteditable]"))return;if(ready()){e.preventDefault();back()}});
}
