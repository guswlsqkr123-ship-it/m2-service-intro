/* [퍼블] 대시보드 데모: 룸별 출결 롤링·룸별 Q&A */
{ /* 실시간 대시보드 데모 전용: ① 룸별 출결 카드를 2개씩 롤링(3번째 장 = Room 5 + 전체 룸 재실 요약) ② 룸별 Q&A 현황
   Room 1 Q&A 숫자·노출 질문은 아래 "좌장 아이패드 질문" 카드와 같은 데이터(window.__qa1). Room 2–5는 가상 데이터. */
const L=document.getElementById("live"),G=document.getElementById("lbrG"),QG=document.getElementById("lbqG");
if(L&&G&&QG){
 const $=id=>document.getElementById(id);
 const EN=()=>document.documentElement.classList.contains("en"),t=(k,e)=>EN()?e:k;
 const cards=[...G.querySelectorAll(".rmc")];
 const info=cards.map(c=>({room:c.querySelector(".rh b").textContent,hall:c.querySelector(".rh span").textContent,cap:+((c.querySelector(".rn small").textContent.match(/\/\s*(\d+)/)||[0,1])[1])}));
 /* ① 롤링 */
 const sum=document.createElement("div");sum.className="rmc rsum off";sum.innerHTML=`<h5>${t("전체 룸 재실","Occupancy, all rooms")}</h5><ol>${info.map(r=>`<li><b>${r.room}</b><s><i></i></s><em>0 / ${r.cap}</em></li>`).join("")}</ol>`;G.appendChild(sum);
 const PAGES=[[0,1],[2,3],[4,"sum"]],RT=7000;let pg=0;
 /* 롤링 표시: 장마다 버튼(지금 장은 채움 + 다음 장까지 남은 시간 막대), 누르면 그 장으로 이동 */
 const P=$("lbrP");P.style.setProperty("--rt",RT/1000+"s");
 P.innerHTML=PAGES.map(g=>{const a=g[0]+1,b=g[1]==="sum"?0:g[1]+1;return `<button type="button" aria-pressed="false"><span>${b?`Room ${a}–${b}`:`Room ${a} · ${t("전체","All")}`}</span><i></i></button>`}).join("");
 function drawSum(){const li=sum.querySelectorAll("li");cards.forEach((c,i)=>{const n=+c.querySelector(".ri").textContent||0;li[i].querySelector("i").style.width=Math.min(100,n/info[i].cap*100)+"%";li[i].querySelector("em").textContent=n+" / "+info[i].cap})}
 function show(n){pg=n;const on=PAGES[n];cards.forEach((c,i)=>{const v=on.includes(i);c.classList.toggle("off",!v);c.classList.remove("rin");if(v){void c.offsetWidth;c.classList.add("rin")}});const sv=on.includes("sum");sum.classList.toggle("off",!sv);if(sv){drawSum();sum.classList.remove("rin");void sum.offsetWidth;sum.classList.add("rin")}
  [...P.children].forEach((d,i)=>{const v=i===n;d.classList.remove("on");d.setAttribute("aria-pressed",v);if(v){void d.offsetWidth;d.classList.add("on")}})}
 function clear(){cards.forEach(c=>c.classList.remove("off","rin"));sum.classList.add("off")}
 /* ② 룸별 Q&A — 세션 시간은 현황판 시간 구분(PH)과 같음: 09:00–10:00, 10:20–12:00, 13:00–15:00, 15:20–17:15 */
 const POOL=[[],["항응고제 재개 시점은 어떻게 판단하시나요?","고령 환자의 혈압 목표치가 궁금합니다.","재발 위험이 높은 환자의 추적 간격은요?"],["대조군 선정 기준을 조금 더 설명해 주실 수 있나요?","후속 연구 계획이 있으신가요?","표본 수 산정 근거가 궁금합니다."],["초보자가 가장 놓치기 쉬운 뷰는 무엇인가요?","프로브 각도 조절 요령을 다시 보여 주실 수 있나요?","측정값 저장은 어떤 순서로 하시나요?"],["소아 용량 조절 기준이 궁금합니다.","보호자 설명은 어떻게 하시나요?","재진 간격은 어떻게 정하시나요?"]];
 const RATE=[0,.12,.08,.18,.07];
 const Q=info.map(()=>({n:0,d:0,i:0}));
 const act=T=>(T>=540&&T<600)||(T>=620&&T<720)||(T>=780&&T<900)||(T>=920&&T<1050);
 const elapsed=T=>[[540,600],[620,720],[780,900],[920,1050]].reduce((a,[s,e])=>a+Math.max(0,Math.min(T,e)-s),0);
 const nowT=()=>{const LV=window.__lb;return LV&&LV.T?LV.T:552};
 function seed(T){const m=elapsed(T);Q.forEach((q,i)=>{if(!i)return;q.n=Math.round(m*RATE[i]);q.d=Math.max(0,Math.floor(q.n*.5));q.i=q.d})}
 function rest(T){if(T<540)return[t("세션 전","Not started"),t("09:00 오전 세션 시작","Morning session at 09:00")];if(T>=1050)return[t("종료","Closed"),t("모든 세션이 끝났습니다","All sessions have ended")];if(T>=720&&T<780)return[t("점심","Lunch"),t("13:00 오후 세션 재개","Resumes at 13:00")];if(T>=600&&T<620)return[t("휴식","Break"),t("10:20 세션 재개","Resumes at 10:20")];return[t("휴식","Break"),t("15:20 세션 재개","Resumes at 15:20")]}
 QG.innerHTML=info.map((r,i)=>`<div class="qrw" data-r="${i}"><div class="qrm"><b>${r.room}</b><span>${r.hall}</span></div><div class="qrc"><span>${t("접수","Received")}</span><b class="qn">0</b></div><div class="qrc d"><span>${t("답변","Answered")}</span><b class="qd">0</b></div><div class="qrq"><em></em><p></p></div></div>`).join("");
 const rows=[...QG.children];
 function draw(flash){const T=nowT(),on=act(T),a1=window.__qa1;let N=0,Dn=0;
  rows.forEach((w,i)=>{let n,d,txt;if(i===0&&a1){n=a1.n;d=a1.d;txt=a1.p}else{const q=Q[i];n=q.n;d=q.d;txt=n>d?POOL[i][q.i%POOL[i].length]:""}
   N+=n;Dn+=d;w.querySelector(".qn").textContent=n;w.querySelector(".qd").textContent=d;
   const em=w.querySelector("em"),pp=w.querySelector("p");w.classList.toggle("rest",!on);
   if(!on){const r=rest(T);em.className="rest";em.textContent=r[0];pp.textContent=r[1]}
   else if(txt){em.className="on";em.textContent=t("화면 노출","On screen");pp.textContent=txt}
   else{em.className="wait";em.textContent=t("질문 대기","Waiting");pp.textContent=t("청중 질문을 기다리는 중입니다","Waiting for audience questions")}
   if(flash===i){w.classList.add("fl");setTimeout(()=>w.classList.remove("fl"),700)}});
  $("lbqN").textContent=N;$("lbqD").textContent=Dn}
 function tick(){if(window.__lbPause||!act(nowT()))return draw();let f=-1;Q.forEach((q,i)=>{if(!i)return;if(Math.random()<RATE[i]*1.6){q.n++;f=i}if(q.n>q.d&&Math.random()<.1){q.d++;q.i++;f=i}});draw(f)}
 seed(nowT());draw();
 const R0=window.__rooms;window.__rooms=function(T){if(R0)R0(T);seed(T);draw();if(L.classList.contains("dash"))drawSum()};
 let rt=0,qt=0,live=false;
 const roll=()=>{clearInterval(rt);rt=setInterval(()=>show((pg+1)%PAGES.length),RT)};
 P.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!live)return;show([...P.children].indexOf(b));roll()});
 new MutationObserver(()=>{const on=L.classList.contains("dash");if(on&&!live){live=true;show(0);roll();qt=setInterval(tick,2400);seed(nowT());draw()}else if(!on&&live){live=false;clearInterval(rt);clearInterval(qt);rt=qt=0;clear()}}).observe(L,{attributes:true,attributeFilter:["class"]});
 setInterval(()=>{if(live&&!sum.classList.contains("off"))drawSum()},2000);
}}
