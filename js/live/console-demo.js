/* [퍼블·개발] 현장 운영 로그: 데모 시계와 입장·출력·퇴장 현황(가상 인물) — 연동: 태그 기록 스트림으로 교체 */
{
const $=id=>document.getElementById(id);
const names=["홍길동","김민준","이서연","박지훈","최유진","정하늘","강도윤","윤서아","장우진","임채원","한지민","오세훈","서예린","신동현","권나래"];
const orgs=["서울의대","부산대병원","연세대","OO정형외과","가톨릭대","경희대병원","OO내과","충남대병원"];
const kinds=[["셀프출력","print"],["셀프출력","print"],["셀프출력","print"],["입장","in"],["퇴장","out"],["VIP 출력","vip"]];
const st=window.__clk={in:280,print:280,site:160,out:0,min:9*60+12,hours:[186,94,0,0,0,0,0,0,0,0],votes:[38,71,46,12],q:0};
const hl=["8시","9시","10시","11시","12시","13시","14시","15시","16시","17시"];
const opts=["당일","1일차","2일차","3일차 이후"];
const qs=["고령 환자에서도 TAVI 적응증을 같은 기준으로 보시나요?","무증상 중증 대동맥판 협착증은 언제 시술을 권하시나요?","판막 시술 후 항혈전제는 얼마나 유지하시나요?","승모판 역류 평가에 3D 심초음파가 꼭 필요한가요?","시술 후 외래 추적 간격은 어떻게 잡으시나요?"];
const qa=[];let qid=0,qDone=0,qFresh=new Set(),qPick=null,qAge=0;
const qs2=["수술 전 위험도 평가는 어떤 점수를 주로 쓰시나요?","판막 내 판막 시술의 장기 성적이 궁금합니다.","신기능이 떨어진 환자에서 조영제는 어떻게 쓰시나요?","다학제 심장팀은 어떻게 운영하시나요?","가이드라인 개정 예정이 있나요?"];qs.push(...qs2);
function qNew(i){const o={id:++qid,t:qs[i%qs.length],w:mask(names[rnd(names.length)]),at:t(),lk:rnd(3),st:"q"};qFresh.add(o.id);return o}
const rnd=n=>Math.floor(Math.random()*n);
const mask=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const pad=n=>String(n).padStart(2,"0");
const t=()=>pad(Math.floor(st.min/60))+":"+pad(st.min%60);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function flip(el,str){str=String(str);while(el.children.length<str.length)el.prepend(document.createElement("i"));while(el.children.length>str.length)el.firstChild.remove();[...str].forEach((c,i)=>{const d=el.children[i];if(d.textContent!==c){d.textContent=c;if(!RM){d.classList.remove("go");void d.offsetWidth;d.classList.add("go")}}})}
function kp(){const LV=window.__lb;if(LV){st.in=LV.A-LV.out;st.print=LV.A;st.site=LV.O;st.out=LV.out;st.hours=hl.map((_,i)=>LV.H[8+i]||0)}flip($("kIn"),st.in.toLocaleString());flip($("kPrint"),st.print.toLocaleString());flip($("kSite"),st.site);flip($("kOut"),st.out);$("clock").textContent=t()}
$("hours").innerHTML=hl.map(h=>`<div><span></span><i style="height:0"></i>${h}</div>`).join("");
function hrs(){const m=Math.max(...st.hours,1);const LV0=window.__lb;const cur=Math.floor((LV0?LV0.T:st.min)/60)-8;[...$("hours").children].forEach((d,i)=>{const v=st.hours[i];d.className=i===cur?"now":"";d.firstChild.textContent=v||"";d.querySelector("i").style.height=(v/m*80)+"%"})}
$("votes").innerHTML=opts.map(o=>`<div class="bar"><div><span>${o}</span><em>0%</em></div><s><i style="width:0"></i></s></div>`).join("");
let vsec=20,vphase="on";
function vt(){const s=Math.max(st.votes.reduce((a,b)=>a+b,0),1);const mx=Math.max(...st.votes);flip($("vTotal"),st.votes.reduce((a,b)=>a+b,0));[...$("votes").children].forEach((b,i)=>{const p=Math.round(st.votes[i]/s*100);b.className="bar"+(st.votes[i]===mx&&mx>0?" lead":"");b.querySelector("em").textContent=p+"%";b.querySelector("s i").style.width=p+"%"})}
function vclock(){vsec--;if(vphase==="on"){if(vsec<=0){vphase="done";vsec=6;$("vState").className="vs done";$("vState").firstChild.textContent="마감 · 결과 확인 "}flip($("vTime"),"00:"+pad(Math.max(vsec,0)))}else if(vsec<=0){vphase="on";vsec=20;st.votes=[0,0,0,0];$("vState").className="vs";$("vState").firstChild.textContent="투표 중 ";flip($("vTime"),"00:20");vt()}}
const LK='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 10h3.5v10H3zM8.5 20V10.6l4.3-6.1a1.6 1.6 0 0 1 2.9 1.2L15 9.5h4.6a1.9 1.9 0 0 1 1.9 2.3l-1.5 6.6a2 2 0 0 1-2 1.6z"/></svg>';
/* 좌장 아이패드 질문: 접수·대기·답변 완료 숫자 + 지금 스크린에 띄운 질문 + 대기 목록(공감 많은 순). Room 1 숫자는 대시보드 룸별 Q&A와 공유(window.__qa1) */
function qq(){const pk=qa.find(x=>x.st==="pick"),wt=qa.filter(x=>x.st==="q").sort((a,b)=>b.lk-a.lk),dn=qa.filter(x=>x.st==="done");
 window.__qa1={n:qid,d:qDone,p:pk?pk.t:""};
 $("qN").textContent=qid;$("qW").textContent=Math.max(0,qid-qDone-(pk?1:0));$("qD").textContent=qDone;
 const N=$("qNow");N.className="qnow"+(pk&&pk.id===qPick?" pk":"");
 N.innerHTML=pk?`<span class="qnl"><i></i>스크린 노출 중</span><p>${pk.t}</p><em><span>${pk.w} · ${pk.at}</span><span class="qlk">${LK}${pk.lk}</span></em>`:`<span class="qnl">스크린 노출 대기</span><p class="qe">좌장이 질문을 고르면 이곳과 메인 스크린에 함께 표시됩니다.</p>`;
 const vis=[...wt.slice(0,4),...dn.slice(0,2)];
 $("qa").innerHTML=vis.length?vis.map(o=>{const nw=qFresh.has(o.id);return `<li class="${o.st}${nw?" nw":""}"><b>${o.st==="done"?"답변 완료":nw?"새 질문":"대기"}</b><span class="qt">${o.t}</span><span class="qlk">${LK}${o.lk}</span><em>${o.w} · ${o.at}</em></li>`}).join(""):`<li class="qe">대기 중인 질문이 없습니다</li>`;
 qFresh.clear();qPick=null}
function qtick(){qAge++;if(Math.random()<.35){const o=qNew(st.q++);const pi=qa.findIndex(x=>x.st!=="pick");qa.splice(pi<0?qa.length:pi,0,o)}qa.forEach(o=>{if(o.st==="q"&&Math.random()<.25)o.lk++});if(qAge>=5){qAge=0;const cur=qa.find(x=>x.st==="pick");if(cur){cur.st="done";qDone++;qa.splice(qa.indexOf(cur),1);qa.push(cur)}const nx=qa.filter(x=>x.st==="q").sort((a,b)=>b.lk-a.lk)[0];if(nx){nx.st="pick";qa.splice(qa.indexOf(nx),1);qa.unshift(nx);qPick=nx.id}if(cur){qa.splice(qa.indexOf(cur),1);qa.splice(1,0,cur)}}while(qa.length>8){const d=qa.findIndex(x=>x.st==="done");qa.splice(d<0?qa.length-1:d,1)}qq()}
function add(seed){const k=kinds[rnd(kinds.length)];const li=document.createElement("li");li.dataset.k=k[1]==="vip"?"print":k[1];if(!seed)li.className="new";
 const at=seed?pad(Math.floor((st.min-seed)/60))+":"+pad((st.min-seed)%60):t();
 li.innerHTML=`<time>${at}</time><span class="who"><b>${mask(names[rnd(names.length)])}</b><small>${mask(orgs[rnd(orgs.length)])}</small></span><span class="tag ${k[1]}">${k[0]}</span>`;
 const L=$("log");L.prepend(li);while(L.children.length>30)L.lastChild.remove();
 if(seed)return;
 const LV=window.__lb;if(LV){if(k[1]==="out")LV.exit();else LV.add()}}
for(let i=24;i>=1;i--)add(i);
{const ago=m=>pad(Math.floor((st.min-m)/60))+":"+pad((st.min-m)%60);const d=qNew(5);d.st="done";d.at=ago(9);d.lk=4;const a=qNew(0);a.st="pick";a.at=ago(3);a.lk=3;const b=qNew(1);b.at=ago(1);const c=qNew(2);c.at=ago(2);c.lk=2;qDone=1;qa.push(a,c,b,d);qFresh.clear();st.q=3}
function tick(){if(window.__lbPause)return;if(Math.random()<.5&&st.min<17*60+30)st.min++;add(false);if(vphase==="on"){const w=[1,3,2,.4];for(let k=0;k<3;k++){let r=Math.random()*6.4,j=0;while(r>w[j]){r-=w[j];j++}st.votes[Math.min(j,3)]+=1}}kp();hrs();vt();qtick()}
window.__kpr=()=>{kp();hrs();const L0=$("log");if(L0){L0.innerHTML="";for(let i=24;i>=1;i--)add(i)}qa.forEach(o=>{o.at=t()});qq()};flip($("vTime"),"00:20");kp();qq();setTimeout(()=>{hrs();vt()},250);
document.querySelectorAll("section h2,section .sub,.phase>div,.flow li,section .card").forEach(el=>{el.classList.add("rv");const sib=[...el.parentElement.children].indexOf(el);el.style.setProperty("--d",Math.min(sib,6)*0.08+"s")});
const fire=el=>{el.classList.add("in");el.querySelectorAll("[data-flip]").forEach(f=>{const v=f.dataset.flip;let n=0;const it=setInterval(()=>{flip(f,n<6&&!RM?String(rnd(10)):v);if(++n>6)clearInterval(it)},90)})};
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fire(e.target);io.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll(".rv").forEach(el=>io.observe(el))}else document.querySelectorAll(".rv").forEach(fire);
setInterval(vclock,1000);
document.addEventListener("click",e=>{const t=e.target;if(t.matches(".pop img")){$("lbimg").src=t.src;$("lbimg").alt=t.alt;$("lb").classList.add("on")}else if(t.closest("#lb")){$("lb").classList.remove("on")}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("lb").classList.remove("on")});
setInterval(tick,2200);
}
