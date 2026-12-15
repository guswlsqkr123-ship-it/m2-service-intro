/* [퍼블·개발] E-Poster: 분야·검색·목록·상세 보기 데모 — 연동: 포스터 목록 API */
{
const $=id=>document.getElementById(id);
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const CAT=[["심장",["고령 심부전 환자의 외래 추적 관리","Coronary Imaging-Guided PCI: Single Center Experience","심방세동 환자의 항응고 치료 순응도"]],["알레르기",["약물 알레르기 의심 환자의 평가 경험","Real-world Outcomes of Allergen Immunotherapy"]],["정형외과",["전방십자인대 재건술 후 조기 재활 프로토콜","Outcomes of Minimally Invasive Spine Surgery","고령 고관절 골절 환자의 수술 시기와 예후"]],["피부과",["아토피피부염 환자의 생물학적 제제 치료 반응","Laser Treatment for Acne Scars: Case Series"]],["안과",["당뇨망막병증 선별검사에서 AI 판독 활용","Myopia Progression in School-aged Children"]],["이비인후과",["만성 부비동염 수술 후 재발 인자 분석","Hearing Outcomes After Cochlear Implantation"]],["신경과",["급성 뇌경색 환자의 혈전제거술 경험","Migraine Prevention with CGRP Antibodies"]],["소아과",["소아 천식 환자의 흡입기 사용 교육 효과","Fever Without Source in Infants: A Review"]],["재활의학",["뇌졸중 후 상지 기능 회복을 위한 로봇 재활","Sports Injury Rehabilitation in Amateur Athletes"]]];
const NM=["김서연","이도윤","박하린","최지우","정민준","한소율","오세진","윤하나","강태민","서지혁","문가은","배수아"],ORG=["가람대학교병원","한울의료원","새솔병원","누리대학교병원","다온병원","바른정형외과의원"];
let no=1;const P=[];const AWI=[0,4,7,11,15,19],T0=12*60+20,hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");CAT.forEach((c,ci)=>{const s=no;c[1].forEach((t,j)=>{P.push({c:ci,code:"P-"+String(no).padStart(3,"0"),t,n:NM[(no*5)%NM.length],o:ORG[(no*3)%ORG.length],seed:no});no++});c.r=[s,no-1]});
const f3=n=>String(n).padStart(3,"0");
const AW=AWI.map((ix,k)=>{const p=P[ix];p.aw=true;const st0=(k<3?600+k*5:900+(k-3)*5);p.tm=hm(st0)+"–"+hm(st0+5);p.ord=k+1;return p});
const AWM='<span class="awm"><i class="ico ico-award"></i> 우수포스터</span>';
$("epCg").insertAdjacentHTML("beforebegin",'<div class="epaw"><button type="button" class="aw" data-c="-2"><span><i class="ico ico-award"></i> 우수포스터<small>'+AW.length+'편 모아 보기</small></span><i>→</i></button><button type="button" class="pr" data-go="pres"><span><i class="ico ico-mic"></i> 발표자 리스트 보기<small>브레이크 2회 · 1인 5분</small></span><i>→</i></button></div>');
$("epCg").innerHTML=CAT.map((c,i)=>`<button type="button" data-c="${i}"><span>${c[0]}<small>${f3(c.r[0])}-${f3(c.r[1])}</small></span><i>→</i></button>`).join("");
let cat=-1,q="",back="list";
function go(v){$("eps").querySelectorAll(".v").forEach(x=>x.classList.toggle("on",x.dataset.v===v))}
function list(){$("epCt").innerHTML=`<button type="button" data-c="-1" class="${cat===-1?"on":""}">전체</button><button type="button" data-c="-2" class="awt ${cat===-2?"on":""}"><i class="ico ico-award"></i> 우수포스터</button>`+CAT.map((c,i)=>`<button type="button" data-c="${i}" class="${cat===i?"on":""}">${c[0]}</button>`).join("");
 const k=q.toLowerCase();const r=P.filter(p=>(cat===-1||(cat===-2?p.aw:p.c===cat))&&(!k||(p.t+p.n+p.o+p.code).toLowerCase().includes(k)));
 $("epLs").innerHTML=r.length?r.map(p=>`<button type="button" class="it${p.aw?" isaw":""}" data-p="${p.code}"><span><em>${p.code}</em>${p.aw?AWM:""}<b>${p.t}</b><small>${mk(p.n)} (${mk(p.o)})</small></span><i>→</i></button>`).join(""):'<div class="none">검색 결과가 없습니다.</div>';$("epLs").scrollTop=0}
function poster(p){let s=p.seed*7;const R=()=>(s=(s*9301+49297)%233280)/233280;const ln=n=>Array.from({length:n},()=>`<div class="ln" style="width:${60+R()*40}%"></div>`).join("");
 const bars=Array.from({length:5},(_,i)=>{const h=20+R()*50;return `<rect x="${8+i*22}" y="${75-h}" width="14" height="${h}" fill="${i%2?"#5f95c9":"#1f4a91"}"/>`}).join("");
 return `<h6>${p.t}</h6><div class="au"><u>${mk(p.n)}</u><sup>1</sup>, ${mk(NM[(p.seed+3)%NM.length])}<sup>1</sup>, ${mk(NM[(p.seed+7)%NM.length])}<sup>2</sup><br><i>¹${mk(p.o)}, ²${mk(ORG[(p.seed+1)%ORG.length])}</i></div>
 <div class="cols"><div><div class="sec"><b>Background</b>${ln(4)}</div><div class="sec"><b>Methods</b>${ln(5)}</div></div><div><div class="sec"><b>Results</b><svg viewBox="0 0 120 80"><line x1="4" y1="76" x2="118" y2="76" stroke="#999"/>${bars}</svg>${ln(2)}</div><div class="sec"><b>Conclusion</b>${ln(3)}</div></div></div>`}
function det(code){const p=P.find(x=>x.code===code);$("epDh").innerHTML=`<em>${p.code}</em>${p.aw?AWM+`<span class="awt2">발표 ${p.tm}</span>`:""}<b>${p.t}</b><small>${mk(p.n)} (${mk(p.o)})</small>`;$("eps").querySelector('[data-v="det"] .bar').dataset.go=back;$("epPp").innerHTML=poster(p);$("epPp").classList.remove("zm");$("epZ").innerHTML='<i class="ico ico-search"></i> 확대';go("det")}
$("eps").addEventListener("click",e=>{const c=e.target.closest("[data-c]"),g=e.target.closest("[data-go]"),it=e.target.closest("[data-p]");
 if(c){cat=+c.dataset.c;list();go("list")}if(it){back=it.closest(".pres")?"pres":"list";det(it.dataset.p)}if(g)go(g.dataset.go)});
$("epPr").innerHTML=AW.map((p,k)=>(k===0?'<div class="prg"><i class="ico ico-coffee"></i> 오전 브레이크 10:00–10:20</div>':k===3?'<div class="prg"><i class="ico ico-coffee"></i> 오후 브레이크 15:00–15:20</div>':"")+`<button type="button" class="pri" data-p="${p.code}"><span class="t">${p.tm}</span><span class="c"><em>${p.code}</em><b>${mk(p.n)}</b><small>${p.t}</small></span><i>→</i></button>`).join("");
$("epS").addEventListener("click",()=>{q=$("epQ").value.trim();list()});
$("epQ").addEventListener("input",()=>{q=$("epQ").value.trim();list()});
$("epC").addEventListener("click",()=>{$("epQ").value="";q="";cat=-1;list()});
$("epZ").addEventListener("click",()=>{const z=$("epPp").classList.toggle("zm");$("epZ").innerHTML=z?"↺ 원래 크기":'<i class="ico ico-search"></i> 확대'});
list();
}
