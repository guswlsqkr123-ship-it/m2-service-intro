/* [퍼블] 모바일 탭 상세 넘기기(스와이프·이전/다음) */
{
/* 모바일(860px 이하) 탭 상세 넘기기
   - 상세를 좌우로 밀면 같은 탭의 이전·다음 항목으로 넘어갑니다. 가로로 움직이는 영역(현장 사진·표)·입력칸·데모 화면에서 시작한 밀기는 넘기지 않습니다.
   - 상세 아래에 이전·다음 항목 버튼과 "현재 / 전체"를 둡니다. */
const mq=matchMedia("(max-width:860px)"),EN=()=>document.documentElement.classList.contains("en");
const noSwipe=(el,v)=>{for(let e=el;e&&e!==v;e=e.parentElement){if(e.matches("input,textarea,select,[data-noswipe],.mdx-gal,.mdx-panel.demo"))return true;
 const o=getComputedStyle(e).overflowX;if((o==="auto"||o==="scroll")&&e.scrollWidth>e.clientWidth+2)return true}return false};
document.querySelectorAll(".mdx").forEach(m=>{const v=m.querySelector(".mdx-view"),nav=m.querySelector(".mdx-nav");if(!v||!nav)return;
 const T=()=>[...nav.querySelectorAll(".mdx-tile")],cur=()=>T().findIndex(t=>t.classList.contains("on")),nm=t=>t?(t.querySelector("b")||t).textContent.trim():"";
 const pg=document.createElement("div");pg.className="mdx-pager";pg.innerHTML='<button type="button" class="pv"></button><span class="pc"></span><button type="button" class="nx"></button><p class="sh"></p>';v.appendChild(pg);
 const [bp,bc,bn,sh]=pg.children;
 const draw=()=>{const L=T(),i=cur(),pr=L[i-1],nx=L[i+1],en=EN();
  bp.hidden=!pr;bn.hidden=!nx;bp.innerHTML='<i aria-hidden="true"></i><span><small>'+(en?"Previous":"이전")+'</small>'+nm(pr)+'</span>';bn.innerHTML='<span><small>'+(en?"Next":"다음")+'</small>'+nm(nx)+'</span><i aria-hidden="true"></i>';
  bc.textContent=(i+1)+" / "+L.length;sh.textContent=en?"You can also swipe the details sideways to move to the next item.":"상세 화면을 옆으로 넘기셔도 다음 항목으로 이동합니다."};
 const go=(j,dir)=>{const L=T();if(j<0||j>=L.length){v.classList.remove("bump");void v.offsetWidth;v.classList.add("bump");return}
  L[j].click();const P=m.querySelector('.mdx-panel[data-k="'+L[j].dataset.k+'"]');if(P&&dir){P.classList.remove("sw-l","sw-r");void P.offsetWidth;P.classList.add(dir)}
  nav.scrollTo({left:L[j].offsetLeft-nav.offsetLeft-(nav.clientWidth-L[j].offsetWidth)/2,behavior:"smooth"})};
 pg.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const nx=b===bn;go(cur()+(nx?1:-1),nx?"sw-l":"sw-r")});
 v.addEventListener("animationend",e=>{if(e.target.classList)e.target.classList.remove("sw-l","sw-r","bump")});
 new MutationObserver(draw).observe(nav,{subtree:true,attributes:true,attributeFilter:["class"]});
 new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});draw();
 let x0=0,y0=0,t0=0,ok=false;
 v.addEventListener("touchstart",e=>{ok=mq.matches&&e.touches.length===1&&!noSwipe(e.target,v);if(ok){x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()}},{passive:true});
 v.addEventListener("touchend",e=>{if(!ok)return;ok=false;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;
  if(Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*1.8||Date.now()-t0>700)return;go(cur()+(dx<0?1:-1),dx<0?"sw-l":"sw-r")},{passive:true});
 v.addEventListener("touchcancel",()=>{ok=false},{passive:true});
});
}
