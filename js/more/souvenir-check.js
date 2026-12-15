/* [퍼블] 부가기능: 기념품·초록집 수령 체크(아이패드) */
{ /* 기념품·초록집 수령 체크 데모 (아이패드): 처음 태그 = 수령(Y), 다시 태그 = 이미 수령, 미입금 = 미입금입니다. 모든 인물은 가상·마스킹 */
const $=id=>document.getElementById(id),S=$("gfs");if(S){
const EN=()=>document.documentElement.classList.contains("en"),t=(k,e)=>EN()?e:k;
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const NM=["김민준","이서연","박지훈","최유진","정하늘","강도윤","윤서아","장우진","임채원","한지민","오세훈","서예린","신동현","권나래","배수아","조현우","문지호","송다은","홍길동","유승민"].map(mk);
const ORG=["가**병원","나**병원","새**병원","한**병원","미**병원","다**병원"];
const ITEMS=[{ko:"초록집",en:"Abstract book",tot:600,base:127},{ko:"기념품",en:"Souvenir",tot:450,base:64}];
const got=[new Map(),new Map()];let it=0,dup=0,nx=0,last=null,clk=605,hideT=0;
const PEOPLE=NM.map((n,i)=>({n,o:ORG[i%ORG.length],np:false}));const NP={n:mk("남궁민수"),o:"라**병원",np:true};
const hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
function stat(){const n=ITEMS[it].base+got[it].size;$("gfN").textContent=n.toLocaleString();$("gfT").textContent=ITEMS[it].tot.toLocaleString();$("gfBar").style.width=(n/ITEMS[it].tot*100)+"%";$("gfDup").textContent=dup;$("gfClk").textContent=hm(clk)}
function log(p,k){const L=$("gfL"),li=document.createElement("li");li.className="nw";const lab={ok:t("수령 Y","Given Y"),dup:t("이미 수령","Already"),np:t("미입금","Unpaid")}[k];li.innerHTML=`<time>${hm(clk)}</time><span>${p.n} · ${p.o} · ${t(ITEMS[it].ko,ITEMS[it].en)}</span><em class="${k}">${lab}</em>`;L.prepend(li);while(L.children.length>3)L.lastChild.remove()}
function show(k,p,sub){const R=$("gfR");R.className="gfr "+k;R.hidden=false;$("gfIc").textContent=k==="ok"?"✓":"!";$("gfMsg").textContent={ok:t("확인되었습니다","Confirmed"),dup:t("이미 수령하셨습니다","Already received"),np:t("미입금입니다","Unpaid registration")}[k];$("gfWho").textContent=p.n+t(" 선생님","")+" · "+p.o;$("gfSub").textContent=sub;clearTimeout(hideT);hideT=setTimeout(()=>{R.hidden=true},3800)}
function tag(p){clk+=1;last=p;$("gfRe").disabled=false;
 if(p.np){show("np",p,t("등록데스크에서 결제 후 수령하실 수 있습니다","Please complete payment at the registration desk"));log(p,"np")}
 else if(got[it].has(p.n)){dup++;show("dup",p,t(`${ITEMS[it].ko} 수령 시각 ${hm(got[it].get(p.n))}`,`${ITEMS[it].en} received at ${hm(got[it].get(p.n))}`));log(p,"dup")}
 else{got[it].set(p.n,clk);show("ok",p,t(`${ITEMS[it].ko} 1부 수령 · 수령 상태 N → Y`,`${ITEMS[it].en} ×1 · status N → Y`));log(p,"ok")}
 stat()}
$("gfTag").addEventListener("click",()=>{let p,g=0;do{p=PEOPLE[nx++%PEOPLE.length];g++}while(got[it].has(p.n)&&g<PEOPLE.length);tag(p)});
$("gfRe").addEventListener("click",()=>{if(last)tag(last)});
$("gfNp").addEventListener("click",()=>tag(NP));
S.querySelector(".gfi").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b)return;it=+b.dataset.i;S.querySelectorAll(".gfi [data-i]").forEach(x=>x.setAttribute("aria-selected",x===b?"true":"false"));$("gfR").hidden=true;stat()});
stat();
const tt=(el,txt)=>{if(!el||el.classList.contains("try"))return;el.classList.add("try");const s2=document.createElement("span");s2.className="trytag";s2.textContent=txt;el.style.position="relative";el.style.overflow="visible";el.appendChild(s2)};tt($("gfTag"),"눌러보세요");
}}
