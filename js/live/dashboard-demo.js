/* [퍼블] 실시간 대시보드 데모(전체 화면) */
{ /* 실시간 대시보드 데모: 현황판만 화면 가득 (가능하면 브라우저 전체 화면), Esc·닫기로 돌아옴 */
const L=document.getElementById("live"),btn=document.getElementById("lbFs"),X=document.getElementById("dshX"),clk=document.getElementById("dshClk"),upd=document.getElementById("lbUpd");
if(L&&btn&&X){
 const H=document.documentElement;let tm=0,fsOn=false;
 const sync=()=>{if(upd&&clk)clk.textContent=upd.textContent};
 /* 화면이 낮으면 전체를 살짝 줄여 스크롤 없이 한 화면에 */
 /* 글자 크기: 열람자가 고른 배율(--fz)은 한 화면 맞춤(--dz) 계산 뒤에 얹음. 고른 값은 브라우저에 기억 */
 const FZ=[.8,.9,1,1.15,1.3,1.5,1.75],F1=FZ.indexOf(1),fm=document.getElementById("dshFm"),fp=document.getElementById("dshFp"),fv=document.getElementById("dshFv");
 let fi=F1;try{const v=FZ.indexOf(+localStorage.getItem("m2dashFz"));if(v>=0)fi=v}catch(e){}
 const fit=()=>{if(!L.classList.contains("dash"))return;const z=FZ[fi];L.style.setProperty("--fz",1);L.style.setProperty("--dz",1);L.classList.remove("grow");
  if(innerWidth>=1000&&innerHeight>=620){const W=L.firstElementChild,h=W.scrollHeight;if(h>innerHeight+1)L.style.setProperty("--dz",Math.max(.6,innerHeight/h).toFixed(3));else L.classList.add("grow");if(z<1)L.classList.add("grow")}
  L.style.setProperty("--fz",z);L.classList.toggle("fzup",z>1)};
 const showFz=()=>{if(fv){fv.textContent=Math.round(FZ[fi]*100)+"%";fv.disabled=fi===F1}if(fm)fm.disabled=fi===0;if(fp)fp.disabled=fi===FZ.length-1};
 const setFz=i=>{const n=Math.max(0,Math.min(FZ.length-1,i));if(n===fi)return;fi=n;try{localStorage.setItem("m2dashFz",String(FZ[fi]))}catch(e){}
  showFz();fit();if(fv){fv.classList.remove("chg");void fv.offsetWidth;fv.classList.add("chg")}};
 if(fm)fm.addEventListener("click",()=>setFz(fi-1));if(fp)fp.addEventListener("click",()=>setFz(fi+1));if(fv)fv.addEventListener("click",()=>setFz(F1));showFz();
 addEventListener("resize",fit);
 function open(){
  const ff=document.getElementById("lbFf");if(ff&&ff.classList.contains("on"))ff.click();
  window.__lbPause=false;const pp=document.getElementById("lbPp");if(pp){pp.classList.remove("paused");pp.setAttribute("aria-label","일시정지")}
  L.classList.add("dash");H.classList.add("lbdash");btn.setAttribute("aria-pressed","true");sync();tm=setInterval(sync,500);showFz();fit();setTimeout(fit,300);
  if(L.requestFullscreen&&!document.fullscreenElement)L.requestFullscreen().then(()=>{fsOn=true}).catch(()=>{});
  X.focus({preventScroll:true});
 }
 function close(){
  L.classList.remove("dash");H.classList.remove("lbdash");L.style.removeProperty("--dz");L.style.removeProperty("--fz");L.classList.remove("grow","fzup");btn.setAttribute("aria-pressed","false");clearInterval(tm);
  if(document.fullscreenElement===L)document.exitFullscreen().catch(()=>{});fsOn=false;
  btn.focus({preventScroll:true});
 }
 btn.addEventListener("click",open);X.addEventListener("click",close);
 document.addEventListener("keydown",e=>{if(!L.classList.contains("dash"))return;if(e.key==="Escape"){close();return}
  if(e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest("input,textarea,select,[contenteditable]")))return;
  if(e.key==="+"||e.key==="="){e.preventDefault();setFz(fi+1)}else if(e.key==="-"||e.key==="_"){e.preventDefault();setFz(fi-1)}else if(e.key==="0"){e.preventDefault();setFz(F1)}});
 document.addEventListener("fullscreenchange",()=>{if(fsOn&&document.fullscreenElement!==L&&L.classList.contains("dash"))close()});
 new MutationObserver(()=>{if(!L.classList.contains("pgon")&&L.classList.contains("dash"))close()}).observe(L,{attributes:true,attributeFilter:["class"]});
}}
