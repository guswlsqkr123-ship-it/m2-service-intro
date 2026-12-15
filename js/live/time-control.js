/* [퍼블] 현황판 LIVE 시간 조절: 타임라인 누르기·끌기, 30분 이동, 바로 가기, 빨리 감기 */
{
/* 현황판 LIVE 시간 조절: 슬라이더·구간 버튼·일시정지, 고른 시간에 맞춰 모든 숫자를 다시 계산 */
const $=id=>document.getElementById(id),rg=$("lbRg"),tv=$("lbTv"),pp=$("lbPp");if(rg&&window.__lbSet){
const hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const PH=T=>T<510?"등록 준비":T<540?"등록·입장":T<600?"오전 세션":T<620?"브레이크":T<720?"오전 세션":T<780?"점심":T<900?"오후 세션":T<920?"브레이크":T<1050?"오후 세션":"폐회";
const PK=T=>T<540?"reg":T<600?"ses":T<620?"brk":T<720?"ses":T<780?"lun":T<900?"ses":T<920?"brk":T<1050?"ses":"end";
/* 타임라인 진행 위치(--p)와 구간 색 */
const box=$("lbTime"),mark=T=>{box.style.setProperty("--p",((T-480)/570*100).toFixed(3)+"%");box.dataset.ph=PK(T)};
const ffLabel=on=>{const fb=$("lbFf");fb.querySelector("span").textContent=on?"멈추기":"하루 빨리 감기";fb.classList.toggle("on",on)};
let ff=0,ffWas=false;const ffStop=()=>{if(!ff)return;clearInterval(ff);ff=0;window.__lbPause=ffWas;ffLabel(false);syncPP()};
const syncPP=()=>{const p=!!window.__lbPause&&!ff;pp.classList.toggle("paused",p);pp.setAttribute("aria-label",p?"재생":"일시정지")};
function jump(T){$("lbPh").textContent=PH(T);mark(T);const c=window.__clk;if(c)c.min=T;const ck=$("clock");if(ck)ck.textContent=hm(T);window.__lbSet(T);if(window.__rooms)window.__rooms(T);if(window.__kpr)window.__kpr();rg.value=T;tv.textContent=hm(T);[...$("lbPs").children].forEach(b=>b.classList.toggle("on",+b.dataset.t===T))}
rg.addEventListener("input",()=>{ffStop();const T=+rg.value;tv.textContent=hm(T);jump(T)});
$("lbPs").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b){ffStop();jump(+b.dataset.t)}});
$("lbFf").addEventListener("click",()=>{if(ff){ffStop();return}ffWas=!!window.__lbPause;window.__lbPause=true;let T=510;jump(T);ffLabel(true);ff=setInterval(()=>{T+=5;if(T>1050){ffStop();return}jump(T)},420)});
pp.addEventListener("click",()=>{if(ff)ffStop();window.__lbPause=!window.__lbPause;syncPP()});
/* 타임라인을 눌러서 이동: 누른 위치 → 5분 단위 시각. 아이폰은 range 트랙을 눌러도 움직이지 않아 직접 처리하고, 마우스를 올리면 그 시각을 미리 보여 줌 */
const trk=box.querySelector(".lbt-trk"),segs=[...box.querySelectorAll(".lbt-band>i")],EN=()=>document.documentElement.classList.contains("en");
const PHE={"등록 준비":"Setup","등록·입장":"Check-in","오전 세션":"Morning session","브레이크":"Break","점심":"Lunch","오후 세션":"Afternoon session","폐회":"Closing"};
const gh=document.createElement("div");gh.className="lbt-gh";gh.setAttribute("aria-hidden","true");gh.innerHTML="<b><span></span><small></small></b>";trk.appendChild(gh);
const fr=x=>{const r=trk.getBoundingClientRect();return Math.min(1,Math.max(0,(x-r.left-8)/(r.width-16)))};
const toT=x=>Math.round((480+fr(x)*570)/5)*5;
function ghost(T){const r=trk.getBoundingClientRect(),f=(T-480)/570;gh.style.left=(8+f*(r.width-16))+"px";gh.querySelector("span").textContent=hm(T);gh.querySelector("small").textContent=EN()?PHE[PH(T)]:PH(T);
 const b=gh.firstChild,w=b.offsetWidth/2,px=8+f*(r.width-16);b.style.transform=`translateX(${px<w?-px:px+w>r.width?-(2*w-(r.width-px)):-w}px)`;
 segs.forEach(s=>{const l=parseFloat(s.style.left),wd=parseFloat(s.style.width);s.classList.toggle("hv",f*100>=l&&f*100<l+wd)});box.classList.add("gh-on")}
const ghOff=()=>{box.classList.remove("gh-on");segs.forEach(s=>s.classList.remove("hv"))};
let pd=0,raf=0,lastT=-1;const go=T=>{if(T===lastT)return;lastT=T;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{ffStop();jump(T)})};
trk.addEventListener("pointerdown",e=>{lastT=-1;if(e.pointerType==="mouse")return;pd=1;const T=toT(e.clientX);ghost(T);go(T)});
trk.addEventListener("pointermove",e=>{const T=toT(e.clientX);if(e.pointerType==="mouse"){ghost(T);return}if(pd){ghost(T);go(T)}});
const up=()=>{if(!pd)return;pd=0;setTimeout(ghOff,700)};
trk.addEventListener("pointerup",up);trk.addEventListener("pointercancel",up);trk.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")ghOff()});
/* 마우스 클릭: range가 이미 이동시키지만 구간 띠 위 어디를 눌러도 같은 시각으로 맞춤 */
trk.addEventListener("click",e=>{if(e.pointerType&&e.pointerType!=="mouse")return;go(toT(e.clientX))});
box.querySelectorAll(".lbst").forEach(b=>b.addEventListener("click",()=>{const T=Math.min(1050,Math.max(480,Math.round((+rg.value+ +b.dataset.d)/5)*5));lastT=-1;go(T)}));

setInterval(()=>{if(ff||document.activeElement===rg)return;const c=window.__clk;if(!c)return;rg.value=c.min;tv.textContent=hm(c.min);$("lbPh").textContent=PH(c.min);mark(c.min);syncPP()},1000);
jump(552);
}}
