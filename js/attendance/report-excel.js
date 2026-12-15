/* [퍼블] 출결: 결과보고 엑셀 미리보기 */
{
/* 결과보고 엑셀 미리보기: 출결 세부 로그 · 룸별 기록 · 의협 평점 보고용 (쉬는 시간과 겹친 부분만 제외, 60분=1점, 하루 최대 6점) */
const G=document.getElementById("xrGrid");if(G){
const EX=[[600,620],[720,780],[900,920]],ex=(a,b)=>EX.reduce((s,[x,y])=>s+Math.max(0,Math.min(b,y)-Math.max(a,x)),0);
const f=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0"),T=t=>{const[h,m]=t.split(":");return +h*60+ +m};
const EN=()=>document.documentElement.classList.contains("en");const hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const P=[["홍*동","102938","가****원","전문의"],["김*연","564738","한*****원","전문의"],["박*윤","778899","새**원","전공의"],["이*린","334455","누****과","간호사"],["정*준","905512","다**원","전문의"],["한*율","448120","바****원","의료기사"]];
/* 가상 연락처 (마스킹) */
const CT=[["010-****-5678","ho****@*****.com"],["010-****-2231","ki****@*****.com"],["010-****-7740","pa****@*****.net"],["010-****-1985","le****@*****.com"],["010-****-6602","ju****@*****.kr"],["010-****-3417","ha****@*****.com"]];
/* 일자별 입장·퇴장: [사람, 일자, 입장, 입장방식, 퇴장, 퇴장방식] (퇴장 없음 = "") */
let DEV="PC";const DV=x=>x.replace("@D",DEV);
const LOG=[[0,"10/17","08:52","셀프출력","17:31","@D 출결"],[1,"10/17","09:12","셀프출력","16:40","@D 출결"],[2,"10/17","08:40","셀프출력","12:30","@D 출결"],[3,"10/17","10:05","셀프출력","",""],[4,"10/17","08:35","셀프출력","17:35","@D 출결"],[5,"10/17","13:10","셀프출력","17:30","@D 출결"],
 [0,"10/18","08:45","명찰 QR · @D","17:32","명찰 QR · @D"],[1,"10/18","09:30","명찰 QR · @D","15:10","명찰 QR · @D"],[2,"10/18","08:50","명찰 QR · @D","17:30","명찰 QR · @D"],[4,"10/18","08:38","명찰 QR · @D","13:00","명찰 QR · @D"]];
/* 룸별 태그: [사람, 일자, [[강의장, 시각], ...]] — 강의장에서 명찰 QR을 찍을 때마다 한 칸씩 늘어남(같은 강의장의 연속한 두 태그 = 입실·퇴실). 세션명은 기록하지 않음 */
const RT=[[0,"10/17",[["R1","09:00"],["R1","10:50"],["R2","11:02"],["R2","11:55"],["R3","13:05"],["R3","14:58"]]],[1,"10/17",[["R1","09:14"],["R1","10:52"],["R4","13:20"],["R4","15:45"]]],[2,"10/17",[["R2","10:25"],["R2","11:55"]]],[3,"10/17",[["R2","10:30"]]],[4,"10/17",[["R3","13:05"],["R3","14:58"],["R1","15:25"],["R1","17:30"]]],[5,"10/17",[["R4","13:20"],["R4","15:45"]]],
 [0,"10/18",[["R1","09:05"],["R1","10:30"],["R2","10:40"],["R2","12:00"]]],[2,"10/18",[["R3","09:00"],["R3","10:30"],["R3","13:00"],["R3","15:00"]]]];
const calc=(a,b)=>{if(!b)return null;const A=T(a),B=T(b),x=ex(A,B),c=Math.max(0,B-A-x);return{stay:B-A,x,c,pt:Math.min(6,Math.floor(c/60))}};
const col=n=>String.fromCharCode(65+n);
function grid(head,rows,cls){const w=head.length;let h='<table><thead><tr><th></th>'+head.map((_,i)=>`<th>${col(i)}</th>`).join("")+'</tr></thead><tbody>';
 h+=`<tr class="hd"><td class="rn">1</td>${head.map(x=>`<td>${x}</td>`).join("")}</tr>`;
 rows.forEach((r,i)=>{h+=`<tr><td class="rn">${i+2}</td>${r.map((v,j)=>`<td class="${(cls&&cls[j])||""}${v&&String(v).startsWith("!")?" ng":""}">${String(v).replace(/^!/,"")}</td>`).join("")}</tr>`});
 return h+'</tbody></table>'}
const V={
 log:()=>{const rows=LOG.map(([i,d,a,,b])=>{const p=P[i],c=calc(a,b);return [d,p[0],p[2],p[1],p[3],CT[i][0],CT[i][1],a,b||"!기록 없음",c?hm(c.stay):"-",DOC(i)?(c?c.pt:"!0"):"해당 없음"]});
  rows.sort((x,y)=>x[0]===y[0]?(x[7]>y[7]?1:-1):(x[0]>y[0]?1:-1));
  return [grid(["일자","이름","소속","면허번호","구분","연락처","메일주소","입장시간","퇴장시간","체류시간","평점"],rows,{10:"pt"}),"사전등록 정보(이름·소속·면허번호·구분·연락처·메일주소)에 일자별 입장·퇴장·체류시간·평점을 붙여 한 줄로 정리합니다. 출결 기기가 PC든 아이패드든 데이터는 같습니다. 평점은 의사(전문의·전공의)만 산출하고, 퇴장 기록이 없으면 0점입니다."]},
 room:()=>{const N=Math.max(...RT.map(r=>r[2].length)),rows=RT.map(([i,d,tg])=>{const p=P[i];return [d,p[0],p[2],p[1],p[3]].concat(tg.map(([r,a])=>r+" "+a),Array(N-tg.length).fill(""))});
  return [grid(["일자","이름","소속","면허번호","구분"].concat(Array.from({length:N},(_,k)=>EN()?"Tag "+(k+1):"태그 "+(k+1))),rows),EN()?"Room records keep one row per participant. Each badge tag in a lecture room adds a column such as 'R1 09:00' (room number and time), and session names are not written. Two consecutive tags in the same room form an in/out pair; a single tag does not count as attendance.":"룸별 기록은 참가자 한 명이 한 행입니다. 강의장에서 명찰 QR을 태그할 때마다 'R1 09:00'처럼 강의장 번호와 시각이 오른쪽에 열로 하나씩 추가되고, 세션명은 적지 않습니다. 같은 강의장의 연속한 두 태그가 입실·퇴실 한 쌍이며, 한 번만 찍힌 기록은 체류로 인정되지 않습니다."]},
 kma1:()=>kma("10/17"),kma2:()=>kma("10/18")};
const hk=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const DOC=i=>/전문의|전공의/.test(P[i][3]);
function kma(d){const rows=LOG.filter(r=>r[1]===d&&DOC(r[0])).map(([i,,a,,b])=>{const p=P[i],c=calc(a,b);return [p[0],p[1],p[2],p[3],a,b||"!-",c?hk(c.stay):"!불인정",c?c.pt:"!0"]});
 return [grid(["이름","면허번호","소속","등록구분","교육 전 서명","교육 후 서명","체류시간","평점"],rows,{7:"pt"}),"의협 평점 보고 양식에 맞춰 일자별 시트로 만듭니다. 교육 전·후 서명 시간에는 입장·퇴장 기록이 들어가고 시간은 hh:mm으로 표기합니다. 평점은 체류시간 중 쉬는 시간과 겹친 부분만 빼고 60분당 1점으로 계산하며, 퇴장 기록이 없으면 불인정입니다."]}
let cur="log";function draw(){const[h,n]=V[cur]();G.innerHTML=h;document.getElementById("xrNote").textContent=n}
document.querySelector("#xrDemo .xrs").addEventListener("click",e=>{const b=e.target.closest("[data-xs]");if(!b)return;cur=b.dataset.xs;b.parentElement.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));draw()});
const GP={all:["log","room"],kma:["kma1","kma2"]};
document.querySelector("#xrDemo .xrgp").addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b)return;b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-selected",x===b));const L=GP[b.dataset.g];cur=L[0];document.querySelectorAll("#xrDemo .xrs button").forEach(x=>{x.hidden=!L.includes(x.dataset.xs);x.classList.toggle("on",x.dataset.xs===cur)});draw()});
draw();new MutationObserver(()=>setTimeout(draw,30)).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});}
}
