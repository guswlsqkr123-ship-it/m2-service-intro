/* [퍼블] 현황판: 평점 기준 타임라인(데모 시계 기준) */
{
/* 평점 기준: 데모 시계에 맞춰 현재 위치와 예상 평점 표시 (점심 12:00–13:00, 브레이크 10:00–10:20·15:00–15:20 제외, 60분당 1점, 최대 6점) */
const EXW=[[600,620,'브레이크'],[720,780,'점심'],[900,920,'브레이크']];const exo=(a,b)=>EXW.reduce((s,[x,y])=>s+Math.max(0,Math.min(b,y)-Math.max(a,x)),0);
const C=document.getElementById("clock"),N=document.getElementById("crdNow"),T=document.getElementById("crdN");
if(C&&N){const S=8*60+30,E=17*60+30;
function upd(){const m=C.textContent.match(/(\d+):(\d+)/);if(!m)return;let t=+m[1]*60+ +m[2];t=Math.max(S,Math.min(E,t));N.style.left=((t-S)/(E-S)*100)+"%";
 const ov=exo(t,E);const mins=E-t-ov;const pt=Math.min(6,Math.floor(mins/60));const w=EXW.find(([x,y])=>t>=x&&t<y);
 T.innerHTML=!w?`지금 입장 시 17:30 퇴장 기준 <b>${pt}점</b> 인정 <small>(인정 ${Math.floor(mins/60)}시간 ${mins%60}분)</small>`:`지금은 <b>${w[2]} 제외시간</b>이라 인정시간에 포함되지 않습니다`}
upd();setInterval(upd,1000);}
}
