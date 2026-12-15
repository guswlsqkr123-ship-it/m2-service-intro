/* [퍼블·개발] 부가기능: 갈라디너 자리 안내(관리자 PC·입구 PDP) — 연동: 명단 업로드 결과로 교체 */
{ /* 갈라디너 자리 안내 데모: 관리자(엑셀 업로드·자리 수정·입장 인원) ↔ 입구 PDP(기본 = 행사명·테이블 배치도, 태그하면 10초 안내, 다음 태그 즉시 전환). 모든 인물은 가상·마스킹 */
const $=id=>document.getElementById(id),B=$("gdB");if(B){
const EN=()=>document.documentElement.classList.contains("en"),t=(k,e)=>EN()?e:k;
const TABLES=12,SEATS=6;
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const SUR=["김","이","박","최","정","강","조","윤","장","임","한","오","서","신","권","황","안","송"],GIV=["민준","서연","지훈","유진","하늘","도윤","서아","우진","채원","지민","세훈","예린","동현","나래","수아","현우"];
const ORG=["가**병원","나**병원","새**병원","한**병원","미**병원","다**병원","라**병원","바**병원"];
let P=[],nx=0,cdT=0,cur=null,ft=0,uid=0,undo=null; /* ft = 목록에서 고른 테이블 번호(0이면 전체), uid = 새 참석자 번호, undo = 방금 삭제한 참석자(되돌리기) */
const byId=i=>P.find(p=>p.i===i);
/* 체험 입력은 저장·전송하지 않고, 화면에는 가운데를 가려 표시합니다(이름 mk, 소속 mo) */
const mo=x=>x.length<=2?x[0]+"*":x.length===3?x[0]+"*"+x[2]:x[0]+"*".repeat(x.length-3)+x.slice(-2);
const mask=(x,f)=>{x=x.replace(/\s+/g," ").trim();return !x?"":x.includes("*")?x:f(x)};
const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const say=(h,cls)=>{const f=$("gdF");f.className="gdf"+(cls?" "+cls:"");f.innerHTML=h};
const sc=$("gdSc"),map=$("gdMap"),msg=$("gdMsg");
map.innerHTML=[[1,6],[7,12]].map(([a,b])=>`<div class="gdrow">${Array.from({length:b-a+1},(_,k)=>`<i data-t="${a+k}">${a+k}</i>`).join("")}</div>`).join("");
const now=()=>{const d=18*60+12+Math.floor((Date.now()/20000)%40);return String(Math.floor(d/60)).padStart(2,"0")+":"+String(d%60).padStart(2,"0")};
function tables(){$("gdTb").innerHTML=Array.from({length:TABLES},(_,i)=>{const s=P.filter(p=>p.t===i+1),n=s.filter(p=>p.in).length;return `<button type="button" data-t="${i+1}" class="${cur&&cur.t===i+1?"hit":""}${ft===i+1?" sel":""}" aria-pressed="${ft===i+1}"${P.length?"":" disabled"}><b>${i+1}${t("번","")}</b>${n}/${s.length}</button>`}).join("");
 const a=$("gdAllB");a.hidden=!ft;a.textContent=t(`${ft}번 테이블 · 전체 명단 보기`,`Table ${ft} · Show all`);
 const ab=$("gdAddB");ab.disabled=!P.length;ab.querySelector("span").textContent=ft?t(`${ft}번 테이블에 추가`,`Add to table ${ft}`):t("참석자 추가","Add guest")}
function kpi(){const n=P.filter(p=>p.in).length;$("gdIn").textContent=n;$("gdAll").textContent=P.length;$("gdRate").textContent=P.length?Math.round(n/P.length*100):0;$("gdInB").style.width=(P.length?n/P.length*100:0)+"%";tables()}
function rows(fresh,hi){const q=($("gdQ").value||"").trim();const L=P.filter(p=>(!ft||p.t===ft)&&(!q||p.n.includes(q)||p.o.includes(q)));
 B.innerHTML=L.map(p=>`<tr data-i="${p.i}" class="${fresh||p.i===hi?"nw":""}"><td><select aria-label="${t("테이블 번호","Table number")}">${Array.from({length:TABLES},(_,k)=>`<option value="${k+1}"${p.t===k+1?" selected":""}>${k+1}${t("번","")}</option>`).join("")}</select></td><td>${esc(p.n)}</td><td>${esc(p.o)}</td><td class="${p.in?"in":"no"}">${p.in||"–"}</td><td class="gdac"><button type="button" class="tg">${t("태그","Tag")}</button><button type="button" class="ed" aria-label="${t("이름·소속 수정, 삭제","Edit or remove")}" title="${t("수정·삭제","Edit / remove")}"><i class="ico ico-pen" aria-hidden="true"></i></button></td></tr>`).join("")||`<tr class="gde"><td colspan="5">${ft&&!q?t("이 테이블에 배정된 참석자가 없습니다.","No guests at this table yet."):t("검색 결과가 없습니다.","No results.")}</td></tr>`}
$("gdUp").addEventListener("click",()=>{P=Array.from({length:TABLES*SEATS},(_,i)=>({i,n:mk(SUR[i%SUR.length]+GIV[(i*7)%GIV.length]),o:ORG[(i*3)%ORG.length],t:(i%TABLES)+1,in:""}));
 uid=P.length;undo=null;say(t("갈라디너_좌석배치.xlsx · ","Gala_seating.xlsx · ")+P.length+t("명 불러옴"," loaded"));$("gdUp").textContent=t("엑셀 다시 올리기","Re-upload Excel");$("gdTag").disabled=false;$("gdNo").disabled=false;nx=0;cur=null;ft=0;rows(true);kpi()});
$("gdQ").addEventListener("input",()=>rows(false));
/* 테이블 번호를 누르면 그 테이블 명단만, 한 번 더 누르거나 "전체 명단 보기"를 누르면 전체 */
const pick=n=>{ft=n;rows(false);tables()};
$("gdTb").addEventListener("click",e=>{const b=e.target.closest("button[data-t]");if(!b||!P.length)return;const n=+b.dataset.t;pick(ft===n?0:n)});
$("gdAllB").addEventListener("click",()=>pick(0));
B.addEventListener("change",e=>{const sel=e.target.closest("select");if(!sel||sel.closest(".gded"))return;const tr=sel.closest("tr"),p=byId(+tr.dataset.i);if(!p)return;p.t=+sel.value;tr.classList.remove("chg");void tr.offsetWidth;tr.classList.add("chg");undo=null;say(esc(t(`${p.n} → ${p.t}번 테이블로 변경, PDP에 바로 반영되었습니다`,`${p.n} moved to table ${p.t}, applied to PDP`)));if(cur===p)pdp(p);kpi();if(ft&&p.t!==ft)setTimeout(()=>{ft=p.t;rows(false,p.i);tables()},700)});
/* 줄 단위 작업: 태그 · 연필(이름·소속 수정, 삭제) · 참석자 추가. 수정·추가 칸은 표 안에 한 줄로 열립니다(tr.gded) */
const least=()=>{let b=1,m=1e9;for(let k=1;k<=TABLES;k++){const c=P.filter(p=>p.t===k).length;if(c<m){m=c;b=k}}return b};
const tSel=v=>`<select name="t" aria-label="${t("테이블 번호","Table number")}">${Array.from({length:TABLES},(_,k)=>`<option value="${k+1}"${v===k+1?" selected":""}>${k+1}${t("번","")}</option>`).join("")}</select>`;
const form=p=>`<tr class="gded${p?"":" gdnew"}"${p?` data-i="${p.i}"`:""}><td colspan="5"><div class="gdfm">${p?"":`<label class="gdft"><span>${t("테이블","Table")}</span>${tSel(ft||least())}</label>`}<label><span>${t("이름","Name")}</span><input name="n" value="${p?esc(p.n):""}" autocomplete="off" maxlength="20"></label><label><span>${t("소속","Affiliation")}</span><input name="o" value="${p&&p.o!=="–"?esc(p.o):""}" autocomplete="off" maxlength="30"></label><div class="gdfa"><button type="button" class="sv">${p?t("저장","Save"):t("추가","Add")}</button>${p?`<button type="button" class="dl"><i class="ico ico-trash" aria-hidden="true"></i>${t("삭제","Remove")}</button>`:""}<button type="button" class="cc">${t("취소","Cancel")}</button></div><small>${t("체험용 입력은 저장되지 않으며, 이름·소속은 가운데를 가려 표시합니다.","Demo entries are not saved, and names and affiliations are shown partly masked.")}</small></div></td></tr>`;
const fold=()=>{B.querySelectorAll("tr.gded").forEach(r=>r.remove());B.querySelectorAll("tr.on").forEach(r=>r.classList.remove("on"));if(!B.children.length)rows(false)};
const openEdit=tr=>{const p=byId(+tr.dataset.i);if(!p)return;const was=tr.classList.contains("on");fold();if(was)return;tr.classList.add("on");tr.insertAdjacentHTML("afterend",form(p));const i=tr.nextElementSibling.querySelector("input");i.focus();i.select()};
const openAdd=()=>{fold();const g=B.querySelector("tr.gde");if(g)g.remove();B.insertAdjacentHTML("afterbegin",form(null));B.closest(".gdls").scrollTop=0;B.querySelector("tr.gdnew input").focus()};
const val=(r,n)=>{const x=r.querySelector(`[name="${n}"]`);return x?x.value:""};
const saveRow=r=>{const nm=val(r,"n").trim(),og=val(r,"o").trim(),ni=r.querySelector('[name="n"]');
 if(!nm){ni.classList.remove("bad");void ni.offsetWidth;ni.classList.add("bad");ni.focus();return}
 undo=null;
 if(r.classList.contains("gdnew")){const p={i:uid++,n:mask(nm,mk),o:mask(og,mo)||"–",t:+val(r,"t"),in:""};P.push(p);
  say(esc(t(`${p.n}님을 ${p.t}번 테이블에 추가했습니다`,`${p.n} added to table ${p.t}`)));rows(false,p.i);kpi();return}
 const p=byId(+r.dataset.i);if(!p)return;p.n=mask(nm,mk);p.o=mask(og,mo)||"–";
 say(esc(t(`${p.n}님의 이름·소속을 수정했습니다`,`${p.n}: name and affiliation updated`)));if(cur===p)pdp(p);rows(false,p.i);kpi()};
const idle=()=>{clearTimeout(cdT);sc.classList.remove("tagged");msg.hidden=true;map.querySelectorAll("i.on").forEach(i=>i.classList.remove("on"));$("gdCd").classList.remove("run");cur=null};
const delRow=r=>{const p=byId(+r.dataset.i);if(!p)return;const k=P.indexOf(p);P.splice(k,1);undo={p,k};if(cur===p)idle();
 say(esc(t(`${p.n}님을 ${p.t}번 테이블에서 삭제했습니다`,`${p.n} removed from table ${p.t}`))+` <button type="button" class="gdun">${t("되돌리기","Undo")}</button>`,"del");rows(false);kpi()};
B.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const tr=b.closest("tr");
 if(b.classList.contains("tg"))tag(byId(+tr.dataset.i));
 else if(b.classList.contains("ed"))openEdit(tr);
 else if(b.classList.contains("sv"))saveRow(tr);
 else if(b.classList.contains("dl"))delRow(tr);
 else if(b.classList.contains("cc"))fold()});
B.addEventListener("keydown",e=>{const r=e.target.closest("tr.gded");if(!r)return;if(e.key==="Enter"&&e.target.tagName==="INPUT"){e.preventDefault();saveRow(r)}else if(e.key==="Escape")fold()});
$("gdAddB").addEventListener("click",()=>{if(P.length)openAdd()});
$("gdF").addEventListener("click",e=>{if(!e.target.closest(".gdun")||!undo)return;const {p,k}=undo;undo=null;P.splice(Math.min(k,P.length),0,p);say(esc(t(`${p.n}님을 ${p.t}번 테이블로 되돌렸습니다`,`${p.n} restored to table ${p.t}`)));rows(false,p.i);kpi()});
/* 언어를 바꾸면 표·버튼 문구를 다시 그립니다 */
let lang=EN();new MutationObserver(()=>{if(EN()!==lang){lang=EN();if(P.length){rows(false);tables()}}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
/* PDP 안내 표시: 명단에 있으면 이름·테이블, 없으면 "대상자가 아닙니다" (갈라디너는 미입금 안내 없음) */
function pdp(p){sc.classList.add("tagged");map.querySelectorAll("i").forEach(i=>i.classList.toggle("on",!!p&&+i.dataset.t===p.t));
 msg.hidden=false;msg.classList.toggle("no",!p);msg.classList.remove("swap");void msg.offsetWidth;msg.classList.add("swap");
 if(p){$("gdNum").textContent=p.t;$("gdName").textContent=p.n+t("님","");$("gdTxt").innerHTML=t(`<b>${p.t}번 테이블</b> 좌석에 착석해 주십시오`,`please take your seat at <b>Table ${p.t}</b>`)}
 else{$("gdName").textContent=t("대상자가 아닙니다","Not on the guest list");$("gdTxt").innerHTML=""}
 const cd=$("gdCd");cd.classList.remove("run");void cd.offsetWidth;cd.classList.add("run");
 clearTimeout(cdT);cdT=setTimeout(()=>{sc.classList.remove("tagged");msg.hidden=true;map.querySelectorAll("i.on").forEach(i=>i.classList.remove("on"));cd.classList.remove("run");cur=null;tables()},10000)}
function tag(p){cur=p;if(!p.in)p.in=now();pdp(p);kpi();const tr=B.querySelector(`tr[data-i="${p.i}"]:not(.gded)`);if(tr){const c=tr.children[3];c.className="in";c.textContent=p.in;tr.classList.remove("chg");void tr.offsetWidth;tr.classList.add("chg")}}
$("gdNo").addEventListener("click",()=>{if(!P.length)return;cur=null;pdp(null);tables()});
$("gdTag").addEventListener("click",()=>{if(!P.length)return;let p,g=0;do{p=P[nx++%P.length];g++}while(p.in&&g<P.length);tag(p)});
const tt=(el,txt)=>{if(!el||el.classList.contains("try"))return;el.classList.add("try");const s2=document.createElement("span");s2.className="trytag";s2.textContent=txt;el.style.position="relative";el.style.overflow="visible";el.appendChild(s2)};tt($("gdUp"),"눌러보세요");
/* 단계 안내(js/common/demo-steps.js)의 "처음부터"·"자동으로 보기"가 쓰는 초기화 */
function reset(){fold();idle();P=[];nx=0;ft=0;uid=0;undo=null;$("gdQ").value="";$("gdUp").textContent=t("엑셀 업로드","Upload Excel");$("gdTag").disabled=true;$("gdNo").disabled=true;say("");
 B.innerHTML=`<tr class="gde"><td colspan="5">${t("사전 명단 엑셀(테이블 번호·이름)을 올려 주세요.","Please upload the guest list Excel (table number and name).")}</td></tr>`;kpi()}
window.__gd={reset};
}}
