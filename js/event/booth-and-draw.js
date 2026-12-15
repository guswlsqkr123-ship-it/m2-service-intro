/* [퍼블·개발] 이벤트: 부스 방문 확인(모바일 웹)·경품추첨 A형·B형 데모 — 연동: 경품·응모 API */
{
const $=id=>document.getElementById(id);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const R=n=>Math.floor(Math.random()*n);
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const SN="김이박최정강조윤장임한오서신권황안송류홍".split("");
const GN=["민준","서연","지훈","유진","하늘","도윤","서아","우진","채원","지민","예린","동현","나래","현우","수빈","태윤","가은","준서","하린","시우","다인","은호","소율","재원"];
const ORG=["가람내과의원","새솔병원","한울대학교병원","누리정형외과","온빛의원","다솜재활의학과","바다메디컬센터","하늘숲병원","해밀소아과","미르영상의학과","새봄가정의학과","푸른솔병원"];
function pool(n){const s=new Set(),o=[];while(o.length<n){const nm=SN[R(SN.length)]+GN[R(GN.length)];const og=ORG[R(ORG.length)];const k=nm+og;if(s.has(k))continue;s.add(k);o.push({n:mk(nm),a:mk(og)})}return o}
function pick(arr,n){const out=[];for(let i=0;i<n&&arr.length;i++)out.push(arr.splice(R(arr.length),1)[0]);return out}
/* 소리: 클릭 후에만 재생 */
let AC;function beep(f=880,d=.12){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(.08,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
function countdown(el,from,done){if(RM){done();return}const b=el.querySelector("b");el.classList.add("on");let c=from;const show=()=>{b.textContent=c;b.style.animation="none";void b.offsetWidth;b.style.animation="";beep(c>1?660:990)};show();const t=setInterval(()=>{c--;if(c<1){clearInterval(t);setTimeout(()=>{el.classList.remove("on");done()},300);return}show()},1000)}
function confetti(host){if(RM)return;const cv=document.createElement("canvas");host.appendChild(cv);const ctx=cv.getContext("2d");const W=cv.width=host.clientWidth,H=cv.height=host.clientHeight;const C=["#c8a96a","#e9d8b4","#1d5aa6","#123f7a","#9cc6f2","#fff"];const P=[...Array(140)].map(()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.55,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,s:4+Math.random()*6,c:C[R(C.length)],r:Math.random()*6}));let f=0;(function go(){ctx.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=.2;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);ctx.restore()});if(++f<170)requestAnimationFrame(go);else cv.remove()})()}

/* 탭 */
document.querySelectorAll(".dztabs button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".dztabs button").forEach(x=>x.setAttribute("aria-selected",x===b));document.querySelectorAll(".dzpane").forEach(p=>p.classList.toggle("on",p.id===b.dataset.p))}));
/* 다음 탭 안내: 고른 탭의 다음 탭에 "다음 탭도 눌러 보세요"를 띄워 하나씩 이어 보게 함 (모바일은 탭 아래 한 줄) */
(()=>{const bs=[...document.querySelectorAll(".dztabs button")],nx=document.getElementById("dzNx");if(!bs.length)return;
 const isEN=()=>document.documentElement.classList.contains("en");
 const paint=()=>{const k=bs.findIndex(b=>b.getAttribute("aria-selected")==="true"),n=bs[k+1];
  bs.forEach(b=>{b.classList.toggle("nx",b===n);if(b===n)b.dataset.nx=isEN()?"Try the next tab":"다음 탭도 눌러 보세요";else delete b.dataset.nx});
  if(nx){nx.hidden=!n;if(n){const nm=n.querySelector("b").textContent;nx.innerHTML=(isEN()?"Next: ":"다음 탭도 눌러 보세요 · ")+nm+' <i class="ico ico-chev" aria-hidden="true"></i>'}}};
 bs.forEach(b=>b.addEventListener("click",()=>setTimeout(paint,0)));
 if(nx)nx.addEventListener("click",()=>{const n=bs.find(b=>b.classList.contains("nx"));if(n)n.click()});
 paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
})();

/* ① 부스 방문 모바일 웹: 로그인 → 부스 QR 스캔(방문 도장) → 모두 방문하면 추첨번호 발급 */
const BOOTH=[["A-01","A사","영상진단 장비"],["A-02","B사","초음파 소모품"],["A-03","C사","전문의약품"],["B-01","D사","수술용 기구"],["B-02","E사","의료 소프트웨어"],["B-03","F사","재활 기기"],["C-01","G사","건강기능식품"],["C-02","H사","진단 키트"]];
const mEN=()=>document.documentElement.classList.contains("en");
const mHM=x=>String(Math.floor(x/60)).padStart(2,"0")+":"+String(x%60).padStart(2,"0");
let mv=new Map(),mNew=-1,mClock=10*60+12;   /* mv: 부스 번호 → 방문 시각 */
function mDraw(){
 $("mGrid").innerHTML=BOOTH.map((b,i)=>{const t=mv.get(i);return `<div class="bt${t?" ok":""}${i===mNew?" new":""}"><span class="bt-c">${b[0]}</span><b>${b[1]}</b><span class="bt-s">${b[2]}</span><i class="bt-m" aria-hidden="true">${t?`<em>방문</em><small>${t}</small>`:""}</i></div>`}).join("");
 $("mCnt").textContent=mv.size;
 $("mBar").innerHTML=BOOTH.map((_,i)=>`<i class="${i<mv.size?"on":""}"></i>`).join("");
}
$("mForm").addEventListener("submit",e=>{e.preventDefault();const n=($("mName").value.trim()||"홍길동");$("mWho").textContent=mk(n)+" 님";$("mLogin").classList.remove("on");$("mStamp").classList.add("on");mDraw()});
function mFin(){
 clearInterval(mFin.iv);clearTimeout(mFin.t);clearTimeout(mFin.r);
 const D=$("mDone"),el=$("mNo"),tw=$("mTw"),no=String(R(9000)+1000);
 $("mStp").innerHTML=BOOTH.map((b,i)=>`<span style="animation-delay:${.35+.07*i}s">${String.fromCharCode(65+i)}</span>`).join("");
 [...D.querySelectorAll(".dn,.ttl,.tk")].forEach(x=>{x.style.animation="none";void x.offsetWidth;x.style.animation=""});
 el.textContent="0000";tw.textContent="";tw.className="tw";D.classList.add("on");
 mFin.r=setTimeout(()=>{let k=0;const roll=setInterval(()=>{el.textContent=String(R(9000)+1000);if(++k>12){clearInterval(roll);el.textContent=no;beep(1320,.2)}},70)},RM?0:1100);
 const msg=mEN()?[["The prize draw will be held at the ",0],["Oct 18 (Sun) 12:20 closing session",1],[" in ",0],["1F Room 1",1],[". We look forward to seeing you there.",0]]
  :[["경품추첨은 ",0],["10월 18일(일) 12:20 클로징 세션",1],[", ",0],["1F Room 1",1],["에서 진행합니다. 많은 참여 부탁드립니다.",0]];
 mFin.t=setTimeout(()=>{let si=0,ci=0,cur=null;mFin.iv=setInterval(()=>{if(si>=msg.length){clearInterval(mFin.iv);tw.classList.add("end");return}
  const [s,bold]=msg[si];if(ci===0){cur=bold?document.createElement("b"):document.createTextNode("");tw.appendChild(cur)}
  if(bold)cur.textContent+=s[ci];else cur.data+=s[ci];if(++ci>=s.length){si++;ci=0}},RM?0:38)},RM?0:2300)}
$("mScan").addEventListener("click",()=>{if(mv.size>=BOOTH.length||$("mCam").classList.contains("on"))return;$("mCam").classList.add("on");
 setTimeout(()=>{$("mCam").classList.remove("on");const left=BOOTH.map((_,i)=>i).filter(i=>!mv.has(i));const i=left[R(left.length)];
  mClock+=3+R(9);mv.set(i,mHM(mClock));mNew=i;beep(990,.15);mDraw();mNew=-1;
  const g=$("mGrid"),c=g.children[i];if(c){const top=c.offsetTop-g.offsetTop;if(top<g.scrollTop||top+c.offsetHeight>g.scrollTop+g.clientHeight)g.scrollTo({top:Math.max(0,top-8),behavior:RM?"auto":"smooth"})}
  const t=document.createElement("div");t.className="toast";t.innerHTML=`<i class="ico ico-check" aria-hidden="true"></i><span>${BOOTH[i][0]} ${BOOTH[i][1]} 부스 방문이 확인되었습니다.</span>`;$("mStamp").appendChild(t);setTimeout(()=>t.remove(),1800);
  if(mv.size===BOOTH.length)setTimeout(mFin,900)},RM?200:1300)});
$("mReset").addEventListener("click",()=>{clearTimeout(mFin.t);clearTimeout(mFin.r);clearInterval(mFin.iv);mv=new Map();mClock=10*60+12;$("mDone").classList.remove("on");$("mStamp").classList.remove("on");$("mLogin").classList.add("on")});

/* ② A형 */
/* 경품: [등수, 아이콘 이름(.ico-*), 경품명, 당첨 인원, 색] */
const AP=[[5,"cup","모바일 커피 쿠폰",20,"#4f6d93"],[4,"bottle","화장품 기초 4종 세트",10,"#2f7d8c"],[3,"headphones","무선 이어폰",3,"#1d5aa6"],[2,"watch","스마트워치",2,"#123f7a"],[1,"tablet","태블릿 PC",1,"#94742f"]];
const SUF={1:"st",2:"nd",3:"rd"};let aSel=null,aPool=pool(400),aBusy=false,aRoll;
$("aList").innerHTML=AP.map((p,i)=>`<button class="pz" type="button" data-i="${i}" style="--pc:${p[4]}"><span class="bd">${p[0]}<sup>${SUF[p[0]]||"th"}</sup> Prize</span><i class="ico ico-${p[1]}" aria-hidden="true"></i><b>${p[2]}</b><small>${p[3]}명</small></button>`).join("");
function aShowSel(){const p=AP[aSel];$("aBox").style.borderColor=p[4];$("aLabel").style.background=p[4];$("aLabel").innerHTML=`${p[0]}<sup>${SUF[p[0]]||"th"}</sup>&nbsp;Prize`;$("aArea").innerHTML=`<div class="sel" style="--pc:${p[4]}"><i class="ico ico-${p[1]}" aria-hidden="true"></i><b>${p[2]}</b><span>${p[3]}명</span></div>`}
$("aList").addEventListener("click",e=>{const b=e.target.closest(".pz");if(!b||aBusy)return;clearInterval(aRoll);aSel=+b.dataset.i;document.querySelectorAll("#aList .pz").forEach(x=>x.classList.toggle("on",x===b));aShowSel()});
$("aGo").addEventListener("click",()=>{if(aBusy)return;if(aSel===null){const w=document.createElement("div");w.className="warn";w.textContent="경품을 먼저 선택해 주세요.";$("aBox").appendChild(w);setTimeout(()=>w.remove(),1500);return}aBusy=true;clearInterval(aRoll);countdown($("aCd"),5,()=>{aBusy=false;const p=AP[aSel];const n=p[0]>=4?p[3]:1;const ws=pick(aPool,n);if(!ws.length){$("aArea").innerHTML='<div class="one"><strong style="font-size:40px">당첨자가 없습니다.</strong></div>';return}
 if(ws.length===1){$("aArea").innerHTML=`<div class="one"><strong>${ws[0].n}</strong><p>${ws[0].a}</p></div>`}
 else{const pages=[];for(let i=0;i<ws.length;i+=10)pages.push(ws.slice(i,i+10));let cur=0;const render=()=>{$("aArea").innerHTML=`<div class="many"><div class="pg">${pages[cur].map((w,j)=>`<div style="animation-delay:${j*.06}s"><b>${w.n}</b><small>${w.a}</small></div>`).join("")}</div>${pages.length>1?`<div class="dots">${pages.map((_,k)=>`<i class="${k===cur?"on":""}" data-k="${k}"></i>`).join("")}</div>`:""}</div>`};render();
  $("aArea").onclick=e=>{const d=e.target.closest(".dots i");if(d){cur=+d.dataset.k;render()}};if(pages.length>1)aRoll=setInterval(()=>{cur=(cur+1)%pages.length;render()},4000)}
 beep(1320,.3);confetti($("aBox"))})});
$("aReset").addEventListener("click",()=>{clearInterval(aRoll);aPool=pool(400);aSel=null;document.querySelectorAll("#aList .pz").forEach(x=>x.classList.remove("on"));$("aBox").style.borderColor="";$("aLabel").textContent="";$("aLabel").style.background="";$("aArea").innerHTML='<div class="ph">경품을 선택해주세요.</div>'});

/* ③ B형 */
/* 경품 카드: [등수, 아이콘 이름(.ico-*), 경품명] */
/* 참가자 구분(전문의 · 전공의 · 간호사·기타)마다 경품 구성이 다름 */
const BPS=[[[1,"plane","여행 상품권 (200만원)"],[2,"gift","백화점 상품권 (100만원)"],[3,"laptop","노트북"],[4,"ticket","내년 학술대회 무료 등록권"],[5,"bag","백화점 상품권 (50만원)"],[6,"tv","이동형 스마트 TV"],[7,"headphones","노이즈캔슬링 헤드폰"],[8,"fryer","에어프라이어"],[9,"search","의료용 확대경 루페"],[10,"wind","공기청정기"],[11,"shield","방사선 방어복"],[12,"sleeve","쿨 토시 세트"]],
 [[1,"laptop","노트북"],[2,"tablet","태블릿 PC"],[3,"ticket","내년 학술대회 무료 등록권"],[4,"watch","스마트워치"],[5,"headphones","노이즈캔슬링 헤드폰"],[6,"gift","백화점 상품권 (20만원)"],[7,"search","의료용 확대경 루페"],[8,"coffee","커피 기프티콘"]],
 [[1,"tablet","태블릿 PC"],[2,"headphones","무선 이어폰"],[3,"gift","문화상품권 (10만원)"],[4,"bottle","보온 텀블러"],[5,"bag","에코백"],[6,"coffee","커피 기프티콘"]]];
let BP=BPS[0];
const BC=["#1d5aa6","#94742f","#123f7a"];let bAct=0,bCat=0,bNum=1,bBusy=false;const bPools=[pool(300),pool(300),pool(300)];const CATS=["전문의","전공의","간호사·기타"];
function bCards(){document.querySelectorAll("#bCf .cd").forEach(c=>c.remove());$("bCf").insertAdjacentHTML("beforeend",BP.map((p,i)=>`<button class="cd" type="button" data-i="${i}" style="--pc:${BC[i%3]}"><span class="bd">${p[0]}<sup>${SUF[p[0]]||"th"}</sup> Prize</span><span class="cb"><i class="ico ico-${p[1]}" aria-hidden="true"></i><b>${p[2]}</b></span></button>`).join(""))}
bCards();
function bPos(){const n=BP.length;document.querySelectorAll("#bCf .cd").forEach((c,i)=>{let o=i-bAct;if(o>n/2)o-=n;if(o<-n/2)o+=n;const a=Math.abs(o);const x=[0,118,205,265][Math.min(a,3)]*Math.sign(o);c.style.transform=`translateX(${x}px) rotateY(${o>0?-24:o<0?24:0}deg) scale(${a?1-.13*Math.min(a,3):1.06})`;c.style.zIndex=20-a;c.style.opacity=a>3?0:1;c.style.pointerEvents=a>3?"none":"auto"})}
bPos();
$("bCf").addEventListener("click",e=>{if(bBusy)return;const nv=e.target.closest(".nav");const c=e.target.closest(".cd");if(nv)bAct=(bAct+(nv.classList.contains("l")?-1:1)+BP.length)%BP.length;else if(c)bAct=+c.dataset.i;else return;bPos()});
$("bTabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||bBusy)return;[...$("bTabs").children].forEach((x,i)=>{x.setAttribute("aria-pressed",x===b);if(x===b)bCat=i});$("bRes").innerHTML="";BP=BPS[bCat];bAct=0;bCards();bPos()});
$("bNum").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;[...$("bNum").querySelectorAll("button")].forEach(x=>x.setAttribute("aria-pressed",x===b));bNum=parseInt(b.textContent);$("bWnN").textContent=b.textContent;bWin(false)});
/* Winner: 누르면 아래로 당첨 인원 선택 */
function bWin(o){$("bWnp").hidden=!o;$("bWn").setAttribute("aria-expanded",o);if(o)$("bWn").classList.remove("try")}
$("bWn").addEventListener("click",e=>{e.stopPropagation();bWin($("bWnp").hidden)});
document.addEventListener("click",e=>{if(!$("bWnp").hidden&&!e.target.closest("#bWnp,#bWn"))bWin(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("bWnp").hidden){bWin(false);$("bWn").focus()}});
$("bTg").addEventListener("click",()=>{const on=$("bTg").getAttribute("aria-pressed")!=="true";$("bTg").setAttribute("aria-pressed",on);$("bTg").querySelector("span").textContent=on?"ON":"OFF"});
function bRun(){const ws=pick(bPools[bCat],bNum);const p=BP[bAct];$("bRes").classList.toggle("one",ws.length===1);$("bRes").innerHTML=ws.length?ws.map((w,j)=>`<div class="wc" style="animation-delay:${j*.08}s">${ws.length===1?'<em class="wc-h">축하합니다</em>':""}<small>${p[0]}${SUF[p[0]]||"th"} Prize · ${CATS[bCat]}</small><b>${w.n}</b><span>${w.a}</span></div>`).join(""):'<div class="wc"><b style="font-size:17px">추첨 대상자가 없습니다.</b></div>';beep(1320,.3);confetti($("dzB"));bBusy=false}
$("bGo").addEventListener("click",()=>{if(bBusy)return;bBusy=true;$("bRes").innerHTML="";if($("bTg").getAttribute("aria-pressed")==="true")countdown($("bCd"),5,bRun);else bRun()});
$("bReset").addEventListener("click",()=>{for(let i=0;i<3;i++)bPools[i]=pool(300);$("bRes").innerHTML="";$("bWn").classList.add("try")});
}
