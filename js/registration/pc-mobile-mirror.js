/* [퍼블] 등록 데모: PC 화면을 모바일 화면에 동시 반영 */
{
/* 등록 데모: PC 화면을 모바일 화면에 동시 반영 (PC에서만 표시) */
const MQ=matchMedia("(min-width:1000px)"),M=[];
document.querySelectorAll(".rgd .rgpane>.bw").forEach(bw=>{const src=bw.querySelector(".bwb");if(!src)return;
 const w=document.createElement("div");w.className="rgdual";bw.before(w);w.append(bw);
 const mw=document.createElement("div");mw.className="mwrap";mw.innerHTML='<div class="mcap"><i class="ico ico-mobile"></i> 모바일 화면 <i>PC와 동시 반영</i></div><div class="mph"><div class="msb"><span>9:41</span><span>▂▄▆ 5G ▮</span></div><div class="mub"><i class="ico ico-lock"></i> M2community CONGRESS 2026</div><div class="mscr"></div></div>';w.append(mw);
 const scr=mw.querySelector(".mscr"),m={src,scr,dirty:true,lock:false};M.push(m);
 const mo=new MutationObserver(()=>sched(m));mo.observe(src,{subtree:true,childList:true,attributes:true,characterData:true});
 src.addEventListener("input",()=>sched(m));src.addEventListener("change",()=>sched(m));
 scr.addEventListener("click",e=>{const t=e.target.closest("[data-mi]");if(!t||!scr.contains(t))return;const o=m.all[+t.dataset.mi];if(!o)return;
  if(t.matches("input[type=text],input[type=tel],input[type=email],select"))return;
  e.preventDefault();const oc=typeof o.click==="function"?o:(o.closest&&o.closest("button,a,label,[role=button]"));if(oc)oc.click();if(o.matches("input[type=radio],input[type=checkbox]"))o.dispatchEvent(new Event("change",{bubbles:true}))});
 scr.addEventListener("input",e=>{const t=e.target;if(!t.dataset||t.dataset.mi==null)return;const o=m.all[+t.dataset.mi];if(!o)return;m.lock=true;o.value=t.value;o.dispatchEvent(new Event("input",{bubbles:true}));if(t.tagName==="SELECT"){m.lock=false;o.dispatchEvent(new Event("change",{bubbles:true}))}else setTimeout(()=>{m.lock=false},0)});
 scr.addEventListener("change",e=>{const t=e.target;if(t.tagName==="SELECT"||!t.dataset||t.dataset.mi==null)return;const o=m.all[+t.dataset.mi];if(o&&o.matches("input[type=text],input[type=tel],input[type=email]")){o.dispatchEvent(new Event("change",{bubbles:true}))}});
 scr.addEventListener("submit",e=>e.preventDefault(),true);
 scr.addEventListener("scroll",()=>pin(scr),{passive:true});
});
/* 영수증·신청 완료 창은 휴대폰 화면 안(보이는 영역)에 고정 */
function pin(scr){const o=scr.querySelector(".on-done.on,.rs-rc.on");if(o){o.style.top=scr.scrollTop+"px";o.style.height=scr.clientHeight+"px"}}
function sched(m){if(m.lock)return;m.dirty=true;if(m.raf)return;m.raf=requestAnimationFrame(()=>{m.raf=0;render(m)})}
function render(m){if(!MQ.matches||!m.scr.offsetParent){m.dirty=true;return}m.dirty=false;
 const st=m.scr.scrollTop,c=m.src.cloneNode(true),a=[...m.src.querySelectorAll("*")],b=[...c.querySelectorAll("*")];m.all=a;
 b.forEach((el,i)=>{const o=a[i];el.dataset.mi=i;if(el.id){el.removeAttribute("id")}
  if(el.name&&el.type==="radio")el.name="m"+M.indexOf(m)+"_"+el.name;
  if(o.matches&&o.matches("input,select,textarea")){if(o.type==="checkbox"||o.type==="radio")el.checked=o.checked;else el.value=o.value}});
 c.removeAttribute("id");c.style.removeProperty("overflow");m.scr.replaceChildren(c);
 const ov=c.querySelector(".on-done.on,.rs-rc.on");m.scr.scrollTop=ov?0:Math.min(st,m.scr.scrollHeight);pin(m.scr);
 if(m.src.scrollTop===0&&m.lastTop>0)m.scr.scrollTop=0;m.lastTop=m.src.scrollTop}
const all=()=>M.forEach(m=>{if(m.dirty)render(m)});
document.querySelectorAll(".rgtabs button").forEach(b=>b.addEventListener("click",()=>setTimeout(all,30)));
MQ.addEventListener("change",all);setTimeout(all,300);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)all()}));M.forEach(m=>io.observe(m.scr));
}
