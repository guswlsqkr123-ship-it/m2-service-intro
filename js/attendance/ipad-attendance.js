/* [퍼블] 출결: 아이패드 출결 데모 */
{
const $=id=>document.getElementById(id);
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const P={"102938":["홍길동","가람내과의원"],"564738":["김서연","한울대학교병원"],"778899":["박도윤","새솔병원"],"334455":["이하린","누리정형외과"]};
const rec={};let now=552,num="",ptimer;
const hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
function go(n){document.querySelectorAll("#atSc .v").forEach(v=>v.classList.toggle("on",v.id==="atV"+n));if(n==3){num="";$("atIn").textContent=""}}
$("atLogin").addEventListener("submit",e=>{e.preventDefault();go(2)});
$("atSc").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(+b.dataset.go)});
function pop(h,bad){const p=$("atPop");p.firstElementChild.innerHTML=`<div class="ck${bad?" x":""}">${bad?"!":"✓"}</div>`+h;p.classList.add("on");clearTimeout(ptimer);ptimer=setTimeout(()=>p.classList.remove("on"),2600)}
$("atPop").addEventListener("click",()=>$("atPop").classList.remove("on"));
const EXW=[[600,620],[720,780],[900,920]];const exo=(a,b)=>EXW.reduce((s,[x,y])=>s+Math.max(0,Math.min(b,y)-Math.max(a,x)),0);
function credit(a,b){let t=b-a;const o=exo(a,b);t-=o;return{t,o}}
function check(lic){const p=P[lic];if(!p){pop("<b>등록되지 않은 면허번호입니다.</b><p>등록데스크로 문의해 주세요.</p>",true);return}
 const r=rec[lic];
 if(!r||r.out!=null&&false){rec[lic]={in:now,out:null};pop(`<b>입장 처리되었습니다.</b><p>${mk(p[0])} 님</p><p>입장시간 ${hm(now)}</p>`)}
 else{if(now<=(r.out??r.in)){pop(r.out==null?`<b>이미 입장 처리되었습니다.</b><p>퇴장 체험은 아래 ‘데모 시각’을 17:30으로 바꿔 보세요.</p>`:`<b>이미 이 시각으로 퇴장 기록되어 있습니다.</b><p>평점 ${r.pt}점이 기록되어 있습니다.</p>`,true);return}const up=r.out!=null;r.out=now;const c=credit(r.in,r.out);r.cr=c.t;r.pt=Math.min(6,Math.floor(c.t/60));pop(`<b>${up?"퇴장시간이 갱신되었습니다.":"퇴장 처리되었습니다."}</b><p>입장시간 ${hm(r.in)} · 퇴장시간 ${hm(r.out)}</p><p>인정시간 ${Math.floor(c.t/60)}시간 ${c.t%60}분${c.o?` (점심·브레이크 ${c.o}분 제외)`:""}</p><p class="r">평점 ${r.pt}점</p>`)}
 table(lic)}
function table(hl){const ks=Object.keys(rec);$("atBody").innerHTML=ks.length?ks.map(k=>{const r=rec[k],p=P[k];return `<tr class="${k===hl?"hl":""}"><td>${mk(p[0])}</td><td>${k.slice(0,2)}**${k.slice(4)}</td><td>${hm(r.in)}</td><td>${r.out!=null?hm(r.out):"-"}</td><td>${r.out!=null?hm(r.cr):"-"}</td><td class="pt">${r.out!=null?r.pt+"점":"-"}</td></tr>`}).join(""):'<tr><td colspan="6" style="color:var(--mute)">아직 기록이 없습니다.</td></tr>';
 const o=ks.filter(k=>rec[k].out!=null).length;$("atSum").textContent=`입장 ${ks.length} · 퇴장 ${o}`}
$("atKp").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.k;if(k==="c")num="";else if(k==="b")num=num.slice(0,-1);else if(k==="ok"){if(num)check(num);num=""}else if(num.length<6)num+=b.textContent;$("atIn").textContent=num});
$("atQr").innerHTML=Object.keys(P).slice(0,3).map(k=>`<button type="button" data-l="${k}"><i class="ico ico-scan"></i> ${mk(P[k][0])} QR 스캔하기</button>`).join("");
$("atQr").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(!$("atV4").classList.contains("on"))go(4);setTimeout(()=>check(b.dataset.l),350)});
document.querySelectorAll(".atctl button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".atctl button").forEach(x=>x.setAttribute("aria-pressed",x===b));now=+b.dataset.t}));
table();
window.__at={reset:()=>{Object.keys(rec).forEach(k=>delete rec[k]);num="";now=552;document.querySelectorAll(".atctl button").forEach((x,i)=>x.setAttribute("aria-pressed",i===0));$("atPop").classList.remove("on");table();go(1)},type:v=>{num=v;$("atIn").textContent=v}};
}
