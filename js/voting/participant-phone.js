/* [퍼블] 보팅: 참가자 휴대폰(웹보팅) 화면 — 프로그램·질문 */
{
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const PROG={
 d1:[["08:30","09:00","Registration","등록데스크 · 1F",0],["09:00","09:10","Opening Remarks","Room 1 · 조직위원장 "+mk("김민수"),0],
  ["09:10","10:40","Session 1. 현장 진료의 최신 지견","Room 1 · 좌장 "+mk("이정호"),[["진료 현장에서 바뀐 가이드라인 정리",mk("정서린")],["영상 판독, 놓치기 쉬운 함정",mk("최현우")],["Q&A 및 토의","전체 연자"]]],
  ["10:40","11:00","Coffee Break & Exhibition","전시장 · 1F",0],
  ["11:00","12:30","Session 2. 연결된 진료 체계","Room 1 · 좌장 "+mk("박지영"),[["전원 체계와 정보 공유",mk("한도수")],["지역 협력 네트워크 사례",mk("오세진")]]],
  ["12:30","13:30","Luncheon Symposium","Room 2 · 2F",[["후원사 런천 강의",mk("윤하나")]]],
  ["13:30","15:00","Session 3. 사례로 보는 협진","Room 1 · 좌장 "+mk("강태민"),[["다학제 협진 증례 1",mk("서지혁")],["다학제 협진 증례 2",mk("문가은")]]],
  ["15:00","15:20","Coffee Break & 부스 스탬프 이벤트","전시장 · 1F",0],
  ["15:20","16:50","Session 4. 실전 Q&A 패널 토의","Room 1 · 좌장 "+mk("김민수"),[["패널 토의: 현장에서 묻고 답하다","전체 연자"]]],
  ["16:50","17:00","Closing & 경품추첨","Room 1",0]],
 d2:[["08:30","09:00","Registration","등록데스크 · 1F",0],
  ["09:00","10:30","Session 5. 최신 연구 리뷰","Room 1 · 좌장 "+mk("신우현"),[["올해의 주요 연구 5선",mk("배수아")],["임상 적용 포인트",mk("임재원")]]],
  ["09:00","10:30","Hands-on Workshop","Room 3 · B1 (사전 신청자)",[["소그룹 실습 A",mk("조은비")],["소그룹 실습 B",mk("노승현")]]],
  ["10:30","10:50","Coffee Break & E-Poster","E-Poster Zone · 2F",0],
  ["10:50","12:20","Session 6. 전공의·간호사 세션","Room 2 · 좌장 "+mk("유다인"),[["실무자가 알아야 할 체크리스트",mk("황보람")],["케이스 퀴즈 (보팅)","청중 참여"]]],
  ["12:20","12:30","Closing & 시상","Room 1",0]]};
const FL={
 B1:{d:"B1 · 워크숍 · 연자대기실",r:[["Room 3",10,12,120,70,"#cfe2f7","Hands-on Workshop 실습실 · 40석"],["Room 4",140,12,90,70,"#cfe2f7","소그룹 강의실 · 30석"],["연자대기실",10,96,80,52,"#ffe6c7","연자·좌장 대기 · 발표자료 확인 PC"],["사무국",100,96,70,52,"#e6e1f7","운영본부 · 분실물 접수"],["물품보관",180,96,50,52,"#eee","짐 보관 · 09:00~18:00"],["EV",205,160,25,26,"#ddd","엘리베이터"]]},
 "1F":{d:"1F · 등록 · 전시장 · Room 1",r:[["Room 1",10,12,140,78,"#cfe2f7","메인 강의장 그랜드홀 · 400석 · Q&A·보팅 운영"],["등록데스크",160,12,70,38,"#ffd2cc","사전등록 셀프출력 · 현장등록"],["셀프출력",160,54,70,36,"#ffd2cc","셀프출력 키오스크 4대 · QR 태그 후 명찰 출력"],["전시장 A~D",10,100,110,48,"#d8f0dc","후원 부스 A~D · 부스 스탬프 QR"],["전시장 E~H",126,100,104,48,"#d8f0dc","후원 부스 E~H · 부스 스탬프 QR"],["라운지",10,156,110,30,"#fff3c4","커피 브레이크 · 휴식 공간"],["EV",205,160,25,26,"#ddd","엘리베이터"]]},
 "2F":{d:"2F · Room 2 · E-Poster",r:[["Room 2",10,12,130,78,"#cfe2f7","런천 심포지엄 · 세션 6 · 200석"],["E-Poster Zone",150,12,80,78,"#e6e1f7","E-Poster DID 8대 · 터치로 이름·번호 검색"],["VIP 라운지",10,100,100,48,"#ffe6c7","연자·좌장·임원 전용 라운지"],["수유실",120,100,50,48,"#eee","수유실 · 의무실"],["포토존",180,100,50,48,"#fff3c4","포토월"],["EV",205,160,25,26,"#ddd","엘리베이터"]]}};
const SV={q:[["선생님의 자격구분을 선택해 주세요","list",["전문의","전공의","전임의","일반의","간호사","기타"]],["M2community CONGRESS 2026에 대한 총평은?","sc"],["개별 강의 만족도: 진료 현장에서 바뀐 가이드라인 정리 ("+mk("정서린")+")","sc"],["개별 강의 만족도: 영상 판독, 놓치기 쉬운 함정 ("+mk("최현우")+")","sc"],["패널 토의 만족도","sc"],["Q&A·보팅 참여 만족도","sc"],["가장 좋았던 점은? (주관식)","tx"],["다음 행사에서 듣고 싶은 주제를 적어 주세요. (주관식)","tx"]]};
const SC=["매우만족","만족","보통","불만족","매우 불만족"];
function prog(x,day){x.innerHTML=`<h5>Program</h5><div class="dt"><button type="button" data-d="d1" class="${day==="d1"?"on":""}">Day 1 · 10.17</button><button type="button" data-d="d2" class="${day==="d2"?"on":""}">Day 2 · 10.18</button></div><ul class="pg">${PROG[day].map(s=>`<li class="${s[4]?"":"brk"}"><button type="button" class="row"><time>${s[0]}<br>~${s[1]}</time><span><b>${s[2]}</b><small>${s[3]}</small></span><i>${s[4]?"›":""}</i></button>${s[4]?`<ul>${s[4].map(l=>`<li>${l[0]}<span>${l[1]}</span></li>`).join("")}</ul>`:""}</li>`).join("")}</ul>`}
function venue(x,f){const F=FL[f];x.innerHTML=`<h5>About Venue</h5><div class="fl2">${Object.keys(FL).map(k=>`<button type="button" data-f="${k}" class="${k===f?"on":""}">${k}</button>`).join("")}</div>
 <div class="map"><svg viewBox="0 0 240 196" role="img" aria-label="${F.d} 도면"><rect x="2" y="2" width="236" height="192" rx="6" fill="#fff" stroke="#9fb0c6" stroke-dasharray="4 3"/>${F.r.map((r,i)=>`<g data-r="${i}"><rect x="${r[1]}" y="${r[2]}" width="${r[3]}" height="${r[4]}" rx="4" fill="${r[5]}" stroke="#8fa3bf"/><text x="${r[1]+r[3]/2}" y="${r[2]+r[4]/2+4}" text-anchor="middle" font-size="${r[3]<40?8:10.5}" font-weight="700" fill="#24324a">${r[0]}</text></g>`).join("")}</svg></div>
 <div class="rinfo" data-i><b>${F.d}</b>도면에서 공간을 누르면 안내가 나옵니다.</div>`;
 x._f=f}
function survey(x){x.innerHTML=`<div class="sv"><div class="sh">설문조사</div>${SV.q.map((q,i)=>`<div class="q"><p><em>*</em>${i+1}. ${q[0]}</p>${q[1]==="list"?q[2].map(o=>`<label><input type="radio" name="sv${i}" value="${o}">${o}</label>`).join(""):q[1]==="sc"?`<div class="sc">${SC.map(o=>`<label><input type="radio" name="sv${i}" value="${o}">${o}</label>`).join("")}</div>`:`<textarea name="sv${i}" placeholder="입력해 주세요"></textarea>`}</div>`).join("")}<div class="err" data-e></div><div class="sbar"><button type="button" data-sub>설문제출</button><button type="button" data-cl>닫기</button></div></div>`}
document.querySelectorAll("#voting .uph").forEach(ph=>{
 const tb=ph.querySelector(".tb"),us=ph.querySelector(".us");
 const native=tb.querySelector(".on").textContent.trim();
 tb.innerHTML=[...tb.children].map(s=>`<button type="button" class="${s.classList.contains("on")?"on":""}" data-t="${s.textContent.replace(/\s+/g,"")}">${s.innerHTML}</button>`).join("");
 const xv=document.createElement("div");xv.className="xv";us.appendChild(xv);tb.classList.add("hint");
 const set=t=>[...tb.children].forEach(b=>b.classList.toggle("on",b.dataset.t===t));
 tb.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;document.querySelectorAll("#voting .uph .tb").forEach(t=>t.classList.remove("hint"));const t=b.dataset.t;
  if(t===native){set(t);ph.classList.remove("alt");return}
  if(t==="Voting"||t==="Question"){const tab=document.querySelector(`.vqtabs [data-p="${t==="Voting"?"vqV":"vqQ"}"]`);tab.click();document.querySelectorAll("#voting .uph").forEach(o=>{if(o._home)o._home()});return}
  set(t);ph.classList.add("alt");xv.scrollTop=0;
  if(t==="Program")prog(xv,"d1");else if(t==="AboutVenue")venue(xv,"1F");else survey(xv)});
 ph._home=()=>{set(native);ph.classList.remove("alt")};
 xv.addEventListener("click",e=>{const d=e.target.closest("[data-d]"),r=e.target.closest(".pg .row"),f=e.target.closest("[data-f]"),g=e.target.closest("[data-r]");
  if(d)prog(xv,d.dataset.d);
  if(r&&r.nextElementSibling)r.parentElement.classList.toggle("op");
  if(f)venue(xv,f.dataset.f);
  if(g){const R=FL[xv._f].r[+g.dataset.r];xv.querySelectorAll("[data-r]").forEach(z=>z.classList.toggle("on",z===g));xv.querySelector("[data-i]").innerHTML=`<b>${xv._f} · ${R[0]}</b>${R[6]}`}
  if(e.target.closest("[data-cl]"))ph._home();
  if(e.target.closest("[data-sub]")){const miss=SV.q.findIndex((q,i)=>q[1]==="tx"?!xv.querySelector(`[name=sv${i}]`).value.trim():!xv.querySelector(`[name=sv${i}]:checked`));
   if(miss>=0){xv.querySelector("[data-e]").textContent=`${miss+1}번 문항에 답해 주세요.`;const q=xv.querySelectorAll(".q")[miss];xv.scrollTop=q.offsetTop-10;return}
   xv.innerHTML='<div class="thx"><div>✓</div><b>설문이 제출되었습니다.</b><p>소중한 의견 감사합니다.<br>다음 행사 준비에 반영하겠습니다.</p><button type="button" data-again>다시 해보기</button></div>'}
  if(e.target.closest("[data-again]"))survey(xv)});
});
}
