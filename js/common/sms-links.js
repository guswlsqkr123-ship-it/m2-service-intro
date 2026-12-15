/* [퍼블] 입장 문자 링크: 앱 화면·강의록 PDF 보기 */
{
/* 입장 문자 링크: 앱 다운로드 → 공식 앱 화면, 강의록 다운로드 → 강의록 PDF 보기. 강의 내용·수치는 모두 가상 */
const EN=()=>document.documentElement.classList.contains("en"),t=(k,e)=>EN()?e:k,Q=x=>document.querySelector(x);
const DAYS=[["10/17 (토)","Oct 17 (Sat)",["Session 1. Basic Imaging Update","Session 2. Valve Disease Today","Session 3. Heart Failure Focus","Session 4. Case Conference"]],["10/18 (일)","Oct 18 (Sun)",["Session 5. Hands-on Basics","Session 6. Imaging in Practice","Session 7. Young Investigator","Closing Session"]]];
const RM={"Session 1":"Room 1","Session 2":"Room 1","Session 3":"Room 1","Session 4":"Room 1","Session 5":"Room 2","Session 6":"Room 2","Session 7":"Room 2","Closing ":"Room 2"};
const LEC={"Session 1. Basic Imaging Update":[["09:00–09:20","Image Acquisition: Back to Basics","강*민"],["09:20–09:40","Common Pitfalls in Daily Reading","서*아"],["09:40–10:00","Discussion",""]],
"Session 2. Valve Disease Today":[["10:20–10:45","Timing of Intervention in Valve Disease","최*우"],["10:45–11:10","Imaging Before and After the Procedure","강*민"],["11:10–11:35","Case-based Review","오*진"],["11:35–12:00","Discussion",""]],
"Session 3. Heart Failure Focus":[["13:00–13:30","Updated Treatment Strategy","박*영"],["13:30–14:00","Monitoring at Home","서*아"],["14:00–14:30","Team Approach in Practice","한*수"],["14:30–15:00","Discussion",""]],
"Session 4. Case Conference":[["15:20–15:50","Interesting Case 1","정*린"],["15:50–16:20","Interesting Case 2","이*호"],["16:20–17:30","Panel Discussion",""]],
"Session 5. Hands-on Basics":[["09:00–09:30","Probe Handling Step by Step","한*수"],["09:30–10:00","Live Demonstration","오*진"]],
"Session 6. Imaging in Practice":[["10:20–10:50","Reporting Made Simple","강*민"],["10:50–11:20","Quality Check in the Lab","정*린"],["11:20–12:00","Discussion",""]],
"Session 7. Young Investigator":[["13:00–13:30","Best Abstract Presentation 1","서*아"],["13:30–14:00","Best Abstract Presentation 2","최*우"],["14:00–15:00","Award & Discussion",""]],
"Closing Session":[["15:20–16:00","Key Messages of the Congress","이*호"],["16:00–17:30","Closing Remarks","박*영"]]};
const V=document.createElement("div");V.className="lnv";V.id="lnV";V.setAttribute("role","dialog");V.setAttribute("aria-modal","true");
V.innerHTML=`<div class="lnw"><div class="lnh"><b id="lnTi"></b><span>M2community CONGRESS 2026</span><button type="button" class="lnx" aria-label="닫기">✕</button></div><div class="lnb" id="lnB"></div></div>`;document.body.appendChild(V);
const B=V.querySelector("#lnB");let who="홍*동",day=0,openS="Session 2. Valve Disease Today",doc=null,zoom=1,mode="list",borrowed=null;
function list(){mode="list";V.querySelector("#lnTi").textContent=t("강의록","Lecture notes");
 B.innerHTML=`<div class="lnl"><div class="lnn"><b>${who}</b> ${t("님, 입장이 확인되어 강의록을 열람하실 수 있습니다. 강의록은 연자가 공개를 허락한 강의만 게시되며, 행사 기간 동안 열람하실 수 있습니다.","— your check-in is confirmed. Only lectures the speakers agreed to share are posted, viewable during the congress.")}</div>
 <div class="lnd">${DAYS.map((d,i)=>`<button type="button" data-day="${i}" aria-pressed="${i===day}">${t(d[0],d[1])}</button>`).join("")}</div>
 ${DAYS[day][2].map(se=>{const L=LEC[se],n=L.filter(x=>x[2]).length;return `<div class="lns${se===openS?" open":""}"><button type="button" data-ses="${se}">${se}<small>${RM[se.slice(0,9)]||"Room 1"} · ${t("강의록","PDF")} ${n}</small><i>▾</i></button><ul>${L.map((x,j)=>`<li><span class="tm">${x[0]}</span><span class="tt"><b>${x[1]}</b>${x[2]?`<small>${t("연자","Speaker")} ${x[2]}</small>`:""}</span>${x[2]?`<button type="button" class="pv" data-pdf="${se}|${j}"><i class="ico ico-doc" aria-hidden="true"></i> ${t("PDF 보기","View PDF")}</button>`:`<span class="na">${t("강의록 없음","No PDF")}</span>`}</li>`).join("")}</ul></div>`}).join("")}</div>`}
function seed(str){let h=7;for(const c of str)h=(h*31+c.charCodeAt(0))%9973;return h}
function pages(se,j){const L=LEC[se][j],[tm,ti,sp]=L,code=`S${se.match(/\d/)?se.match(/\d/)[0]:"C"}-${String(j+1).padStart(2,"0")}`,h=seed(ti);
 const v=[0,1,2,3].map(i=>30+((h*(i+3))%55));const ft=n=>`<div class="ft"><span>M2community CONGRESS 2026 · ${code}</span><span>${n} / 6</span></div><div class="wm">M2community CONGRESS 2026 · ${who}</div>`;
 const bars=`<svg viewBox="0 0 220 130" aria-hidden="true"><line x1="24" y1="108" x2="214" y2="108" stroke="#cfd9e7"/>${v.map((x,i)=>`<rect x="${36+i*46}" y="${108-x}" width="28" height="${x}" rx="2" fill="${i===2?"#123f7a":"#9fb6d6"}"/><text x="${50+i*46}" y="${103-x}" font-size="9" text-anchor="middle" fill="#3b4658">${x}</text><text x="${50+i*46}" y="122" font-size="9" text-anchor="middle" fill="#7a8597">${["2023","2024","2025","2026"][i]}</text>`).join("")}<text x="24" y="12" font-size="9" fill="#7a8597">${t("체크리스트 활용 기관 수 (가상 조사)","Centers using the checklist (survey)")}</text></svg>`;
 return [`<div class="lpg ttl"><div class="in"><h5>${se}</h5><h4>${ti}</h4><p>${sp} · M2community CONGRESS 2026 · ${t("2026년 10월","October 2026")} ${tm}</p></div>${ft(1)}</div>`,
 `<div class="lpg"><i class="bar"></i><div class="in"><h4>Contents</h4><div class="num">${[["배경","Background"],["핵심 포인트","Key points"],["증례로 보는 흐름","Case walk-through"],["Take-home Messages","Take-home messages"]].map((x,i)=>`<div><b>${i+1}</b>${t(...x)}</div>`).join("")}</div></div>${ft(2)}</div>`,
 `<div class="lpg"><i class="bar"></i><div class="in"><h4>${t("배경","Background")}</h4><ul><li>${t("현장에서 자주 받는 질문을 출발점으로 강의를 구성했습니다.","Built around questions we hear most in daily practice.")}</li><li>${t("판단 기준이 기관마다 달라 같은 상황에서도 선택이 갈립니다.","Criteria differ between centers, so decisions vary.")}</li><li>${t("오늘은 흐름을 단계별로 나누어 확인할 항목을 정리합니다.","Today we split the flow into steps and list what to check.")}</li></ul></div>${ft(3)}</div>`,
 `<div class="lpg"><i class="bar"></i><div class="in"><h4>${t("핵심 포인트","Key points")}</h4><div class="cols"><ul><li>${t("첫 평가에서 기준 자료를 남겨 둡니다.","Record a baseline at the first visit.")}</li><li>${t("추적 간격은 기관 프로토콜을 따릅니다.","Follow-up intervals follow the local protocol.")}</li><li>${t("결정 전에 팀 회의로 의견을 모읍니다.","Gather the team before deciding.")}</li></ul>${bars}</div></div>${ft(4)}</div>`,
 `<div class="lpg"><i class="bar"></i><div class="in"><h4>${t("증례로 보는 흐름","Case walk-through")}</h4><h5>${t("가상 증례 · 58세 · 정기 검진에서 이상 소견","Hypothetical case · 58 y · finding at a routine check-up")}</h5><div class="flw">${[["내원","Visit"],["검사","Work-up"],["다학제 논의","Team review"],["치료 결정","Decision"],["추적","Follow-up"]].map(x=>`<div>${t(...x)}</div>`).join("")}</div><ul><li>${t("각 단계에서 놓치기 쉬운 항목을 체크리스트로 정리했습니다.","A checklist covers easy-to-miss items at each step.")}</li></ul></div>${ft(5)}</div>`,
 `<div class="lpg"><i class="bar"></i><div class="in"><h4>Take-home Messages</h4><div class="num">${[["기준 자료를 먼저 남긴다","Record the baseline first"],["흐름을 단계로 나눠 본다","Break the flow into steps"],["결정은 팀과 함께 한다","Decide as a team"]].map((x,i)=>`<div><b>${i+1}</b>${t(...x)}</div>`).join("")}</div></div>${ft(6)}</div>`]}
function pdf(se,j){mode="pdf";doc=[se,j];const L=LEC[se][j],code=`S${se.match(/\d/)?se.match(/\d/)[0]:"C"}-${String(j+1).padStart(2,"0")}`;V.querySelector("#lnTi").textContent=t("강의록 PDF","Lecture PDF");
 B.innerHTML=`<div class="lnp"><div class="lnt"><button type="button" data-back>‹ ${t("목록","List")}</button><span class="fn">${code}_${L[1]}.pdf</span><span class="pg" id="lnPg">1 / 6</span><button type="button" data-z="-1" aria-label="축소">−</button><span class="zm" id="lnZm">${Math.round(zoom*100)}%</span><button type="button" data-z="1" aria-label="확대">+</button></div><div class="lnc" id="lnC" style="--z:${zoom}">${pages(se,j).join("")}</div></div>`;
 const C=B.querySelector("#lnC");C.addEventListener("scroll",()=>{const ps=[...C.querySelectorAll(".lpg")];const top=C.scrollTop+C.clientHeight/3;let n=1;ps.forEach((p,i)=>{if(p.offsetTop<=top)n=i+1});const g=B.querySelector("#lnPg");if(g)g.textContent=`${n} / 6`})}
function unb(){if(borrowed){const[el,ph]=borrowed;ph.parentNode&&ph.parentNode.replaceChild(el,ph);borrowed=null}}
function openApp(){mode="app";V.classList.add("app");V.querySelector("#lnTi").textContent=t("공식 앱","Official app");const el=Q(".apd>.apph")||Q(".apph");B.innerHTML=`<div class="lnapp" id="lnApp"></div>`;
 if(el){const ph=document.createComment("ln");el.parentNode.insertBefore(ph,el);B.querySelector("#lnApp").appendChild(el);borrowed=[el,ph];
  const lg=Q('#aps .v[data-v="login"]');if(lg&&lg.classList.contains("on")){const b=Q("#apLogin");b&&setTimeout(()=>b.click(),300)}}}
function open(k,nm){who=nm||"홍*동";V.classList.remove("app");unb();zoom=1;V.classList.add("on");if(k==="app")openApp();else list();setTimeout(()=>{const x=V.querySelector(".lnx");x&&x.focus()},40)}
function close(){V.classList.remove("on","app");unb();B.innerHTML=""}
window.__lnOpen=open;
V.addEventListener("click",e=>{const x=e.target;if(x===V||x.closest(".lnx")){close();return}if(mode==="app")return;
 const d=x.closest("[data-day]");if(d){day=+d.dataset.day;openS=DAYS[day][2][0];list();return}
 const s=x.closest("[data-ses]");if(s){openS=openS===s.dataset.ses?"":s.dataset.ses;list();return}
 const p=x.closest("[data-pdf]");if(p){const[a,b]=p.dataset.pdf.split("|");pdf(a,+b);return}
 if(x.closest("[data-back]")){list();return}
 const z=x.closest("[data-z]");if(z){zoom=Math.max(.6,Math.min(1.6,zoom+(+z.dataset.z)*.2));const C=B.querySelector("#lnC");C.style.setProperty("--z",zoom);B.querySelector("#lnZm").textContent=Math.round(zoom*100)+"%"}});
document.addEventListener("keydown",e=>{if(V.classList.contains("on")&&e.key==="Escape"){e.stopImmediatePropagation();close()}},true);
document.addEventListener("click",e=>{const l=e.target.closest("[data-ln]");if(l)open(l.dataset.ln,l.dataset.nm||null)},true);
new MutationObserver(()=>{if(!V.classList.contains("on"))return;if(mode==="list")list();else if(mode==="pdf")pdf(...doc)}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
}
