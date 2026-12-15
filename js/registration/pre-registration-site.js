/* [퍼블] 사전등록 사이트 데모(PC·모바일) */
{
const $=id=>document.getElementById(id);
const won=n=>n.toLocaleString("ko-KR")+"원";
document.querySelectorAll(".rgtabs button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".rgtabs button").forEach(x=>x.setAttribute("aria-pressed",x===b));document.querySelectorAll(".rgpane").forEach(p=>p.classList.toggle("on",p.id===b.dataset.p))}));
/* ---------- 사전등록 사이트 ---------- */
const mk=x=>{x=String(x).trim();return x.length<=1?x:x.length==2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1]};
const TP=["전문의","전공의","간호사","의료기사","기타"],FEE=[50000,20000,20000,20000,20000];
const DB=[{no:"R27-0118",nm:"홍길동",ph:"01012345678",org:"가람내과의원",tp:0,at:"오프라인 (현장 참석)",paid:true,date:"2026-09-03"},{no:"R27-0163",nm:"정민준",ph:"01098765432",org:"다온병원",tp:0,at:"오프라인 (현장 참석)",paid:true,date:"2026-09-21"},{no:"R27-0207",nm:"오지안",ph:"01055512345",org:"하람정형외과",tp:1,at:"오프라인 (현장 참석)",paid:false,date:"2026-10-02"}];
let seq=241;
const B=$("rsB");
function view(v,s){B.querySelectorAll(".rs-v").forEach(x=>x.classList.toggle("on",x.dataset.v===v));
 $("rsNav").querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",b.dataset.v===v&&(!b.dataset.s||b.dataset.s===(s==="form"||s==="done"?"guide":s))));
 if(v==="reg")sub(s||"guide");B.scrollTop=0}
function sub(s){B.querySelectorAll(".rs-s").forEach(x=>x.hidden=x.dataset.s!==s);
 const k=s==="done"?"form":s;$("rsSt").querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",b.dataset.s===k));
 $("rsTitle").textContent={guide:"사전등록",form:"사전등록",done:"사전등록",search:"사전등록 조회 · 영수증 · 참가확인증"}[s]}
B.addEventListener("click",e=>{const b=e.target.closest("[data-v],[data-s]");if(!b||b.tagName==="DIV"||b.classList.contains("rs-s"))return;
 if(b.dataset.v)view(b.dataset.v,b.dataset.s);else{sub(b.dataset.s);B.scrollTop=0}});
const F=$("rsForm");
F.tp.addEventListener("change",()=>{$("rsFee").textContent=F.tp.value===""?"구분을 선택하면 표시됩니다.":won(FEE[+F.tp.value])+" (사전등록가)"});
const phone=f=>(f.p1.value+f.p2.value+f.p3.value).replace(/\D/g,"");
F.addEventListener("submit",e=>{e.preventDefault();const m=$("rsMsg");
 const at=F.querySelector("[name=at]:checked");
 const miss=[[!F.nm.value.trim(),"이름"],[phone(F).length<10,"휴대폰 번호"],[!/^\S+@\S+\.\S+$/.test(F.em.value),"이메일"],[!F.org.value.trim(),"소속"],[F.tp.value==="","구분"],[!at,"참석구분"],[!F.ag.checked,"개인정보 수집 동의"]].find(x=>x[0]);
 if(miss){m.textContent=miss[1]+" 항목을 확인해 주세요.";return}m.textContent="";
 const r={no:"R27-0"+(seq++),nm:F.nm.value.trim(),ph:phone(F),org:F.org.value.trim(),tp:+F.tp.value,at:at.value,paid:false,date:"2026-09-14"};DB.push(r);
 $("rsDone").innerHTML=`<div class="ok">✓</div><b style="font-size:18px">사전등록이 완료되었습니다.</b><p style="margin:6px 0">등록번호 <b>${r.no}</b> · ${mk(r.nm)} · ${TP[r.tp]} · ${r.at}</p><p style="margin:0">등록비 <b style="color:#e0343c">${won(FEE[r.tp])}</b>을 등록자명으로 입금해 주세요.</p>
 <div class="rs-mail"><i class="ico ico-mail"></i> <b>${F.em.value}</b> 로 등록 안내 메일이 발송되었습니다.<br><i class="ico ico-mobile"></i> 행사 전날 오후와 당일 오전, 입장용 QR이 문자로 발송됩니다.</div><button type="button" class="rs-go" id="rsToS">등록 조회 · 영수증 출력하기</button>`;
 $("rsToS").onclick=()=>{const S=$("rsSearch");S.nm.value=r.nm;S.p2.value=r.ph.slice(3,-4);S.p3.value=r.ph.slice(-4);sub("search");show(r.nm,r.ph);B.scrollTop=0};
 F.reset();$("rsFee").textContent="구분을 선택하면 표시됩니다.";sub("done");B.scrollTop=0});
function show(nm,ph){const hit=DB.filter(r=>r.nm===nm&&r.ph===ph),o=$("rsRes");
 if(!hit.length){o.innerHTML='<div class="rs-box">조회된 등록 내역이 없습니다. 이름과 휴대폰 번호를 다시 확인해 주세요.</div>';return}
 o.innerHTML=`<table class="rs-t"><tr><th>등록번호</th><th>이름</th><th>구분</th><th>참석</th><th>등록비</th><th>결제</th><th></th></tr>${hit.map(r=>`<tr><td>${r.no}</td><td>${mk(r.nm)}</td><td>${TP[r.tp]}</td><td>${r.at.replace(" (현장 참석)","")}</td><td>${won(FEE[r.tp])}</td><td><span class="rs-pay ${r.paid?"y":"n"}">${r.paid?"입금완료":"미입금"}</span></td><td>${r.paid?"":`<button type="button" class="rs-sm" data-pay="${r.no}">입금 확인 (관리자)</button>`}<button type="button" class="rs-sm" data-rc="${r.no}" ${r.paid?"":"disabled"}>영수증 출력</button><button type="button" class="rs-sm ct" data-ct="${r.no}" ${r.paid?"":"disabled"}>참가확인증</button></td></tr>`).join("")}</table><p style="font-size:12px;color:#6b7587;margin:6px 0 0">영수증과 참가확인증은 입금이 확인된 뒤 출력할 수 있습니다.</p>`;
 o.dataset.k=nm+"|"+ph}
const RSAMP=[["윤서아","2345","6789","sa.yoon@mail.example","소망내과의원","118204","0",0],["최우진","3456","7890","wj.choi@mail.example","한빛대학교병원","","1",1],["강예린","4567","8901","yr.kang@mail.example","새봄병원","","2",0]];let rsi=0;
$("rsFill").addEventListener("click",()=>{const x=RSAMP[rsi++%RSAMP.length];F.reset();F.nm.value=x[0];F.p2.value=x[1];F.p3.value=x[2];F.em.value=x[3];F.org.value=x[4];F.lic.value=x[5];F.tp.value=x[6];F.querySelectorAll("[name=at]")[x[7]].checked=true;F.ag.checked=true;$("rsMsg").textContent="";F.tp.dispatchEvent(new Event("change",{bubbles:true}))});
let rsj=0;$("rsSFill").addEventListener("click",()=>{const base=DB.slice(0,3),extra=DB.slice(3),list=extra.length?[...extra.slice(-1),...base]:base,r=list[rsj++%list.length],S=$("rsSearch");S.nm.value=r.nm;S.p2.value=r.ph.slice(3,-4);S.p3.value=r.ph.slice(-4);show(r.nm,r.ph);const o=$("rsRes");B.scrollTop=Math.max(0,o.getBoundingClientRect().top-B.getBoundingClientRect().top+B.scrollTop-120)});
$("rsSearch").addEventListener("submit",e=>{e.preventDefault();const S=e.target;if(!S.nm.value.trim()||phone(S).length<10){$("rsRes").innerHTML='<div class="rs-box">이름과 휴대폰 번호를 입력해 주세요.</div>';return}show(S.nm.value.trim(),phone(S))});
$("rsRes").addEventListener("click",e=>{const p=e.target.closest("[data-pay]"),c=e.target.closest("[data-rc]"),ct=e.target.closest("[data-ct]");
 if(ct){const r=DB.find(x=>x.no===ct.dataset.ct);$("rsRc").firstElementChild.innerHTML=`<div class="rs-ct"><small>No. ${r.no}</small><h6>참 가 확 인 증</h6><dl><dt>성명</dt><dd>${mk(r.nm)}</dd><dt>소속</dt><dd>${mk(r.org)}</dd><dt>구분</dt><dd>${TP[r.tp]}</dd><dt>행사명</dt><dd>M2community CONGRESS 2026</dd><dt>일시</dt><dd>2026년 10월 17일(토)~18일(일)</dd><dt>장소</dt><dd>M2 Convention Center 그랜드홀</dd></dl><p class="cxt">위 사람은 본 학술대회에 참가하였음을 확인합니다.</p><p class="ctd">2026년 10월 18일</p><div class="sg">M2 임상의학회 회장<span>직인</span></div></div><button type="button" class="rs-go" style="padding:8px 30px"><i class="ico ico-print"></i> 인쇄 · 닫기</button>`;B.scrollTop=0;B.scrollLeft=0;B.style.overflow="hidden";$("rsRc").classList.add("on");return}
 if(p){DB.find(r=>r.no===p.dataset.pay).paid=true;const[k1,k2]=$("rsRes").dataset.k.split("|");show(k1,k2)}
 if(c){const r=DB.find(x=>x.no===c.dataset.rc);$("rsRc").firstElementChild.innerHTML=`<h6>영 수 증</h6><dl><dt>등록번호</dt><dd>${r.no}</dd><dt>성명</dt><dd>${mk(r.nm)}</dd><dt>소속</dt><dd>${mk(r.org)}</dd><dt>구분</dt><dd>${TP[r.tp]} · ${r.at}</dd><dt>행사명</dt><dd>M2community CONGRESS 2026</dd><dt>금액</dt><dd>${won(FEE[r.tp])}</dd><dt>결제</dt><dd>무통장입금 (${r.date})</dd></dl><div class="sg">M2 임상의학회 회장<span>직인</span></div><button type="button" class="rs-go" style="padding:8px 30px"><i class="ico ico-print"></i> 인쇄 · 닫기</button>`;B.scrollTop=0;B.scrollLeft=0;B.style.overflow="hidden";$("rsRc").classList.add("on")}});
$("rsRc").addEventListener("click",e=>{if(e.target.id==="rsRc"||e.target.closest(".rs-go")){$("rsRc").classList.remove("on");B.style.overflow=""}});
/* ---------- 현장등록 ---------- */
const G3=[["전문의",60000],["전공의",30000],["간호사",30000],["의료기사",30000],["기타",30000]];
$("onG3").innerHTML=G3.map((g,i)=>`<label><input type="radio" name="g3" value="${i}"> ${g[0]}</label>`).join("");
const O=$("onForm"),ANN=30000,PAID={"204816":["2026"],"371592":["2026","2027"]};
function amt(){const g3=O.querySelector("[name=g3]:checked"),g2=O.querySelector("[name=g2]:checked");let a=0;
 if(g3)a=G3[+g3.value][1];if(g2&&g2.value==="65세 이상")a=0;a+=(O.y26.checked?ANN:0)+(O.y27.checked?ANN:0);$("onAmt").textContent=a.toLocaleString("ko-KR")+" 원";return a}
O.addEventListener("change",amt);
$("onChk").addEventListener("click",()=>{const v=O.lic.value.trim(),r=$("onChkR");if(!v){r.className="no";r.textContent="면허번호를 입력해 주세요.";return}
 const p=PAID[v];if(p){r.className="ok";r.textContent="✓ "+p.join("·")+"년 연회비 납부 확인";O.y26.checked=false;O.y27.checked=false}else{r.className="no";r.textContent="납부 내역이 없습니다. 아래에서 현장납부를 선택할 수 있습니다."}amt()});
let EN=false;const t=(k,e)=>EN?e:k;
document.querySelectorAll(".on-lang button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".on-lang button").forEach(x=>x.setAttribute("aria-pressed",x===b));lang([...document.querySelectorAll(".on-lang button")].indexOf(b)===1)}));
const SAMPLE=[["김서연","Seo Yeon","KIM","한울대학교병원","204816","3456","7890","sy.kim@mail.example"],["박도윤","Do Yoon","PARK","새솔병원","559012","2468","1357","dy.park@mail.example"],["이하린","Ha Rin","LEE","누리정형외과","371592","8642","9753","hr.lee@mail.example"]];let si=0;
$("onFill").addEventListener("click",()=>{if(EN){fillE();return}const s=SAMPLE[si++%SAMPLE.length];O.reset();O.nm.value=s[0];O.en1.value=s[1];O.en2.value=s[2];O.org.value=s[3];O.lic.value=s[4];O.p2.value=s[5];O.p3.value=s[6];O.em.value=s[7];
 O.querySelector("[name=g1]").checked=true;O.querySelector("[name=g2]").checked=true;O.querySelector(`[name=g3][value="${si%2?0:4}"]`).checked=true;$("onChkR").textContent="";$("onMsg").textContent="";amt()});
let oseq=87;
function qr(seed){let s=seed,c="";const R=()=>(s=(s*9301+49297)%233280)/233280;const f=(x,y)=>c+=`<rect x="${x}" y="${y}" width="1" height="1"/>`;
 for(let y=0;y<21;y++)for(let x=0;x<21;x++){const inF=(a,b)=>x>=a&&x<a+7&&y>=b&&y<b+7;let on;
  if(inF(0,0)||inF(14,0)||inF(0,14)){const lx=x<7?x:x-14,ly=y<7?y:y-14,X=x>=14?x-14:lx,Y=y>=14?y-14:ly;on=X===0||X===6||Y===0||Y===6||(X>=2&&X<=4&&Y>=2&&Y<=4)}else on=R()>.52;if(on)f(x,y)}
 return c}
O.addEventListener("submit",e=>{e.preventDefault();
 const req=[[!O.nm.value.trim(),"국문이름"],[!O.en1.value.trim()||!O.en2.value.trim(),"영문이름"],[(O.p1.value+O.p2.value+O.p3.value).replace(/\D/g,"").length<10,"휴대폰 번호"],[!/^\S+@\S+\.\S+$/.test(O.em.value),"이메일"],[!O.querySelector("[name=g1]:checked"),"등록자구분1"],[!O.querySelector("[name=g2]:checked"),"등록자구분2"],[!O.querySelector("[name=g3]:checked"),"등록자구분3"],[!O.ag.checked,"개인정보 수집 동의"]].find(x=>x[0]);
 if(req){$("onMsg").textContent=req[1]+" 항목을 입력해 주세요.";return}$("onMsg").textContent="";
 const g3=G3[+O.querySelector("[name=g3]:checked").value][0],a=amt(),no="ON-"+String(oseq++).padStart(4,"0");
 $("onDl").innerHTML=`<dt>접수번호</dt><dd>${no}</dd><dt>이름</dt><dd>${mk(O.nm.value)}</dd><dt>소속</dt><dd>${O.org.value?mk(O.org.value):"-"}</dd><dt>구분</dt><dd>${g3} · ${O.querySelector("[name=g2]:checked").value}</dd><dt>결제금액</dt><dd style="color:#e0343c">${a.toLocaleString("ko-KR")}원</dd>`;
 $("onBn").textContent=mk(O.nm.value);$("onBo").textContent=O.org.value?mk(O.org.value):"";$("onBb").textContent=g3==="전공의"?"전공의":"참가자";$("onQr").innerHTML=qr(oseq*97);desk();
 $("onBd").classList.remove("pr");$("onPay").disabled=false;$("onPay").className="";$("onPrt").disabled=true;$("onPrt").className="";$("onIn").disabled=true;$("onIn").className="";$("onLog").textContent=a?"데스크에서 결제를 확인해 주세요.":"결제 금액이 없어 바로 명찰을 출력할 수 있습니다.";
 $("onB").scrollTop=0;$("onB").style.overflow="hidden";$("onDone").classList.add("on")});
const tnow=()=>{const d=new Date();return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
$("onPay").addEventListener("click",function(){this.disabled=true;this.className="dn";this.textContent=t("① 결제 확인 완료","① Payment confirmed");$("onPrt").disabled=false;$("onLog").textContent=t("✓ 관리자 페이지에 결제 완료로 반영되었습니다.","✓ Payment has been updated in the admin page.")});
$("onPrt").addEventListener("click",function(){this.disabled=true;this.className="dn";$("onBd").classList.add("pr");$("onIn").disabled=false;$("onLog").textContent=t("✓ 명찰이 출력되었습니다.","✓ Name badge printed.")});
$("onIn").addEventListener("click",function(){this.disabled=true;this.className="dn";$("onLog").textContent=t(`✓ 입장 ${tnow()} 출결 기록 완료`,`✓ Checked in at ${tnow()} · attendance recorded`)});
$("onX").addEventListener("click",()=>{$("onDone").classList.remove("on");$("onB").style.overflow="";O.reset();amt();E.reset();amtE();$("onChkR").textContent="";desk();$("onB").scrollTop=0});
const mkI=x=>{const w=x.split(/\s+/);return w.length<3?mk(x):w.map((v,i)=>i&&i<w.length-1?"*".repeat(v.length):v).join(" ")};
const E=$("onFormEn"),CATE=[["MD, Professor",200],["Trainee",100],["Sonographer, Student",100]];
function amtE(){const c=E.querySelector("[name=ct]:checked"),a=c?CATE[+c.value][1]:0;$("onAmtE").textContent=a+" USD";return a}
E.addEventListener("change",amtE);
function desk(){["onPay","onPrt","onIn"].forEach((id,i)=>$(id).textContent=EN?["① Confirm payment","② Print badge","③ Check in"][i]:["① 관리자 결제 확인","② 명찰 출력","③ 입장 처리"][i]);$("onH").textContent=t("등록이 접수되었습니다","Registration received");$("onDk").textContent=t("등록데스크 처리","Registration desk");$("onX").textContent=t("새 등록 받기","New registration")}
function lang(en){EN=en;O.hidden=en;E.hidden=!en;$("onFill").innerHTML='<i class="ico ico-pen"></i> '+t("가상 참가자로 빠르게 채우기","Quick fill with a sample participant");$("onMsg").textContent="";$("onMsgE").textContent="";desk()}
const SAMPLE_E=[["Emma","Brown","Northfield University Hospital","Australia","12 Harbour Street, Sydney","+61 412 345 678","emma.b@mail.example",0],["Lucas","Martin","Saint-Clair Medical Center","France","8 Rue des Lilas, Lyon","+33 6 12 34 56 78","l.martin@mail.example",1],["Aiko","Tanaka","Hikari Heart Clinic","Japan","3-2-1 Minato, Tokyo","+81 90 1234 5678","a.tanaka@mail.example",2]];let se=0;
function fillE(){const s=SAMPLE_E[se++%SAMPLE_E.length];E.reset();E.fn.value=s[0];E.ln.value=s[1];E.ins.value=s[2];E.co.value=s[3];E.ad.value=s[4];E.ph.value=s[5];E.em.value=s[6];E.querySelector(`[name=ct][value="${s[7]}"]`).checked=true;$("onMsgE").textContent="";amtE()}
E.addEventListener("submit",e=>{e.preventDefault();
 const req=[[!E.querySelector("[name=ct]:checked"),"Category"],[!E.co.value,"Country"],[!E.fn.value.trim()||!E.ln.value.trim(),"Name"],[!E.ins.value.trim(),"Institution"],[!E.ad.value.trim(),"Address"],[E.ph.value.replace(/\D/g,"").length<7,"Phone"],[!/^\S+@\S+\.\S+$/.test(E.em.value),"Email"]].find(x=>x[0]);
 if(req){$("onMsgE").textContent="Please enter your "+req[1]+".";return}$("onMsgE").textContent="";
 const c=CATE[+E.querySelector("[name=ct]:checked").value][0],a=amtE(),no="ON-"+String(oseq++).padStart(4,"0"),nm=E.fn.value.trim()+" "+mk(E.ln.value.trim());
 $("onDl").innerHTML=`<dt>Reg. No.</dt><dd>${no}</dd><dt>Name</dt><dd>${nm}</dd><dt>Institution</dt><dd>${mkI(E.ins.value.trim())}</dd><dt>Country</dt><dd>${E.co.value}</dd><dt>Category</dt><dd>${c}</dd><dt>Amount</dt><dd style="color:#e0343c">${a} USD</dd>`;
 $("onBn").textContent=nm;$("onBo").textContent=mkI(E.ins.value.trim());$("onBb").textContent="Participant";$("onQr").innerHTML=qr(oseq*97);desk();
 $("onBd").classList.remove("pr");$("onPay").disabled=false;$("onPay").className="";$("onPrt").disabled=true;$("onPrt").className="";$("onIn").disabled=true;$("onIn").className="";$("onLog").textContent="Please confirm payment at the desk.";
 $("onB").scrollTop=0;$("onB").style.overflow="hidden";$("onDone").classList.add("on")});
}
