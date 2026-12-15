/* [퍼블·개발] 이벤트 ④ 룰렛(모바일·현장 DID) ⑤ 스크래치 티켓 ⑥ 버블 — 연동: 경품·응모 API */
{
/* ---------- 이벤트 데모 ④ 룰렛 ⑤ 스크래치 티켓 ⑥ 버블 ----------
   참가자 휴대폰 화면(.ph5)과 버블 이벤트 관리자 화면(.bba). 이름·번호·당첨 결과는 모두 가상입니다. */
const $=id=>document.getElementById(id),R=n=>Math.floor(Math.random()*n),EN=()=>document.documentElement.classList.contains("en");
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ICO=n=>`<i class="ico ico-${n}" aria-hidden="true"></i>`;
/* 모바일에서 데모 탭을 고르면 그 탭이 보이도록 가로 스크롤 */
document.querySelectorAll(".dztabs button").forEach(b=>b.addEventListener("click",()=>{const p=b.parentElement;if(p.scrollWidth>p.clientWidth+4)p.scrollTo({left:b.offsetLeft-(p.clientWidth-b.offsetWidth)/2,behavior:RM?"auto":"smooth"})}));
/* 03 설명 → 데모 바로 가기 */
document.querySelectorAll("#event .wbgo[data-go]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.go,t=$(k+"T"),p=$(k+"P");if(t)t.click();if(p)setTimeout(()=>p.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"}),80)}));

/* ④ 룰렛: 8칸(경품 4·꽝 4). [칸 이름 ko, 칸 이름 en, 경품명(없으면 꽝), 칸 색] */
const SEG=[["커피 쿠폰","Coffee","모바일 커피 쿠폰","#1d5aa6"],["꽝","Miss","","#e9f1fb"],["기념품","Souvenir","학술대회 기념품","#123f7a"],["꽝","Miss","","#e9f1fb"],["상품권 1만원","Gift card","백화점 상품권 1만원","#1d5aa6"],["꽝","Miss","","#e9f1fb"],["무선 이어폰","Earbuds","무선 이어폰","#c8a96a"],["꽝","Miss","","#e9f1fb"]];
/* 룰렛 판 그리기(모바일·현장 DID 공용) */
const rtDraw=W=>{const C=150,r=146,a=360/SEG.length,rad=d=>d*Math.PI/180,P=(ang,rr)=>[C+rr*Math.sin(rad(ang)),C-rr*Math.cos(rad(ang))];
 W.innerHTML=SEG.map((s,i)=>{const a0=i*a,[x0,y0]=P(a0,r),[x1,y1]=P(a0+a,r),gold=s[3]==="#c8a96a",light=s[3]==="#e9f1fb";
  return `<path d="M${C} ${C}L${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${s[3]}" stroke="#fff" stroke-width="2"/><text transform="rotate(${a0+a/2} ${C} ${C}) translate(${C} 20) rotate(90)" fill="${gold?"#0f2f5c":light?"#5d6b80":"#fff"}" dominant-baseline="middle">${EN()?s[1]:s[0]}</text>`}).join("")+`<circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="#c8a96a" stroke-width="4"/>`};
/* 멈출 칸 고르기(당첨 50%)와 회전: [칸 번호, 새 각도] */
const rtSpin=(W,rot)=>{const a=360/SEG.length,win=Math.random()<.5,ks=SEG.map((s,i)=>i).filter(i=>win?SEG[i][2]:!SEG[i][2]),k=ks[R(ks.length)];
 const target=-(k*a+a/2)+(Math.random()*16-8),d=((target-rot)%360+360)%360;rot+=360*6+d;W.style.transform=`rotate(${rot}deg)`;return [k,rot]};
(function(){const W=$("rtWheel");if(!W)return;
 const draw=()=>rtDraw(W);
 draw();let rot=0,busy=false,left=1;const go=$("rtGo"),sh=$("rtSh");
 const cnt=()=>{$("rtLeft").textContent=left?"남은 기회 1회":"남은 기회 0회"};
 go.addEventListener("click",()=>{if(busy||left<1)return;busy=true;go.disabled=true;left=0;cnt();
  const [k,nr]=rtSpin(W,rot);rot=nr;
  setTimeout(()=>{busy=false;const s=SEG[k],w=!!s[2];sh.classList.toggle("lose",!w);$("rtIc").innerHTML=ICO(w?"gift":"warn");
   $("rtT").textContent=w?(EN()?"Congratulations!":"축하합니다!"):(EN()?"No prize this time":"아쉽지만 꽝입니다");
   $("rtP").textContent=w?s[2]:"";$("rtN").textContent=w?(EN()?"Your prize has been recorded.":"당첨 내역이 기록되었습니다."):(EN()?"Thank you for taking part.":"참여해 주셔서 감사합니다.");
   sh.classList.add("on")},RM?60:4700)});
 $("rtRe").addEventListener("click",()=>{sh.classList.remove("on");left=1;cnt();go.disabled=false});
 let en=EN();new MutationObserver(()=>{if(EN()!==en){en=EN();draw()}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
})();

/* ④-2 현장 DID 룰렛: 명찰 스캔으로 본인 확인 → 1인 1회 룰렛 → 관리자 기록·경품 데스크 수령 체크
   BD 가상 명찰 [이름, 소속] · log {i 명찰, at 시각(분), k 칸(null이면 중복 시도), got 수령 시각} */
(function(){const W=$("rtdWheel");if(!W)return;
 const pane=$("dzp4"),ms=[...pane.querySelectorAll(".rtm button")];
 ms.forEach(b=>b.addEventListener("click",()=>{ms.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));pane.querySelectorAll("[data-rm]").forEach(e=>e.hidden=e.dataset.rm!==b.dataset.m)}));
 const BD=[["홍*동","가*****원"],["김*수","나**병원"],["이*진","다**의원"]];
 const PEN={"모바일 커피 쿠폰":"Mobile coffee coupon","학술대회 기념품":"Congress souvenir","백화점 상품권 1만원":"KRW 10,000 gift card","무선 이어폰":"Wireless earbuds"};
 const T=(ko,en)=>EN()?en:ko,hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
 const prize=k=>SEG[k][2]?T(SEG[k][2],PEN[SEG[k][2]]):T("꽝","No prize");
 const scr=$("rtdScr"),go=$("rtdGo"),bd=$("rtdBd"),tb=$("rtdLog"),pp=$("rtdP");
 let rot=0,busy=false,cur=-1,clk=842,log=[],idleT=0,last=null;
 /* DID 안내 문구: 상태(st)마다 아이콘·제목·설명. 언어가 바뀌면 마지막 화면을 다시 그림 */
 const show=f=>{last=f;f();pp.classList.remove("chg");void pp.offsetWidth;pp.classList.add("chg")};
 const say=(st,ic,t,m)=>{scr.dataset.st=st;$("rtdI").innerHTML=ICO(ic);$("rtdT").textContent=t;$("rtdM").textContent=m;go.hidden=st!=="ok"};
 const idle=()=>{cur=-1;show(()=>say("idle","qr",T("명찰 QR을 스캐너에 대 주세요","Scan your badge QR"),T("본인 확인 후 룰렛이 열립니다 · 1인 1회 참여","The roulette opens once we confirm it's you · one spin per person")))};
 const paintBd=()=>{bd.innerHTML="";BD.forEach((b,i)=>{const e=document.createElement("button"),done=log.some(g=>g.i===i&&g.k!=null);e.type="button";
   e.className="rtd-b"+(done?" done":"")+(!log.length&&!i?" hint":"");
   e.innerHTML='<span class="rtd-bq">'+ICO("qr")+'</span><span class="rtd-bt"><b>'+b[0]+"</b><small>"+b[1]+"</small></span><em>"+(done?T("참여함","Played"):T("스캔","Scan"))+"</em>";
   e.setAttribute("aria-label",T(b[0]+" 명찰 스캔","Scan badge "+b[0]));e.addEventListener("click",()=>scan(i,e));bd.appendChild(e)})};
 const paintLog=()=>{tb.innerHTML="";
  if(!log.length){tb.innerHTML='<tr class="em"><td colspan="4">'+T("아직 참여 기록이 없습니다","No entries yet")+"</td></tr>";return}
  log.slice().reverse().forEach(g=>{const r=document.createElement("tr"),b=BD[g.i],win=g.k!=null&&!!SEG[g.k][2];if(g.k==null)r.className="dup";
   r.innerHTML="<td>"+hm(g.at)+"</td><td>"+b[0]+" · "+b[1]+"</td><td>"+(g.k==null?T("중복 참여 차단","Duplicate blocked"):win?'<b class="w">'+prize(g.k)+"</b>":prize(g.k))+"</td><td></td>";
   const c=r.lastChild;
   if(!win)c.textContent="–";
   else if(g.got)c.innerHTML='<span class="ok">'+ICO("check")+T("수령 완료 ","Received ")+hm(g.got)+"</span>";
   else{const x=document.createElement("button");x.type="button";x.className="rtd-rc";x.innerHTML=ICO("scan")+"<span></span>";x.lastChild.textContent=T("명찰 스캔 · 수령 체크","Scan badge · mark received");
    x.addEventListener("click",()=>{g.got=++clk;paintLog()});c.appendChild(x)}
   tb.appendChild(r)})};
 function scan(i,e){if(busy)return;clearTimeout(idleT);clk++;const b=BD[i],prev=log.find(g=>g.i===i&&g.k!=null);
  e.classList.remove("beep");void e.offsetWidth;e.classList.add("beep");
  if(prev){log.push({i,at:clk,k:null});paintLog();paintBd();
   show(()=>say("dup","warn",T("이미 참여하신 명찰입니다","This badge has already played"),T(b[0]+" 님 · "+hm(prev.at)+" 참여 · "+prize(prev.k),b[0]+" · played at "+hm(prev.at)+" · "+prize(prev.k))));
   idleT=setTimeout(idle,5200);return}
  cur=i;paintBd();go.disabled=false;
  show(()=>say("ok","check",T(b[0]+" 님, 확인되었습니다",b[0]+", you're confirmed"),T(b[1]+" · 아래 버튼을 눌러 룰렛을 돌려 주세요",b[1]+" · press the button below to spin")));
  go.focus({preventScroll:true})}
 go.addEventListener("click",()=>{if(busy||cur<0)return;busy=true;go.disabled=true;const i=cur,[k,nr]=rtSpin(W,rot);rot=nr;
  show(()=>say("spin","roulette",T("룰렛이 돌아가고 있습니다","Spinning"),T(BD[i][0]+" 님 참여 중",BD[i][0]+" is playing")));
  setTimeout(()=>{busy=false;cur=-1;log.push({i,at:clk,k});paintLog();paintBd();const w=!!SEG[k][2];
   show(()=>w?say("win","gift",T("축하합니다! "+prize(k),"Congratulations! "+prize(k)),T("당첨 내역이 기록되었습니다. 경품 데스크에서 명찰을 스캔하시면 바로 받으실 수 있습니다.","Your prize is recorded. Scan your badge at the prize desk to collect it."))
    :say("lose","warn",T("아쉽지만 꽝입니다","No prize this time"),T("참여해 주셔서 감사합니다.","Thank you for taking part.")));
   idleT=setTimeout(idle,7000)},RM?60:4700)});
 $("rtdRe").addEventListener("click",()=>{if(busy)return;clearTimeout(idleT);log=[];clk=842;paintLog();paintBd();idle()});
 rtDraw(W);idle();paintBd();paintLog();
 let en=EN();new MutationObserver(()=>{if(EN()!==en){en=EN();rtDraw(W);paintBd();paintLog();if(last)last()}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
})();

/* ⑤ 스크래치 티켓: 캔버스 은박을 지우면(55% 이상) 아래 결과가 드러납니다. [경품명, 아이콘] */
(function(){const cv=$("ltCv");if(!cv)return;const ctx=cv.getContext("2d"),PR=[["모바일 커피 쿠폰","cup"]],hd=$("ltHand");let hT=0,autoOn=false;
 const hand=(x,y)=>{hd.style.left=x+"px";hd.style.top=y+"px";hd.classList.add("on")};const hide=()=>{hd.classList.remove("on","hint","auto")};
 function hint(){if(done||RM||!W)return;hand(W*.3,H*.74);hd.classList.add("hint");clearTimeout(hT);hT=setTimeout(()=>{if(hd.classList.contains("hint"))hide()},4300)}
 const stopHint=()=>{if(hd.classList.contains("hint")){clearTimeout(hT);hide()}};
 let res=null,done=false,drawing=false,last=null,moves=0,inited=false,W=0,H=0;
 function foil(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const dpr=Math.min(2,devicePixelRatio||1);W=w;H=h;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalCompositeOperation="source-over";
  ctx.fillStyle="#cfd5de";ctx.fillRect(0,0,w,h);ctx.strokeStyle="rgba(255,255,255,.5)";ctx.lineWidth=7;for(let x=-h;x<w+h;x+=24){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+h,h);ctx.stroke()}
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="#4f5d72";ctx.font="800 15px Pretendard,'Noto Sans KR',sans-serif";ctx.fillText(EN()?"SCRATCH HERE":"여기를 긁어 보세요",w/2,h/2-9);
  ctx.fillStyle="#6b7789";ctx.font="600 11px Pretendard,'Noto Sans KR',sans-serif";ctx.fillText(EN()?"Rub with your finger or mouse":"손가락이나 마우스로 문질러 주세요",w/2,h/2+12);inited=true}
 function ticket(){res=(window.__ltAdm&&window.__ltAdm.left()<=0)?null:(Math.random()<.45?PR[0]:null);hide();$("ltS").classList.remove("ltdone");done=false;moves=0;$("ltNo").textContent="No. 2026-"+String(R(90000)+10000);
  const rs=$("ltRs");rs.className="lt-rs"+(res?" win":"");rs.innerHTML=res?`${ICO(res[1])}<b>${EN()?"WINNER":"당첨"}</b><span>${res[0]}</span>`:`<b>${EN()?"NO PRIZE":"꽝"}</b><small>${EN()?"Better luck next time":"다음 기회에 다시 만나요"}</small>`;
  $("ltMsg").classList.remove("on");$("ltNew").hidden=true;$("ltAuto").hidden=false;$("ltLeft").textContent="보유 티켓 1매";cv.classList.remove("off");inited=false;foil();if(inited)setTimeout(hint,350)}
 new ResizeObserver(()=>{if(!inited&&cv.clientWidth)foil()}).observe(cv);
 const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 function scratch(x,y){ctx.globalCompositeOperation="destination-out";ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=44;ctx.beginPath();ctx.moveTo(last?last[0]:x-.1,last?last[1]:y);ctx.lineTo(x,y);ctx.stroke();last=[x,y]}
 function ratio(){const d=ctx.getImageData(0,0,cv.width,cv.height).data;let c=0,t=0;for(let i=3;i<d.length;i+=28){t++;if(!d[i])c++}return t?c/t:0}
 function reveal(){if(done)return;done=true;cv.classList.add("off");$("ltS").classList.add("ltdone");if(!autoOn)hide();$("ltLeft").textContent="보유 티켓 0매";const m=$("ltMsg");m.textContent=res?(EN()?"Your prize has been recorded.":"당첨 내역이 기록되었습니다."):(EN()?"Thank you for taking part.":"참여해 주셔서 감사합니다.");m.classList.add("on");$("ltAuto").hidden=true;$("ltNew").hidden=false;document.dispatchEvent(new CustomEvent("lt:reveal",{detail:{win:!!res}}))}
 const fine=e=>e.pointerType!=="touch";
 cv.addEventListener("pointerdown",e=>{if(done||autoOn)return;stopHint();drawing=true;last=null;cv.setPointerCapture(e.pointerId);const[x,y]=pos(e);if(fine(e))hand(x,y);scratch(x,y)});
 cv.addEventListener("pointermove",e=>{if(done||autoOn)return;const[x,y]=pos(e);if(fine(e)&&!hd.classList.contains("hint"))hand(x,y);if(!drawing)return;scratch(x,y);if(++moves%4===0&&ratio()>.4)reveal()});
 cv.addEventListener("pointerleave",()=>{if(!drawing&&!autoOn&&!hd.classList.contains("hint"))hide()});
 const up=e=>{if(!drawing)return;drawing=false;last=null;if(!done&&ratio()>.4)reveal();if(done||(e&&!fine(e)))hide()};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 $("ltAuto").addEventListener("click",()=>{if(done||!inited||autoOn)return;stopHint();autoOn=true;$("ltAuto").disabled=true;const pts=[];[.26,.52,.76].forEach((r,row)=>{for(let k=0;k<13;k++){const t=k/12;pts.push([W*(.06+.88*(row%2?1-t:t)),H*(r+Math.sin(k*1.1)*.05)])}});last=null;let i=0;hd.classList.remove("auto");hand(pts[0][0],pts[0][1]);hd.classList.add("auto");
  const iv=setInterval(()=>{const p=pts[i++];if(!p){clearInterval(iv);autoOn=false;$("ltAuto").disabled=false;reveal();setTimeout(hide,250);return}hand(p[0],p[1]);if(i===1)last=null;scratch(p[0],p[1])},RM?1:48)});
 $("ltNew").addEventListener("click",ticket);
 $("ltGo").addEventListener("click",()=>{$("ltIn").classList.remove("on");$("ltS").classList.add("on");if(!inited)foil();setTimeout(hint,250)});
 $("ltX").addEventListener("click",()=>$("ltIn").classList.add("min"));
 $("ltRe").addEventListener("click",()=>$("ltIn").classList.remove("min"));
 ticket();
 let en=EN();new MutationObserver(()=>{if(EN()!==en){en=EN();if(!done){inited=false;foil()}}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
})();

/* ⑤-2 관리자 응모 현황: 탭이 보이는 동안 가상 참가자의 응모가 실시간으로 쌓이고, 내 티켓 결과(lt:reveal)는 '나' 표시와 함께 맨 위에 기록됩니다. 경품 50개가 소진되면 이후 티켓은 모두 꽝. */
(function(){const L=$("ltLog");if(!L)return;
 const SN="김이박최정강조윤장임한오서신권황안송류홍".split(""),GN=["민준","서연","지훈","유진","하늘","도윤","서아","우진","채원","지민","예린","동현","나래","현우","수빈","태윤"],mk=x=>x[0]+"*"+x.slice(2);
 const CAT=[["전문의","Specialist"],["전공의","Resident"],["간호사","Nurse"],["기타","Other"]],ELIG=642,PRIZE=50,BASE={n:418,w:31};
 let n=0,w=0,rows=[],t0=0,tm=null,me=null;
 const clock=()=>{const s=Math.floor((Date.now()-(t0||Date.now()))/1000)+38*60;return "17:"+String(Math.floor(s/60)).padStart(2,"0")};
 const tick=id=>{const el=$(id);el.classList.remove("tick");void el.offsetWidth;el.classList.add("tick")};
 function paint(bump){const out=w>=PRIZE,st=$("ltSt");$("ltKn").textContent=n;$("ltKw").textContent=w;$("ltKr").textContent=PRIZE-w;$("ltKp").textContent=Math.round(n/ELIG*100);$("ltBar").style.width=Math.min(100,n/ELIG*100)+"%";
  st.dataset.s=out?"end":"on";st.textContent=out?(EN()?"All prizes gone":"경품 소진"):(EN()?"Live":"진행 중");(bump||[]).forEach(tick);
  L.innerHTML=rows.length?rows.map(r=>`<tr${r.me?' class="me"':""}><td>${r.t}</td><td>${r.n}${r.me?`<em>${EN()?"me":"나"}</em>`:""}</td><td>${EN()?r.c[1]:r.c[0]}</td><td>${r.w?`<span class="w">${ICO("gift")}${EN()?"Won":"당첨"}<span class="lta-pn">${EN()?" · Mobile coffee coupon":" · 모바일 커피 쿠폰"}</span></span>`:`<span class="x">${EN()?"No prize":"꽝"}</span>`}</td></tr>`).join(""):`<tr class="em"><td colspan="4">${EN()?"No entries yet.":"아직 응모 기록이 없습니다."}</td></tr>`}
 function add(r){rows.unshift(r);if(rows.length>40)rows.pop();n++;if(r.w)w++;paint(r.w?["ltKn","ltKw","ltKr"]:["ltKn"])}
 const other=()=>{if(n<ELIG)add({t:clock(),n:mk(SN[R(SN.length)]+GN[R(GN.length)]),c:CAT[R(CAT.length)],w:w<PRIZE&&Math.random()<.12})};
 function seed(){n=BASE.n;w=BASE.w;me=null;rows=[];for(let i=0;i<6;i++)rows.push({t:"17:"+(37-(i>>1)),n:mk(SN[R(SN.length)]+GN[R(GN.length)]),c:CAT[R(CAT.length)],w:i===2});paint()}
 function loop(){tm=setTimeout(()=>{other();loop()},RM?1500:2800+R(2400))}
 const start=()=>{if(tm)return;t0=t0||Date.now();loop()},stop=()=>{clearTimeout(tm);tm=null};
 new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?start():stop()),{threshold:.15}).observe(L.closest(".bba"));
 document.addEventListener("lt:reveal",e=>{if(me){rows=rows.filter(r=>r!==me);n--;if(me.w)w--}me={t:clock(),n:"홍*동",c:CAT[0],w:!!e.detail.win,me:true};add(me);L.closest(".lta-tw").scrollTop=0});
 $("ltRe2").addEventListener("click",()=>{seed();if(!$("ltNew").hidden)$("ltNew").click()});
 window.__ltAdm={left:()=>PRIZE-w};
 let en=EN();new MutationObserver(()=>{if(EN()!==en){en=EN();paint()}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
 seed();
})();

/* ⑥ 버블: 관리자가 노출을 켜면 참가자 메인 화면에 버블이 떠오르고, 누른 순서대로 선착순 당첨. 다른 참가자의 당첨은 가상으로 함께 쌓입니다. */
(function(){const ly=$("bbLy");if(!ly)return;const sw=$("bbSw"),st=$("bbSt"),L=$("bbL"),sh=$("bbSh"),ph=ly.closest(".ph5");
 const SN="김이박최정강조윤장임한오서신권황안송류홍".split(""),GN=["민준","서연","지훈","유진","하늘","도윤","서아","우진","채원","지민","예린","동현","나래","현우","수빈","태윤"],mk=x=>x[0]+"*"+x.slice(2);
 let on=false,quota=5,win=[],me=false,spawn=null,others=null,t0=0;
 const clock=()=>{const s=Math.floor((Date.now()-t0)/1000);return "14:"+String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
 function paint(){quota=+$("bbQs").value;const full=win.length>=quota;$("bbQ").textContent=quota;$("bbN").textContent=win.length;$("bbBar").style.width=Math.min(100,win.length/quota*100)+"%";
  L.innerHTML=win.length?win.map((w,i)=>`<li${w.me?' class="me"':""}><b>${i+1}. ${w.n}${w.me?`<em>${EN()?"me":"나"}</em>`:""}</b><span>${w.t}</span></li>`).join(""):`<li class="e">${EN()?"No winners yet.":"아직 당첨자가 없습니다."}</li>`;
  st.dataset.s=full?"end":on?"on":"wait";st.textContent=full?(EN()?"Closed":"마감"):on?(EN()?"Live":"진행 중"):(EN()?"Waiting":"대기 중");
  sw.setAttribute("aria-checked",on);sw.querySelector("span").textContent=on?"ON":"OFF";sw.disabled=full;
  $("bbSwT").textContent=full?(EN()?"All first-come prizes are gone, so bubbles were turned off automatically.":"선착순 인원이 모두 차서 버블 노출이 자동으로 꺼졌습니다."):on?(EN()?"Bubbles are floating on participants' main screens.":"참가자 메인 화면에 버블이 떠오르고 있습니다."):(EN()?"Off. Turn it on and bubbles appear on participants' main screens.":"꺼져 있습니다. 켜면 참가자 메인 화면에 버블이 떠오릅니다.")}
 function toast(t){const e=document.createElement("div");e.className="toast";e.innerHTML=`${ICO("warn")}<span>${t}</span>`;ph.querySelector(".bb").appendChild(e);setTimeout(()=>e.remove(),2400)}
 function bubble(){if(!on||me||ly.children.length>=6)return;const b=document.createElement("button");b.type="button";b.className="bb-b";const s=46+R(26);b.style.cssText=`--s:${s}px;left:${6+R(70)}%;--d:${(RM?.3:6.5+Math.random()*3).toFixed(1)}s`;
  b.innerHTML=`<span class="bb-c">${ICO("gift")}TAP</span>`;b.setAttribute("aria-label",EN()?"Event bubble":"이벤트 버블");
  b.addEventListener("animationend",e=>{if(e.target===b)b.remove()});b.addEventListener("click",()=>tap(b));ly.appendChild(b)}
 const clear=()=>{[...ly.children].forEach(b=>b.remove())};
 function stop(){const was=on;on=false;clearInterval(spawn);clearInterval(others);spawn=others=null;clear();paint();if(was&&win.length>=quota&&!me)toast(EN()?"All first-come prizes are gone.":"선착순 마감되었습니다.")}
 function addOther(){if(win.length>=quota)return;win.push({n:mk(SN[R(SN.length)]+GN[R(GN.length)]),t:clock()});paint();if(win.length>=quota)stop()}
 function tap(b){if(b.classList.contains("pop")||me)return;b.classList.add("pop");const full=win.length>=quota;
  if(!full){me=true;win.push({n:"홍*동",t:clock(),me:true});paint();if(win.length>=quota)stop();else clear()}
  setTimeout(()=>{sh.classList.toggle("lose",full);$("bbIc").innerHTML=ICO(full?"warn":"gift");const k=win.findIndex(w=>w.me)+1;
   $("bbT").textContent=full?(EN()?"Sorry, all prizes are gone":"아쉽습니다, 선착순 마감"):(EN()?`You are winner no. ${k}!`:`선착순 ${k}번째로 당첨되셨습니다!`);
   $("bbP").textContent=full?"":"모바일 커피 쿠폰";$("bbNt").textContent=full?(EN()?"Please wait for the next bubble event.":"다음 버블 이벤트를 기다려 주세요."):(EN()?"Your prize has been recorded.":"당첨 내역이 기록되었습니다.");sh.classList.add("on")},RM?0:280)}
 sw.addEventListener("click",()=>{if(on){stop();return}if(win.length>=quota)return;on=true;t0=t0||Date.now();paint();bubble();spawn=setInterval(bubble,RM?400:1100);others=setInterval(addOther,RM?700:2600+R(1200));
  if(matchMedia("(max-width:760px)").matches)ph.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"})});
 $("bbQs").addEventListener("change",paint);
 $("bbX").addEventListener("click",()=>sh.classList.remove("on"));
 $("bbRe").addEventListener("click",()=>{stop();win=[];me=false;t0=0;sh.classList.remove("on");paint()});
 document.querySelectorAll(".dztabs button").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.p!=="dzp6"&&on)stop()}));
 paint();
 let en=EN();new MutationObserver(()=>{if(EN()!==en){en=EN();paint()}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
})();
}
