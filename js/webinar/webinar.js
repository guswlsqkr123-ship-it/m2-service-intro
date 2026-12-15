/* [퍼블·개발] 웨비나 탭: 진행 방식·스튜디오 도면·강의장 데모(가상 인물) — 연동: SES(세션)·FAC(연자) 배열을 API 응답으로 교체 */
{ /* 웨비나 탭: 진행 방식 전환 · 스튜디오 도면 · 웨비나 강의장 데모.
     데모의 인물·질문·숫자는 모두 가상(이름·소속 가운데 * 마스킹). 입력하신 질문은 이 화면 안에서만 쓰이고 저장·전송되지 않음. */
const $=id=>document.getElementById(id),sec=$("webinar");
if(sec){
const EN=()=>document.documentElement.classList.contains("en"),t=(ko,en)=>EN()?en:ko;
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 01 진행 방식 탭 (←·→ 키로도 이동) */
const mode=$("wbMode");
if(mode){
 const tabs=[...mode.querySelectorAll("[role=tab]")],ps=[...mode.querySelectorAll(".wbm-p")];
 const sel=(i,anim)=>{tabs.forEach((b,k)=>{b.setAttribute("aria-selected",String(k===i));b.tabIndex=k===i?0:-1});
  ps.forEach((p,k)=>{const on=k===i;p.hidden=!on;p.classList.toggle("on",on);p.classList.remove("in");if(on&&anim){void p.offsetWidth;p.classList.add("in")}})};
 tabs.forEach((b,i)=>{b.addEventListener("click",()=>sel(i,true));
  b.addEventListener("keydown",e=>{const d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!d)return;e.preventDefault();const n=(i+d+tabs.length)%tabs.length;sel(n,true);tabs[n].focus()})});
 sel(0,false);
}

/* 03 스튜디오 도면: 공간을 누르면 사진·쓰임새 */
const fp=sec.querySelector(".wbfp");
if(fp){
 /* 도면 안내: 아직 안 눌러 본 공간 이름표는 금색 테두리가 퍼지고(.wbz:not(.seen)), 오른쪽 위에 둘러본 공간 수를 보여 줌 */
 const zs=[...fp.querySelectorAll(".wbz")],seen=new Set(),hint=fp.querySelector(".wbfp-hint");
 const paintHint=()=>{if(!hint)return;const n=seen.size,N=zs.length,all=n>=N;hint.classList.toggle("all",all);
  hint.innerHTML='<i class="ico ico-'+(all?"check":"tap")+'" aria-hidden="true"></i><span></span>'+(all?"":"<b>"+n+" / "+N+"</b>");
  hint.querySelector("span").textContent=all?t(N+"곳 모두 둘러보셨습니다","All "+N+" spaces viewed"):t("공간을 눌러 보세요","Tap each space")};
 const pick=z=>{fp.querySelectorAll(".wbplan .z").forEach(e=>e.classList.toggle("on",e.dataset.z===z));
  fp.querySelectorAll(".wbz").forEach(e=>{const on=e.dataset.z===z;e.classList.toggle("on",on);e.setAttribute("aria-pressed",String(on))});
  fp.querySelectorAll(".wbzi").forEach(e=>{const on=e.dataset.z===z;e.hidden=!on;e.classList.toggle("on",on)});
  seen.add(z);zs.forEach(e=>e.classList.toggle("seen",seen.has(e.dataset.z)));paintHint()};
 fp.querySelectorAll(".wbplan .z,.wbz").forEach(e=>e.addEventListener("click",()=>pick(e.dataset.z)));
 new MutationObserver(paintHint).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
 pick("studio");
}

/* 03 스튜디오 특징: 개관부터 접근성까지 한 칸씩 차례로 강조하고(2.6초), 휴대폰에서는 옆으로 넘기며 봄. 카드를 누르거나 손으로 넘기면 자동 진행은 멈춤 */
const fe=$("wbFe");
if(fe){
 const cs=[...fe.querySelectorAll(".wbfe-c")],ds=[...fe.querySelectorAll(".wbfe-d i")],tr=fe.querySelector(".wbfe-tr");let i=0,tm=0,stop=false;
 const mob=()=>matchMedia("(max-width:700px)").matches;
 const show=n=>{i=(n+cs.length)%cs.length;cs.forEach((c,k)=>c.classList.toggle("on",k===i));ds.forEach((e,k)=>e.classList.toggle("on",k===i))};
 const set=(n,scroll)=>{show(n);if(scroll&&mob())tr.scrollTo({left:cs[i].offsetLeft-(tr.clientWidth-cs[i].offsetWidth)/2,behavior:RM?"auto":"smooth"})};
 const tick=()=>{clearTimeout(tm);if(stop||RM||document.hidden)return;tm=setTimeout(()=>{set(i+1,true);tick()},2600)};
 cs.forEach((c,k)=>c.addEventListener("click",()=>{stop=true;clearTimeout(tm);set(k,true)}));
 fe.addEventListener("pointerenter",()=>clearTimeout(tm));fe.addEventListener("pointerleave",()=>{if(!stop)tick()});
 tr.addEventListener("touchstart",()=>{stop=true;clearTimeout(tm)},{passive:true});
 tr.addEventListener("scroll",()=>{if(!mob())return;const x=tr.scrollLeft+tr.clientWidth/2;let b=0,bd=1e9;cs.forEach((c,k)=>{const dd=Math.abs(c.offsetLeft+c.offsetWidth/2-x);if(dd<bd){bd=dd;b=k}});if(b!==i)show(b)},{passive:true});
 new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(!stop)tick()}else clearTimeout(tm)}),{threshold:.4}).observe(fe);
 show(0);
}

/* 04 촬영 타입 카드: 설명은 접어 두고 '펼치기'로 엶(같은 화면에서 하나만, M2Fold) */
/* 04 타입 카드(.wbr)와 01 "행사 전 준비해 드리는 것"(.wbprep): 기본 접힘, 펼치기 버튼(같은 화면에서 하나만) */
sec.querySelectorAll(".wbr,.wbprep").forEach(c=>{const h=c.querySelector(".wbr-h"),p=c.querySelector(":scope>p,:scope>ul"),lb=c.querySelector(".wbr-t em");if(!h||!p)return;
 const lab=()=>{lb.textContent=c.classList.contains("open")?t("접기","Collapse"):t("펼치기","Expand")};
 const set=o=>{c.classList.toggle("open",o);h.setAttribute("aria-expanded",String(o));p.hidden=!o;lab();if(o&&window.M2Fold)M2Fold.opened(c)};
 if(window.M2Fold)M2Fold.reg(c,()=>c.classList.contains("open"),()=>set(false));
 h.addEventListener("click",()=>set(!c.classList.contains("open")));
 new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:["class"]})});

/* 02 → 05 체험 바로 가기 */
sec.querySelectorAll(".wbgo[data-go]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.go,tile=$(k+"T"),p=$(k+"P");if(tile)tile.click();
 if(p)setTimeout(()=>p.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"}),80)}));

/* 05 데모: 웨비나 강의장
   로그인 → 프로그램(첫 화면) → 강의장 입장 → 질문·보팅 → 세션 퇴장·다음 세션 입장 → 평점 확인.
   온라인 출결은 세션마다 입장·퇴장을 따로 기록합니다(Session 1 입장 → 퇴장 → Session 2 입장 → 퇴장 …).
   인물·질문·숫자는 모두 가상(이름·소속 가운데 * 마스킹). 입력하신 질문은 이 화면 안에서만 쓰이고 저장·전송되지 않습니다. */
const B=$("wbB"),P5=$("wb5P");
if(B&&P5){
 const pad=n=>String(n).padStart(2,"0"),hm=m=>pad(Math.floor(m/60))+":"+pad(m%60);
 const dur=m=>{const h=Math.floor(m/60),r=m%60;return EN()?(h?h+"h "+r+"m":r+"m"):(h?h+"시간 "+r+"분":r+"분")};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 /* 10/17 프로그램: 공식 앱 프로그램·실시간 현황판과 같은 세션·좌장·연자.
    k 세션 키 · room 룸 · n 화면에 쓰는 짧은 이름 · a/b 시작·끝(분) · ch 좌장
    L 강의 [시작, 끝, 제목, 연자, 소속] · Q 좌장이 먼저 고른 질문 · X 예시 질문 [한, 영] */
 const SES=[
  {k:"s1",room:1,n:"Session 1",t:"Session 1. Basic Imaging Update",a:540,b:600,ch:"이*호",
   L:[[540,560,"Image Acquisition: Back to Basics","강*민","가**병원"],[560,580,"Common Pitfalls in Daily Reading","서*아","한****원"],[580,600,"Discussion","",""]]},
  {k:"s2",room:1,n:"Session 2",t:"Session 2. Valve Disease Today",a:620,b:720,ch:"정*린",
   L:[[620,645,"Timing of Intervention in Valve Disease","최*우","새**병원"],[645,670,"Imaging Before and After the Procedure","강*민","가**병원"],[670,695,"Case-based Review","오*진","라**병원"],[695,720,"Discussion","",""]],
   Q:["무증상 중증 대동맥판 협착증은 언제 시술을 권하시나요?","When do you recommend intervention for asymptomatic severe aortic stenosis?"],
   X:["시술 후 영상 추적은 어떤 간격으로 하시나요?","How often do you recommend imaging follow-up after the procedure?"]},
  {k:"r2",room:2,n:"Stroke Prevention Update",t:"Stroke Prevention Update",a:620,b:720,ch:"윤*아",
   L:[[620,660,"Antithrombotic Strategy after Stroke","류*선","다**병원"],[660,700,"Atrial Fibrillation and Stroke Prevention","남*호","라**병원"],[700,720,"Panel Discussion","",""]],
   Q:["심방세동 환자는 뇌졸중 이후 항응고제를 언제 다시 시작하시나요?","After a stroke in atrial fibrillation, when do you restart anticoagulation?"],
   X:["고령 환자에서는 항응고제 용량을 어떻게 조절하시나요?","How do you adjust anticoagulant doses in older patients?"]},
  {k:"s3",room:1,n:"Session 3",t:"Session 3. Heart Failure Focus",a:780,b:900,ch:"최*우",
   L:[[780,810,"Updated Treatment Strategy","박*영","나**병원"],[810,840,"Monitoring at Home","서*아","한****원"],[840,870,"Team Approach in Practice","한*수","다***원"],[870,900,"Discussion","",""]],
   Q:["재택 모니터링은 어떤 심부전 환자부터 시작하시나요?","Which heart failure patients do you start on home monitoring first?"],
   X:["퇴원 후 첫 외래는 언제로 잡으시나요?","When do you schedule the first clinic visit after discharge?"]},
  {k:"s4",room:1,n:"Session 4",t:"Session 4. Case Conference",a:920,b:1050,ch:"박*영",
   L:[[920,950,"Interesting Case 1","정*린","한****원"],[950,980,"Interesting Case 2","이*호","가**병원"],[980,1050,"Panel Discussion","",""]],
   Q:["이 증례에서 추가 영상 검사를 선택하신 이유가 궁금합니다.","Why did you choose additional imaging in this case?"],
   X:["비슷한 증례에서 시술 시점은 어떻게 정하시나요?","How do you decide the timing of intervention in similar cases?"]}];
 const SK=k=>SES.find(x=>x.k===k),END=1050;
 const ROOM={1:["Room 1 · 그랜드홀","Room 1 · Grand Hall"],2:["Room 2 · 컨벤션홀 A","Room 2 · Convention Hall A"]};
 const VOTE={k:"s2",q:["무증상 중증 대동맥판 협착증 환자에서 다음 단계로 가장 적절한 것은 무엇입니까?","For asymptomatic severe aortic stenosis, what is the most appropriate next step?"],
  o:[["6개월 간격 추적 관찰","Follow-up every 6 months"],["운동 부하 검사","Exercise stress test"],["수술적 대동맥판 치환술(SAVR)","Surgical valve replacement (SAVR)"],["경피적 대동맥판 치환술(TAVI)","Transcatheter valve replacement (TAVI)"],["BNP 등 바이오마커 확인","Check biomarkers such as BNP"]],
  p:[15,36,14,24,11],n:214};
 const views=[...B.querySelectorAll(".wv")],wss=[...B.querySelectorAll(".ws")],navs=[...B.querySelectorAll(".wr-n button")];
 const steps=[...$("wbSt").children];
 const off=$("wbOff"),pop=$("wbPop"),ts=$("wbTs"),q=$("wbQ"),my=$("wbMy"),pk=$("wbPk"),vc=$("wbVc");
 const vtab=B.querySelector('.wr-tb [data-t="vote"]'),spk=$("wbQs"),VT=20;
 let S,tick=0,tsT=0,timers=[];
 const later=(f,ms)=>{timers.push(setTimeout(f,ms))};
 /* S.segs: 세션별 입장·퇴장 기록 {k 세션, in, out(시청 중이면 null)}. 오전 Session 1은 이미 시청을 마친 기록으로 시작 */
 const init=()=>{timers.forEach(clearTimeout);timers=[];
  S={v:"login",s:"prog",clk:652,cnt:312,cur:null,view:"s2",last:null,exited:false,qs:[],vote:0,vph:"",vcnt:5,vN:0,vSel:-1,vLeft:0,voted:false,vRes:false,agreed:false,
   done:[false,false,false,false,false],segs:[{k:"s1",in:541,out:600}]}};
 const mkB=(txt,cls,fn)=>{const b=document.createElement("button");b.type="button";if(cls)b.className=cls;b.textContent=txt;b.addEventListener("click",fn);return b};

 /* 단계 안내: 지금 할 일에 파란 테두리(.nudge) */
 const tabBtn=k=>B.querySelector('.wr-tb [data-t="'+k+'"]'),tabOn=k=>tabBtn(k).getAttribute("aria-selected")==="true";
 const NUDGE=[()=>$("wbGo"),()=>B.querySelector("#wbProg button.go"),
  ()=>!S.cur?null:S.vote===1?(S.vph==="open"?(!tabOn("vote")?vtab:S.vSel<0?$("wbVo").querySelector("button"):null):null):(tabOn("qa")?$("wbSend"):tabBtn("qa")),
  ()=>S.cur?$("wbOut"):(S.s==="prog"&&B.querySelector("#wbProg button.nx"))||off.querySelector(".wr-ob .pri")||B.querySelector("#wbProg button.nx"),
  ()=>B.querySelector('.wr-n [data-s="my"]')];
 /* 안내할 버튼이 지금 안 보이는 화면에 있으면 그 화면으로 가는 버튼을 대신 표시 */
 const shown=n=>{const w=n&&n.closest(".ws");if(!w||!w.hidden||S.v!=="app")return n;
  if(w.dataset.s==="room")return (S.s==="prog"&&B.querySelector("#wbProg button.back"))||B.querySelector('.wr-n [data-s="room"]');
  return B.querySelector('.wr-n [data-s="'+w.dataset.s+'"]')};
 const nudge=()=>{B.querySelectorAll(".nudge").forEach(e=>e.classList.remove("nudge"));const c=S.done.indexOf(false),n=shown(c>=0&&NUDGE[c]());if(n)n.classList.add("nudge")};
 const mark=k=>{if(k!=null)S.done[k]=true;const c=S.done.indexOf(false);steps.forEach((li,i)=>{li.classList.toggle("done",S.done[i]);li.classList.toggle("on",i===c)});nudge()};
 const toast=(m,ms)=>{const r=B.getBoundingClientRect();ts.style.top=Math.max(64,Math.min(r.height-64,76-r.top))+"px";ts.textContent=m;ts.classList.add("on");clearTimeout(tsT);tsT=setTimeout(()=>ts.classList.remove("on"),ms||2800)};

 /* 출결 기록 */
 const openSeg=()=>S.segs.find(g=>g.out==null);
 const state=x=>S.clk<x.a?"soon":S.clk>=x.b?"end":"live";
 const nextOf=x=>SES.filter(y=>y.room===x.room&&y.a>=x.b).sort((a,b)=>a.a-b.a)[0];
 const total=()=>S.segs.reduce((a,g)=>a+((g.out==null?S.clk:g.out)-g.in),0);
 const credit=()=>Math.min(6,Math.floor(total()/60));
 function leave(at){const g=openSeg();if(!g)return null;g.out=at!=null?at:S.clk;S.cur=null;S.last=g;S.exited=true;if(S.vote===1)S.vote=0;S.vph="";S.vRes=false;paintVote();return g}
 function enter(k){const x=SK(k);if(!x||state(x)!=="live"||S.cur===k)return false;
  if(S.cur)leave();
  S.segs.push({k,in:S.clk,out:null});S.cur=k;S.view=k;S.last=null;
  if(S.done[1]&&S.exited)mark(3);mark(1);
  if(k==="s2"&&!S.voted)later(startVote,12000);
  return true}

 /* 화면 그리기: 데모 시계가 1분 갈 때 paint(), 언어가 바뀌면 render() */
 function paintLive(){
  const x=SK(S.view),L=x.L,st=state(x),li=L.findIndex(l=>S.clk>=l[0]&&S.clk<l[1]),c=L[li>=0?li:st==="end"?L.length-1:0],g=openSeg();
  $("wbClk").textContent=hm(S.clk);
  $("wbCnt").textContent=EN()?"Watching "+S.cnt:"시청 "+S.cnt+"명";
  $("wbSn").textContent=x.t;$("wbLt").textContent=c[2];
  $("wbLs").textContent=c[3]?c[3]+" · "+c[4]:t("전체 연자 · 좌장 "+x.ch,"All speakers · Chair "+x.ch);
  $("wbPn").textContent=c[3]||t("좌장 "+x.ch,"Chair "+x.ch);
  $("wbPg").style.width=(li>=0?(S.clk-c[0])/(c[1]-c[0])*100:st==="end"?100:0)+"%";
  $("wbSrc").textContent=t(ROOM[x.room][0]+" 현장 생중계",ROOM[x.room][1]+" live");
  B.querySelectorAll(".wr-rm button").forEach(b=>b.classList.toggle("on",+b.dataset.r===x.room));
  off.hidden=!!g;if(!g)paintOff();
  const at=$("wbAt"),ob=$("wbOut");at.classList.toggle("on",!!g);
  if(g){const y=SK(g.k);at.innerHTML="<b>"+esc(t(y.n+" 시청 중","Watching "+y.n))+"</b><span>"+esc(t("입장 "+hm(g.in)+" · 시청 "+dur(S.clk-g.in),"In "+hm(g.in)+" · watched "+dur(S.clk-g.in)))+"</span>";$("wbOutT").textContent=t(y.n+" 퇴장","Leave "+y.n);ob.hidden=false}
  else{at.innerHTML="<b>"+esc(t("퇴장 상태","Not in a session"))+"</b><span>"+esc(t("오늘 시청 "+dur(total()),"Today "+dur(total())))+"</span>";ob.hidden=true}
  const lec=$("wbLec");[...lec.children].forEach((e,k)=>{e.classList.toggle("now",k===li);e.classList.toggle("past",li>=0?k<li:st==="end")});
  paintCast();
 }
 /* 세션 밖일 때 영상 위 안내: 방금 남긴 기록과 다음 할 일 */
 function paintOff(){
  const g=S.last,x=g&&SK(g.k),nx=x&&nextOf(x),A=[];let h,p,m;
  if(g){h=g.out>=x.b?t(x.n+"가 종료되었습니다",x.n+" has ended"):t(x.n+"에서 퇴장하셨습니다","You left "+x.n);
   p=t("입장 "+hm(g.in)+" · 퇴장 "+hm(g.out)+" · 시청 "+dur(g.out-g.in)+" 기록","In "+hm(g.in)+" · out "+hm(g.out)+" · "+dur(g.out-g.in)+" recorded");
   m=t("출결은 세션마다 따로 기록됩니다. 다음 세션에 입장하시면 새 기록이 이어서 쌓입니다.","Attendance is recorded per session. Enter the next session to start a new record.");
   if(nx)A.push(state(nx)==="live"?[t(nx.n+" 입장하기","Enter "+nx.n),"pri",()=>goRoom(nx.k)]:[t(nx.n+" 입장해 보기 · "+hm(nx.a),"Try "+nx.n+" · "+hm(nx.a)),"pri",()=>jump(nx.k)]);
   if(state(x)==="live")A.push([t(x.n+" 다시 입장","Re-enter "+x.n),"",()=>goRoom(x.k)]);
   A.push([t("프로그램 보기","View program"),A.length?"":"pri",()=>{showS("prog");progHint()}])}
  else{h=t("아직 입장한 세션이 없습니다","You have not entered a session yet");
   p=t("프로그램에서 들으실 세션의 강의장 입장하기를 선택해 주세요.","Choose Enter room for a session in the program.");m="";
   A.push([t("프로그램 보기","View program"),"pri",()=>{showS("prog");progHint()}])}
  const sig=[h,p,m,A.map(a=>a[0]+a[1]).join()].join("|");if(off.dataset.sig===sig)return;off.dataset.sig=sig;
  off.querySelector("b").textContent=h;off.querySelector("span").textContent=p;const sm=off.querySelector("small");sm.textContent=m;sm.hidden=!m;
  const bx=off.querySelector(".wr-ob");bx.innerHTML="";A.forEach(a=>bx.appendChild(mkB(a[0],a[1],a[2])));
 }
 function paintInfo(){
  const x=SK(S.view),ol=$("wbLec");$("wbIt").textContent=x.t;
  $("wbIm").textContent=hm(x.a)+" – "+hm(x.b)+" · "+t(ROOM[x.room][0]+" · 좌장 ",ROOM[x.room][1]+" · Chair ")+x.ch;
  ol.innerHTML="";x.L.forEach(l=>{const e=document.createElement("li");e.innerHTML="<time>"+hm(l[0])+"</time><span>"+esc(l[2])+"</span><small>"+esc(l[3]?t("연자 ","Speaker ")+l[3]:t("전체 연자","All speakers"))+"</small>";ol.appendChild(e)});
 }
 /* 좌장이 질문을 고르면 강의 화면 대신 선택한 질문이 메인 스크린(QUESTION 리본 + 질문 큰 글씨)으로 송출됨. 보팅 중에는 보팅 아이패드(.wr-vc)가 우선 */
 const ipClock=()=>{const c=hm(S.clk).split(":"),h=+c[0]||0,h12=(h%12)||12;return EN()?h12+":"+c[1]+(h<12?" AM":" PM"):(h<12?"오전 ":"오후 ")+h12+":"+c[1]};
 function paintPick(x,sel){
  $("wbPkQ").textContent=sel.txt;
  $("wbPkS").textContent=t(ROOM[x.room][0],ROOM[x.room][1])+" · "+x.n+" · "+hm(sel.at)+(sel.sp?" · "+t(sel.sp+" 연자에게","to "+sel.sp):"");
 }
 function paintQA(){
  const x=SK(S.view),sel=S.qs.find(o=>o.k===S.view&&o.st===2),sg=S.view+EN();
  /* 질문할 연자 고르기(선택 사항): 지금 보는 세션의 연자 목록 */
  if(spk.dataset.sig!==sg){spk.dataset.sig=sg;const v=spk.value;spk.innerHTML="";
   [["",t("연자 선택 (선택 사항)","Choose a speaker (optional)")]].concat(x.L.filter(l=>l[3]).map(l=>[l[3],l[3]+" · "+l[2]])).forEach(a=>{const o=document.createElement("option");o.value=a[0];o.textContent=a[1];spk.appendChild(o)});
   spk.value=[...spk.options].some(o=>o.value===v)?v:""}
  /* 좌장이 고른 질문은 메인 스크린 화면으로 송출 화면에 나옴. 보팅 중에는 보팅 아이패드가 우선 */
  const vOn=castOn();pk.hidden=!sel||vOn;$("wbVd").classList.toggle("cq",!!sel||vOn);
  if(sel&&!vOn)paintPick(x,sel);
  my.innerHTML="";S.qs.slice().reverse().forEach(o=>{const e=document.createElement("li"),s=document.createElement("small");if(o.st===2)e.className="sel";e.textContent=o.txt;
   s.textContent=hm(o.at)+" · "+SK(o.k).n+(o.sp?" · "+t(o.sp+" 연자","for "+o.sp):"")+" · "+(o.st===2?t("좌장 선택 · 송출 화면에 나오는 중","Chosen by the chair · on the broadcast"):t("좌장 아이패드로 전달됨","Sent to the chair's iPad"));
   e.appendChild(s);my.appendChild(e)});
 }
 /* 보팅: 참가자 보팅 탭은 웹보팅(휴대폰 웹) Voting 화면과 같은 1–5 원형 번호. 보팅이 열리기 전에는 누를 수 없고 마감 전까지 바꿀 수 있음.
    문항·보기·카운트다운·결과는 운영자의 보팅 아이패드(엠투 보팅 시스템) 화면이 그대로 송출 화면에 나옴(paintCast).
    S.vph: start(START 대기) → count(5·4·3·2·1) → open(응답 중) → 마감(S.vote=2, 결과 공개 동안 S.vRes) */
 const castOn=()=>S.view===VOTE.k&&(S.vote===1||S.vRes);
 function paintVote(){
  const x=SK(S.view),on=S.vote>0&&S.view===VOTE.k,open=on&&S.vote===1&&S.vph==="open",res=on&&S.vote===2,vo=$("wbVo"),st=$("wbVl");
  vtab.classList.toggle("live",open);
  B.querySelectorAll("#wbVrm button").forEach(b=>{const o=+b.dataset.r===x.room;b.classList.toggle("on",o);b.setAttribute("aria-selected",String(o))});
  vo.setAttribute("aria-disabled",String(!open));
  [...vo.children].forEach((b,k)=>{const me=on&&k===S.vSel;b.disabled=!open;b.classList.toggle("on",me);b.setAttribute("aria-pressed",String(me))});
  st.textContent=!on?t("대기","Waiting"):res?t("마감","Closed"):open?t("진행 중","Open"):t("곧 시작","Starting");
  st.className="wv-st"+(!on?"":res?" done":open?" live":" soon");
  $("wbVn").textContent=!on?t("보팅이 시작되면 번호를 누를 수 있어요.","You can tap a number once voting starts.")
   :res?(S.vSel>=0?t((S.vSel+1)+"번에 투표했어요. 결과가 스크린에 나왔어요.",(S.vSel+1)+" is your vote. The results are on the screen."):t("보팅이 마감되었습니다.","Voting has closed."))
   :!open?t("잠시 후 보팅이 시작돼요. 송출 화면의 카운트다운을 봐 주세요.","Voting starts in a moment. Watch the countdown on the broadcast.")
   :S.vSel>=0?t((S.vSel+1)+"번을 선택했어요. 마감 전까지 바꿀 수 있어요.",(S.vSel+1)+" is selected. You can change it until voting closes.")
   :t("지금 투표할 수 있어요. 마감 전까지 번호를 바꿀 수 있어요.","You can vote now. You can change your answer until it closes.");
  $("wbVh").textContent=t("문항과 보기, 마감 후 결과는 송출 화면의 보팅 아이패드 화면에 나옵니다. 체험용 응답은 저장되지 않습니다.","The question, choices and results appear on the broadcast, straight from the voting iPad. Demo answers are not saved.");
  paintCast()}
 function paintBadge(){const open=S.vote===1&&S.vph==="open";
  $("wbVcT").textContent=S.vote===2?t("보팅 아이패드 화면 송출 중 · 결과 공개","Voting iPad on the broadcast · results"):open?t("보팅 아이패드 화면 송출 중 · 응답 "+S.vN+"명","Voting iPad on the broadcast · "+S.vN+" responses"):t("보팅 아이패드 화면 송출 중","Voting iPad on the broadcast")}
 function paintCast(){
  const on=castOn(),res=S.vote===2;
  vc.hidden=!on;$("wbVd").classList.toggle("vcast",on);if(!on){delete vc.dataset.sig;return}
  $("wbVcClk").textContent=ipClock();paintBadge();
  const sig=[S.vph,res,S.vcnt,EN()].join("|");if(vc.dataset.sig===sig)return;vc.dataset.sig=sig;
  $("wbVq").textContent=t(VOTE.q[0],VOTE.q[1]);
  const bx=$("wbVbx");
  if(res){bx.className="box";bx.innerHTML='<div><div class="ic">✔︎</div><b>RESULT</b></div>'}
  else if(S.vph==="count"){bx.className="box";bx.innerHTML='<div class="num">'+S.vcnt+'</div>'}
  else if(S.vph==="open"){bx.className="box open";bx.innerHTML='<div><div class="ic">✔︎</div><b>VOTING</b><small>'+esc(t("누르면 마감","Tap to close"))+'</small></div>'}
  else{bx.className="box click";bx.innerHTML='<div><div class="ic">⏻</div><b>START</b></div>'}
  const mx=Math.max(...VOTE.p);
  $("wbVops").innerHTML=VOTE.o.map((o,k)=>'<div class="op'+(res&&VOTE.p[k]===mx?" lead":"")+'"><span class="n">'+(k+1)+'</span><span>'+esc(t(o[0],o[1]))+'</span><em>'+(res?VOTE.p[k]+"%":"")+'</em><span class="bar"><i style="width:0"></i></span></div>').join("");
  if(res)requestAnimationFrame(()=>requestAnimationFrame(()=>vc.querySelectorAll(".bar i").forEach((i,k)=>i.style.width=VOTE.p[k]+"%")))}
 /* 프로그램: 세션마다 상태(종료·LIVE·예정)와 내 입장·퇴장 기록, 강의장 입장하기 */
 function paintProg(){
  const pl=$("wbProg"),sig=[S.clk,S.cur,S.exited,S.segs.map(g=>g.k+g.in+"-"+g.out).join(),EN()].join("|");if(pl.dataset.sig===sig)return;pl.dataset.sig=sig;pl.innerHTML="";
  const nxt=!S.cur&&(S.exited||!SES.some(y=>state(y)==="live"))&&SES.filter(y=>state(y)==="soon").sort((a,b)=>a.a-b.a)[0];
  SES.slice().sort((a,b)=>a.a-b.a||a.room-b.room).forEach(x=>{
   const st=state(x),inS=S.cur===x.k,mine=S.segs.filter(g=>g.k===x.k),e=document.createElement("li");
   e.dataset.k=x.k;e.className="is-"+(inS?"in":st);
   const rec=mine.length?'<em class="rec'+(inS?" on":"")+'">'+esc(t("내 기록 ","My record "))+mine.map(g=>esc(hm(g.in)+t(" 입장 · "," in · ")+(g.out==null?t("시청 중","watching"):hm(g.out)+t(" 퇴장"," out")))).join(" / ")+"</em>":"";
   e.innerHTML="<time>"+hm(x.a)+" – "+hm(x.b)+"</time><div><b>"+esc(x.t)+"</b><small>"+esc(t(ROOM[x.room][0]+" · 좌장 ",ROOM[x.room][1]+" · Chair ")+x.ch)+"</small>"+rec+"</div>";
   let a;
   if(inS)a=mkB(t("시청 중 · 강의장 보기","Watching · open"),"back",()=>showS("room"));
   else if(st==="live")a=mkB(t("강의장 입장하기","Enter room"),"go",()=>goRoom(x.k));
   else if(st==="end"){a=mkB(t("다시보기","Replay"),"vod",()=>openVod(x.k));a.insertAdjacentHTML("afterbegin",'<i class="ico ico-play" aria-hidden="true"></i>')}
   else if(nxt&&nxt.k===x.k)a=mkB(t("입장해 보기 · "+hm(x.a),"Try at "+hm(x.a)),"nx",()=>jump(x.k));
   else{a=document.createElement("span");a.className="st";a.textContent=t("예정","Upcoming")}
   e.appendChild(a);pl.appendChild(e)});
 }
 function paintNotice(){
  const nt=$("wbNt"),openI=[...nt.children].findIndex(x=>x.classList.contains("open"));nt.innerHTML="";
  [[1,t("긴급","Urgent"),t("영상이 끊길 때는 화면을 새로고침해 주세요","If the video stops, please refresh the page"),t("일부 네트워크 환경에서 영상이 잠시 멈출 수 있습니다. 새로고침 후에도 계속되면 FAQ의 기술지원 안내를 확인해 주세요.","The video may pause briefly on some networks. If it continues after refreshing, see the tech support guide in the FAQ.")],
   [0,t("안내","Info"),t("세션별 입장·퇴장과 평점 인정 안내","Per-session entry, exit and credits"),t("출결은 세션마다 입장·퇴장을 따로 기록해 시청 시간을 합산합니다. 세션을 마치시면 강의 화면 아래의 퇴장 버튼을 누르고, 다음 세션은 프로그램에서 다시 입장해 주세요.","Attendance records entry and exit separately for each session and adds up your viewing time. When a session ends, press the leave button below the video, then enter the next session from the program.")],
   [0,t("안내","Info"),t("점심시간 송출 안내","Lunch break streaming"),t("12:00부터 13:00까지는 송출이 잠시 멈추며, Session 3는 13:00에 시작합니다.","Streaming pauses from 12:00 to 13:00, and Session 3 starts at 13:00.")],
   [0,t("안내","Info"),t("참가증 출력 안내","Attendance certificate"),t("마이페이지에서 오늘의 시청 기록과 함께 참가증을 바로 출력하실 수 있습니다.","You can print your attendance certificate with today's viewing record from My page.")]]
  .forEach((n,k)=>{const e=document.createElement("li"),o=k===openI;if(o)e.className="open";
   e.innerHTML='<button type="button" aria-expanded="'+o+'"><em'+(n[0]?' class="u"':"")+">"+esc(n[1])+"</em><span>"+esc(n[2])+"</span></button><div>"+esc(n[3])+"</div>";
   const bt=e.firstChild;bt.addEventListener("click",()=>{const x=e.classList.toggle("open");bt.setAttribute("aria-expanded",String(x))});nt.appendChild(e)});
 }
 function paintMy(){
  const rec=$("wbRec");rec.innerHTML="";
  S.segs.forEach(g=>{const r=document.createElement("tr"),o=g.out==null,x=SK(g.k);
   [x.t+(x.room===2?" · Room 2":""),hm(g.in),o?t("시청 중","Watching"):hm(g.out),dur((o?S.clk:g.out)-g.in)].forEach((v,k)=>{const d=document.createElement("td");d.textContent=v;if(k===2&&o)d.className="on";r.appendChild(d)});
   rec.appendChild(r)});
  $("wbTot").textContent=dur(total());const c=credit();$("wbCr").textContent=EN()?c+(c===1?" credit":" credits"):c+"점";
 }
 let infoSig="";
 const paint=()=>{const k=S.view+EN();if(k!==infoSig){infoSig=k;paintInfo();paintVote()}paintLive();paintQA();paintProg();if(S.s==="my")paintMy();nudge()};
 const render=()=>{infoSig="";delete spk.dataset.sig;delete vc.dataset.sig;delete off.dataset.sig;delete $("wbProg").dataset.sig;paint();paintVote();paintNotice();paintMy()};

 /* 화면 전환 */
 const showV=v=>{S.v=v;views.forEach(e=>e.classList.toggle("on",e.dataset.v===v))};
 const showS=s=>{S.s=s;wss.forEach(e=>{const on=e.dataset.s===s;e.classList.toggle("on",on);e.hidden=!on});navs.forEach(b=>b.setAttribute("aria-current",String(b.dataset.s===s)));
  if(s==="my"){paintMy();if(S.v==="app")mark(4)}if(s==="prog")paintProg();nudge()};

 /* 프로그램으로 왔을 때 다음 할 일 안내 */
 const progHint=()=>{if(S.v!=="app")return;
  if(S.cur)toast(t("‘시청 중 · 강의장 보기’를 누르시면 보시던 강의장으로 돌아갑니다","Press ‘Watching · open’ to go back to your room"),3600);
  else if(S.exited&&B.querySelector("#wbProg button.go"))toast(t("들으실 세션의 ‘강의장 입장하기’를 눌러 주세요","Press ‘Enter room’ for the session you want"),3600);
  else if(S.exited&&B.querySelector("#wbProg button.nx"))toast(t("‘입장해 보기’를 누르시면 다음 세션을 이어서 체험하실 수 있습니다","Press ‘Try’ to continue with the next session"),3600)};

 /* 동작 */
 /* 강의장 첫 입장 전 안내: 세션별 입장·퇴장, 시청 환경, 저작권에 동의해야 입장 */
 const caution=fn=>openPop(t("강의 시청 전 안내","Before you watch"),'<ol class="wbcau">'+
  [[t("세션별 입장·퇴장 기록","Entry and exit for each session"),t("평점은 세션마다 기록한 입장·퇴장 시각으로 시청 시간을 합산해 인정됩니다. 세션이 끝나면 퇴장 버튼을 눌러 주세요.","Credits are based on the viewing time recorded from your entry and exit in each session. Please press Leave when a session ends.")],
   [t("시청 환경","Viewing environment"),t("PC와 모바일 모두 시청하실 수 있으며, 크롬·엣지·사파리 최신 버전을 권장합니다.","You can watch on PC or mobile. The latest Chrome, Edge or Safari is recommended.")],
   [t("저작권 안내","Copyright"),t("강의 영상과 자료는 녹화·캡처하거나 외부로 배포하실 수 없습니다.","Lecture videos and materials may not be recorded, captured or shared.")]]
  .map(x=>"<li><b>"+esc(x[0])+"</b><p>"+esc(x[1])+"</p></li>").join("")+'</ol><label class="wbagree"><input type="checkbox" id="wbAg"><span>'+esc(t("위 안내를 확인했으며 동의합니다","I have read and agree to the above"))+"</span></label>",
  {cls:"cau",acts:[[t("취소","Cancel"),"",closePop],[t("동의하고 입장하기","Agree and enter"),"pri",()=>{S.agreed=true;closePop();fn()},1]],
   init:c=>{const ck=c.querySelector("#wbAg"),go=c.querySelector(".wbp-a .pri");ck.addEventListener("change",()=>{go.disabled=!ck.checked;c.classList.toggle("ok",ck.checked)})}});
 const goRoom=k=>{if(!S.agreed)return caution(()=>goRoom(k));const x=SK(k);if(enter(k)){paint();toast(t(x.n+" 강의장에 입장했습니다 · 입장 "+hm(S.clk)+" 기록","Entered "+x.n+" · entry "+hm(S.clk)+" recorded"))}showS("room")};
 const exitNow=()=>{const g=leave();if(!g)return;mark();paint();const x=SK(g.k);
  toast(t(x.n+" 퇴장 "+hm(g.out)+" 기록 · 시청 "+dur(g.out-g.in),x.n+" exit at "+hm(g.out)+" recorded · "+dur(g.out-g.in)+" watched"))};
 /* 체험용: 다음 세션 시작 시각으로 시계를 옮겨 바로 입장 */
 const jump=k=>{const x=SK(k);if(!x)return;if(!S.agreed)return caution(()=>jump(k));if(S.cur)leave();S.clk=x.a;enter(k);paint();showS("room");
  toast(t("체험을 위해 "+hm(x.a)+" 시점으로 이동했습니다 · "+x.n+" 입장 "+hm(x.a)+" 기록","Moved to "+hm(x.a)+" for this demo · "+x.n+" entry "+hm(x.a)+" recorded"))};
 /* 룸 이동: 보고 있던 세션은 퇴장으로 자동 기록하고 새 룸에 입장(이동 전 확인) */
 const moveRoom=x=>{const g=S.cur?leave():null;enter(x.k);paint();showS("room");
  toast(g?t(SK(g.k).n+" 퇴장 "+hm(g.out)+" · "+x.n+" 입장 "+hm(S.clk)+" 기록",SK(g.k).n+" exit "+hm(g.out)+" · "+x.n+" entry "+hm(S.clk)+" recorded"):t(x.n+" 강의장에 입장했습니다 · 입장 "+hm(S.clk)+" 기록","Entered "+x.n+" · entry "+hm(S.clk)+" recorded"))};
 const setRoom=r=>{const c=S.cur&&SK(S.cur);if(c&&c.room===r)return;
  const x=SES.find(y=>y.room===r&&state(y)==="live");
  if(!x){toast(t(ROOM[r][0]+"에서 지금 진행 중인 세션이 없습니다","No session is live in "+ROOM[r][1]+" right now"));return}
  if(!S.agreed)return caution(()=>moveRoom(x));
  if(!c)return moveRoom(x);
  openPop(t("강의장을 이동하시겠습니까?","Move to another room?"),"<p>"+esc(t(ROOM[r][0]+" · "+x.n+" 세션으로 이동합니다. 지금 보고 계신 "+c.n+"의 퇴장은 "+hm(S.clk)+"로 자동 기록됩니다.","You will move to "+x.n+" in "+ROOM[r][1]+". Your exit from "+c.n+" will be recorded automatically at "+hm(S.clk)+"."))+"</p>",
   {acts:[[t("취소","Cancel"),"",closePop],[t("이동하기","Move"),"pri",()=>{closePop();moveRoom(x)}]]})};
 const startVote=()=>{if(S.vote||S.voted||S.v!=="app"||S.cur!==VOTE.k)return;S.voted=true;S.vote=1;S.vph="start";S.vcnt=5;S.vN=0;S.vSel=-1;S.vLeft=VT;
  if(!(document.activeElement===q&&q.value.trim()))tab(vtab);paintVote();paintQA();mark();
  toast(t("운영자가 보팅을 준비합니다 · 송출 화면에 보팅 아이패드 화면이 나옵니다","The operator is setting up a vote · the voting iPad is now on the broadcast"),3200);
  later(()=>{if(S.vote!==1)return;S.vph="count";S.vcnt=RM?1:5;paintVote();
   const step=()=>{if(S.vote!==1||S.vph!=="count")return;if(S.vcnt<=1){openVote();return}S.vcnt--;paintVote();later(step,1000)};later(step,1000)},1400)};
 const openVote=()=>{if(S.vote!==1)return;S.vph="open";S.vLeft=VT;paintVote();nudge();toast(t("보팅이 시작되었습니다 · 보팅 탭에서 번호를 눌러 주세요","Voting is open · tap a number in the Voting tab"),3600)};
 const closeVote=()=>{if(S.vote!==1)return;S.vote=2;S.vph="";S.vRes=true;S.vN=VOTE.n;paintVote();later(()=>{S.vRes=false;paintCast();paintQA();nudge()},7000);
  toast(t("운영자가 보팅을 마감했습니다 · 결과가 송출 화면에 공개됩니다","The operator closed the vote · results are on the broadcast"))};
 const answer=k=>{if(S.vote!==1||S.vph!=="open")return;const first=S.vSel<0;S.vSel=k;if(first){S.vLeft=Math.min(S.vLeft,6);mark(2)}paintVote();
  const nb=$("wbVo").children[k];if(nb)nb.focus({preventScroll:true});
  toast(first?t((k+1)+"번 응답이 전송되었습니다 · 결과는 마감 후 송출 화면에 공개됩니다","Answer "+(k+1)+" sent · results appear on the broadcast after closing"):t((k+1)+"번으로 응답을 바꾸셨습니다","Answer changed to "+(k+1)))};
 const send=()=>{if(S.v!=="app")return;
  if(!S.cur){toast(t("세션에 입장한 뒤 질문을 보내실 수 있습니다","Enter a session to send a question"));return}
  const x=SK(S.cur);let v=(q.value||"").trim();if(!v)v=t(x.X[0],x.X[1]);if(v.length>200)v=v.slice(0,200);
  const o={txt:v,at:S.clk,st:1,k:S.cur,sp:spk.value},first=!S.qs.some(y=>y.k===o.k&&y.st===2);S.qs.push(o);q.value="";mark(2);paintQA();
  toast(t(x.n+" 좌장 아이패드로 질문을 보냈습니다","Question sent to the "+x.n+" chair's iPad"));
  if(first)later(()=>{if(S.qs.indexOf(o)<0)return;o.st=2;paintQA();toast(t("좌장이 내 질문을 골랐습니다 · 송출 화면에 크게 나옵니다","The chair picked your question · it is now large on the broadcast"));if(o.k==="s2")later(startVote,2600)},3200)};

 /* 이벤트 연결 */
 /* 로그인 방식: 면허번호 / 면허번호가 없는 경우(성함+휴대폰 뒤 4자리) */
 $("wbLf").addEventListener("click",e=>{const b=e.target.closest(".wl-tb button");if(!b)return;const m=b.dataset.m;
  $("wbLf").querySelectorAll(".wl-tb button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  $("wbLf").querySelectorAll("label[data-m]").forEach(l=>l.hidden=l.dataset.m!==m);
  $("wbLf").querySelector(":scope>p").textContent=m==="lic"?"사전등록하신 면허번호로 로그인합니다.":"면허번호가 없는 분은 성함과 휴대폰 번호 뒤 4자리로 로그인합니다."});
 $("wbLf").addEventListener("submit",e=>{e.preventDefault();if(S.v==="app")return;showV("app");showS("prog");mark(0);paint();
  toast(t("로그인되었습니다 · 들으실 세션의 강의장 입장하기를 선택해 주세요","Logged in · choose Enter room for a session"))});
 navs.forEach(b=>b.addEventListener("click",()=>{showS(b.dataset.s);if(b.dataset.s==="prog")progHint()}));
 B.querySelectorAll(".wr-rm button,#wbVrm button").forEach(b=>b.addEventListener("click",()=>setRoom(+b.dataset.r)));
 [...$("wbVo").children].forEach((b,k)=>b.addEventListener("click",()=>answer(k)));
 const tbs=[...B.querySelectorAll(".wr-tb button")],tps=[...B.querySelectorAll(".wr-tp")];
 const tab=b=>{tbs.forEach(x=>x.setAttribute("aria-selected",String(x===b)));tps.forEach(p=>{const on=p.dataset.t===b.dataset.t;p.classList.toggle("on",on);p.hidden=!on})};
 tbs.forEach(b=>b.addEventListener("click",()=>{tab(b);nudge()}));
 $("wbEx").addEventListener("click",()=>{const x=SK(S.cur||S.view);q.value=t(x.X[0],x.X[1]);q.focus()});
 $("wbSend").addEventListener("click",send);
 q.addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();send()}});
 $("wbOut").addEventListener("click",exitNow);
 let popFrom=null,vodT=0;
 const vodStop=()=>{clearInterval(vodT);vodT=0};
 /* 팝업. o = 긴급공지 여부(숫자) 또는 {u 긴급, cls 추가 클래스, acts [[글자, 클래스, 동작, 처음엔 누를 수 없음]], init(카드)} */
 const openPop=(ti,html,o)=>{if(!o||typeof o!=="object")o={u:o};vodStop();popFrom=document.activeElement;
  const c=pop.firstElementChild,T=$("wbPopT"),X=$("wbPopX");T.textContent=ti;T.className=o.u?"u":"";$("wbPopB").innerHTML=html;
  c.className="wbp-c"+(o.cls?" "+o.cls:"")+(o.acts?" act":"");const old=c.querySelector(".wbp-a");if(old)old.remove();
  if(o.acts){const a=document.createElement("div");a.className="wbp-a";o.acts.forEach(x=>{const b=mkB(x[0],x[1],x[2]);b.disabled=!!x[3];a.appendChild(b)});c.insertBefore(a,X)}
  if(o.init)o.init(c);pop.hidden=false;c.scrollTop=0;
  (o.acts?c.querySelector("input,.wbp-a button:not(:disabled)"):X).focus({preventScroll:true});
  const r=c.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)c.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"})};
 const closePop=()=>{vodStop();pop.hidden=true;if(popFrom&&popFrom.focus)popFrom.focus({preventScroll:true})};
 B.querySelectorAll("[data-pop]").forEach(b=>b.addEventListener("click",()=>{
  if(b.dataset.pop==="help")openPop(t("기술지원","Tech support"),"<p>"+esc(t("영상이 보이지 않거나 로그인·출결에 문제가 있으시면 행사 운영사무국 기술지원으로 연락 주세요. 바로 도와드립니다.","If the video does not play, or you have trouble logging in or with attendance, contact the event secretariat's tech support. We will help right away."))+"</p><ul>"+
   [t("먼저 화면을 새로고침해 주세요.","First, refresh the page."),t("크롬·엣지·사파리 최신 버전으로 접속해 주세요.","Use the latest Chrome, Edge or Safari."),t("연락처는 행사 안내 문자와 사이트 하단에 함께 안내됩니다.","Contact details are in the event text message and at the bottom of the site.")].map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul>");
  else if(b.dataset.pop==="notice")openPop(t("[긴급공지] 영상이 끊길 때는 새로고침해 주세요","[Urgent] If the video stops, please refresh"),"<p>"+esc(t("일부 네트워크 환경에서 영상이 잠시 멈출 수 있습니다. 새로고침 후에도 계속되면 FAQ의 기술지원 안내를 확인해 주세요.","The video may pause briefly on some networks. If it continues after refreshing, see the tech support guide in the FAQ."))+"</p><p>"+esc(t("긴급공지는 운영자가 관리자 화면에서 바로 띄우며, 강의장에 접속한 모든 참가자에게 동시에 보입니다.","Organizers post urgent notices from the admin screen, and every attendee in the room sees them at once."))+"</p>",1);
  else openPop("FAQ","<dl>"+[[t("영상이 보이지 않아요","The video does not play"),t("새로고침하거나 크롬·엣지·사파리 최신 버전으로 접속해 주세요.","Refresh, or open the site in the latest Chrome, Edge or Safari.")],
   [t("평점은 어떻게 인정되나요?","How are credits granted?"),t("세션마다 기록한 입장·퇴장 시각으로 시청 시간을 합산하고, 학회 기준에 따라 평점을 인정합니다.","Viewing time is added up from the entry and exit times recorded for each session, and credits follow the society's criteria.")],
   [t("세션이 바뀌면 어떻게 하나요?","What do I do when the session changes?"),t("보시던 세션에서 퇴장하신 뒤, 프로그램에서 다음 세션의 강의장 입장하기를 선택해 주세요. 세션마다 기록이 따로 남습니다.","Leave the session you were watching, then choose Enter room for the next session in the program. Each session keeps its own record.")],
   [t("질문은 어디로 전달되나요?","Where do my questions go?"),t("보내신 질문은 해당 세션 좌장의 아이패드로 바로 전달되고, 좌장이 고른 질문은 좌장 아이패드 화면 그대로 송출 화면에 나옵니다.","Your question goes straight to that session's chair's iPad, and the questions the chair picks appear on the broadcast, shown straight from the chair's iPad.")],
   [t("해결되지 않는 문제는 어디에 문의하나요?","Where can I get more help?"),t("행사 운영사무국 기술지원으로 문의해 주시면 바로 도와드립니다.","Contact the event secretariat's tech support and we will help right away.")]].map(x=>"<dt>"+esc(x[0])+"</dt><dd>"+esc(x[1])+"</dd>").join("")+"</dl>")}));
 $("wbCert").addEventListener("click",()=>openPop(t("참가증","Attendance certificate"),'<div class="wbcert"><small>CERTIFICATE OF ATTENDANCE</small><strong>'+esc(t("참가 확인증","Certificate of Attendance"))+"</strong><table>"+
  [[t("성명","Name"),"홍*동"],[t("소속","Affiliation"),"가*****원"],[t("행사","Event"),"M2community CONGRESS 2026"],[t("일시","Dates"),t("2026년 10월 17일 – 18일","Oct 17–18, 2026")],[t("시청 시간","Viewing time"),dur(total())]].map(r=>"<tr><th>"+esc(r[0])+"</th><td>"+esc(r[1])+"</td></tr>").join("")+
  "</table><p>"+esc(t("실제 사이트에서는 이 화면을 PDF로 저장하거나 바로 인쇄하실 수 있습니다.","On the live site, attendees can save this as a PDF or print it right away."))+"</p></div>"));
 $("wbPopX").addEventListener("click",closePop);
 /* 새로고침: 영상을 잠깐 다시 불러오는 모습 */
 $("wbRf").addEventListener("click",()=>{const vd=$("wbVd");if(vd.classList.contains("rl"))return;vd.classList.add("rl");
  later(()=>{vd.classList.remove("rl");toast(t("영상을 다시 불러왔습니다","Video reloaded"))},900)});
 /* VOD 다시보기: 행사가 끝나면 강의별로 올리는 영상을 팝업으로 재생(체험용 재생 화면) */
 const ms=s=>pad(Math.floor(s/60))+":"+pad(s%60);
 const openVod=k=>{const x=SK(k),L=x.L.filter(l=>l[3]);let i=0,pos=0,play=false;
  openPop(t("VOD 다시보기 · ","VOD replay · ")+x.n,'<div class="wvod"><div class="wvod-v"><div class="wvod-sl"><small></small><b></b><span></span><div class="wr-ch" aria-hidden="true">'+[38,62,48,80,56].map(h=>'<i style="--h:'+h+'%"></i>').join("")+'</div></div>'+
   '<div class="wvod-pip" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="7"/><path d="M6 40c1.5-8 7-12 14-12s12.5 4 14 12z"/></svg></div>'+
   '<button type="button" class="wvod-big" aria-label="'+esc(t("재생","Play"))+'"><i class="ico ico-play" aria-hidden="true"></i></button>'+
   '<div class="wvod-cb"><button type="button" class="wvod-pp"></button><span class="wvod-tm"></span><div class="wvod-pg" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-label="'+esc(t("재생 위치","Seek"))+'"><i></i></div><span class="wvod-hd">HD</span></div></div>'+
   '<div class="wvod-m"><b class="wvod-t"></b><span class="wvod-s"></span><small class="wvod-w"></small><p class="wvod-lh">'+esc(t("이 세션의 강의 "+L.length+"개","Lectures in this session ("+L.length+")"))+'</p><ol class="wvod-l"></ol></div></div>'+
   '<p class="wvod-n">'+esc(t("행사가 끝나면 편집을 마친 영상을 강의별로 올립니다. 체험용 화면이라 실제 영상 대신 재생 화면으로 표시합니다.","After the event, edited videos are posted lecture by lecture. This demo shows the player screen instead of a real video."))+"</p>",
   {cls:"vod",init:c=>{const v=c.querySelector(".wvod-v"),pp=c.querySelector(".wvod-pp"),tm=c.querySelector(".wvod-tm"),pg=c.querySelector(".wvod-pg"),bar=pg.firstChild,ol=c.querySelector(".wvod-l"),q1=s=>c.querySelector(s);
    const len=()=>(L[i][1]-L[i][0])*60;
    const tick=()=>{const n=len();tm.textContent=ms(pos)+" / "+ms(n);bar.style.width=pos/n*100+"%";pg.setAttribute("aria-valuenow",String(Math.round(pos/n*100)));
     v.classList.toggle("play",play);pp.innerHTML='<i class="ico ico-'+(play?"pause":"play")+'" aria-hidden="true"></i>';pp.setAttribute("aria-label",play?t("일시정지","Pause"):t("재생","Play"))};
    const run=p=>{vodStop();play=!!p&&pos<len();if(play)vodT=setInterval(()=>{pos=Math.min(len(),pos+1);if(pos>=len()){play=false;vodStop()}tick()},1000);tick()};
    const draw=()=>{const l=L[i];q1(".wvod-sl small").textContent=x.t;q1(".wvod-sl b").textContent=l[2];q1(".wvod-sl span").textContent=l[3]+" · "+l[4];
     q1(".wvod-t").textContent=l[2];q1(".wvod-s").textContent=l[3]+" · "+l[4];q1(".wvod-w").textContent=x.n+" · "+t(ROOM[x.room][0],ROOM[x.room][1])+" · "+t("10월 17일(토) ","Sat, Oct 17 · ")+hm(l[0]);
     ol.querySelectorAll("button").forEach((b,j)=>{b.classList.toggle("on",j===i);b.setAttribute("aria-current",String(j===i))});tick()};
    L.forEach((l,j)=>{const li=document.createElement("li"),b=document.createElement("button");b.type="button";
     b.innerHTML="<em>"+pad(j+1)+"</em><b>"+esc(l[2])+"</b><small>"+esc(l[3]+" · "+l[4])+"</small><time>"+esc(dur(l[1]-l[0]))+"</time>";
     b.addEventListener("click",()=>{i=j;pos=0;draw();run(true)});li.appendChild(b);ol.appendChild(li)});
    q1(".wvod-big").addEventListener("click",()=>run(true));pp.addEventListener("click",()=>run(!play));
    const seek=f=>{pos=Math.max(0,Math.min(len(),Math.round(f*len())));tick()};
    pg.addEventListener("click",e=>{const r=pg.getBoundingClientRect();seek((e.clientX-r.left)/r.width)});
    pg.addEventListener("keydown",e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;e.preventDefault();seek((pos+(e.key==="ArrowRight"?10:-10))/len())});
    draw()}})};pop.addEventListener("click",e=>{if(e.target===pop)closePop()});
 B.addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden){e.stopPropagation();closePop()}});
 const resetAll=()=>{init();vodStop();q.value="";spk.value="";pop.hidden=true;$("wbVd").classList.remove("rl");showV("login");showS("prog");tab(tbs[0]);mark();render();toast(t("처음 화면으로 돌아왔습니다","Back to the start"))};
 $("wbReset").addEventListener("click",resetAll);
 /* 단계 안내·자동 시연(js/webinar/room-guide.js)이 쓰는 조작 */
 window.__wb={S:()=>S,SK,VOTE,login:()=>{if(S.v!=="app")$("wbLf").requestSubmit()},
  enter:()=>{const b=B.querySelector("#wbProg button.go");if(b)b.click();else showS("prog")},
  agreeOpen:()=>!pop.hidden&&!!pop.querySelector("#wbAg"),
  agree:()=>{const ck=pop.querySelector("#wbAg");if(pop.hidden||!ck)return false;if(!ck.checked){ck.checked=true;ck.dispatchEvent(new Event("change"))}const b=pop.querySelector(".wbp-a .pri");if(b&&!b.disabled)b.click();return true},
  ask:()=>{if(S.s!=="room")showS("room");tab(tbs[0]);q.value="";send()},
  vote:k=>{if(S.s!=="room")showS("room");tab(vtab);answer(k)},
  leave:()=>{if(S.s!=="room")showS("room");exitNow()},
  next:()=>{const b=off.querySelector(".wr-ob .pri")||B.querySelector("#wbProg button.nx");if(b)b.click()},
  my:()=>showS("my"),reset:resetAll};

 /* 시계: 데모가 화면에 보일 때만 6초에 1분씩 흐름. 세션이 끝나면 그 시각으로 퇴장 기록 */
 setInterval(()=>{if(P5.hidden||document.hidden||S.v!=="app")return;tick++;
  if(S.vote===1&&S.vph==="open"){S.vN=Math.min(VOTE.n-3,S.vN+7+Math.floor(Math.random()*9));if(--S.vLeft<=0)closeVote();else paintBadge()}
  if(tick%4===0){S.cnt=Math.max(298,Math.min(330,S.cnt+Math.round((Math.random()-.45)*5)));$("wbCnt").textContent=EN()?"Watching "+S.cnt:"시청 "+S.cnt+"명"}
  if(tick%6===0&&S.clk<END){S.clk++;const g=openSeg(),x=g&&SK(g.k);
   if(x&&S.clk>=x.b){leave(x.b);toast(t(x.n+"가 종료되어 "+hm(x.b)+" 퇴장으로 기록되었습니다",x.n+" has ended · exit recorded at "+hm(x.b)))}
   paint()}},1000);
 /* 한/영 전환 시 다시 그림 */
 let wasEN=EN();new MutationObserver(()=>{if(EN()!==wasEN){wasEN=EN();render()}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
 init();showV("login");showS("prog");mark();render();
}}}
