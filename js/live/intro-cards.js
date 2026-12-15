/* [퍼블] 현황판 소개 카드: 지금 값·현황판 위치로 이동 */
{
/* 실시간 현황판 소개: 기본 접힘(키워드 칩), 펼치기·칩을 누르면 항목 설명 */
const g=document.getElementById("lvInfo");
if(g){const b=g.querySelector(".lvib"),lb=b.querySelector("span"),items=g.querySelectorAll(".lvil>li");
 const set=o=>{g.classList.toggle("open",o);b.setAttribute("aria-expanded",o);lb.textContent=o?"접기":"펼치기"};
 b.addEventListener("click",()=>set(!g.classList.contains("open")));
 g.querySelector(".lvih").addEventListener("click",e=>{if(!e.target.closest("button"))set(!g.classList.contains("open"))});
 g.querySelectorAll(".lvis button").forEach((c,i)=>c.addEventListener("click",()=>{set(true);const li=items[i];if(!li)return;
  items.forEach(x=>x.classList.remove("hit"));void li.offsetWidth;li.classList.add("hit");setTimeout(()=>li.classList.remove("hit"),1600)}));

 /* 카드 = 현황판 바로 가기: 지금 값 칩(1초마다), 마우스를 올리면 해당 위치 점선 미리보기, 누르면 그 위치로 이동해 금색 강조 */
 const EN=()=>document.documentElement.classList.contains("en"),tt=(ko,en)=>EN()?en:ko;
 const val=id=>{const e=document.getElementById(id);return e?(e.dataset.v||e.textContent).trim():"0"};
 const peak=()=>{let h=0,m=0;document.querySelectorAll("#lbHrs .hb").forEach(b=>{const x=b.querySelector(".hv"),n=parseInt((x.dataset.v||x.textContent).replace(/\D/g,""))||0;if(n>m){m=n;h=+b.dataset.h}});return m?tt(`최다 ${h}시대 · ${m.toLocaleString()}명`,`Peak ${h}:00 · ${m.toLocaleString()}`):tt("입장 전","Before check-in")};
 const LV=[()=>tt(`장내 ${val("lbIn")}명`,`${val("lbIn")} in venue`),()=>tt(`사전 ${val("lbPre")} · 현장 ${val("lbOn")}`,`Pre ${val("lbPre")} · On-site ${val("lbOn")}`),()=>tt(`출석률 ${val("lbRate")}%`,`${val("lbRate")}% attended`),peak,()=>tt(`입실 ${val("lbrIn")} · 퇴실 ${val("lbrOut")}`,`In ${val("lbrIn")} · Out ${val("lbrOut")}`)];
 const chips=()=>{if(!g.classList.contains("open")||!g.offsetParent)return;items.forEach((li,i)=>{const c=li.querySelector(".lvv"),v=LV[i]&&LV[i]();if(c&&v&&c.textContent!==v)c.textContent=v})};
 setInterval(chips,1000);
 const tgs=li=>li.dataset.go.split("|").map(s=>document.querySelector(s)).filter(Boolean).map(e=>e.id==="lbHrs"?e.closest(".pn")||e:e);
 const go=li=>{const ts=tgs(li);if(!ts.length)return;ts.forEach(t=>t.classList.remove("lvpv"));ts[0].scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});
  ts.forEach(t=>{t.classList.remove("lvhl");void t.offsetWidth;t.classList.add("lvhl");setTimeout(()=>t.classList.remove("lvhl"),2100)})};
 items.forEach(li=>{li.addEventListener("click",()=>go(li));li.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go(li)}});
  li.addEventListener("mouseenter",()=>tgs(li).forEach(t=>t.classList.add("lvpv")));li.addEventListener("mouseleave",()=>tgs(li).forEach(t=>t.classList.remove("lvpv")))});
 b.addEventListener("click",()=>setTimeout(chips,50));
}}
