/* [퍼블] 부가기능: 전자서명 데모 */
{
const $=id=>document.getElementById(id);
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const L=[["홍길동","가람대학교병원","연자"],["김서연","한울의료원","연자"],["이도윤","새솔병원","좌장"],["박하린","누리대학교병원","연자"],["최지우","다온병원","연자"],["정민준","바른내과의원","좌장"],["한소율","가람대학교병원","연자"]].map((a,i)=>({i,n:a[0],o:a[1],r:a[2],done:null,img:null}));
let tab=0,q="",cur=null,drawn=false;
function go(v){$("sgs").querySelectorAll(".v").forEach(x=>x.classList.toggle("on",x.dataset.v===v));if(v==="list")list()}
const ts=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return `26.10.17 ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`};
function list(){const k=q.trim();const r=L.filter(x=>(tab?x.done:!x.done)&&(!k||(x.n+x.o).includes(k)));
 $("sgB").innerHTML=r.length?r.map((x,j)=>`<tr class="${x.done?"dn":""}"><td>${j+1}</td><td>${mk(x.n)}</td><td>${mk(x.o)}</td><td>${x.done?`<button type="button" class="ok" data-v="${x.i}">완료</button><button type="button" class="del" data-d="${x.i}" title="서명 삭제" aria-label="서명 삭제"><i class="ico ico-trash"></i></button><small>${x.done}</small>`:`<button type="button" class="sb" data-s="${x.i}">서명 전</button>`}</td></tr>`).join(""):`<tr><td colspan="4" class="emp">${tab?"서명 완료된 연자가 없습니다.":"모든 연자의 서명이 완료되었습니다."}</td></tr>`}
function doc(x){return `<span class="no">1 ${x.r}</span><div class="lo"><img src="img/m2-logo.png" alt="M2 community" style="height:20px"></div><h6>M2community CONGRESS 2026<br>${x.r==="좌장"?"좌장료":"강의료"} 지급 확인서</h6>
 <p style="text-align:center">아래와 같은 내역으로 ${x.r==="좌장"?"좌장료":"강의료"}를 지급할 것을 확인합니다.</p>
 <table><tr><th colspan="2">${x.r==="좌장"?"좌장료":"강의료"} (내부) : 300,000원</th></tr><tr><td>주민등록번호</td><td></td></tr><tr><td>은 행 명</td><td></td></tr><tr><td>계 좌 번 호</td><td></td></tr><tr><td>성 명</td><td style="text-align:left;padding-left:30px">${mk(x.n)}<span style="float:right">(인)</span></td></tr></table>
 <div class="bx">개인정보 수집 이용 동의서</div>
 <p>엠투커뮤니티는 개인정보보호법 등 관련 법령을 준수하며, 아래 목적으로 개인정보를 수집·이용하는 데 동의를 받고자 합니다.</p>
 <p>□ 수집 이용 목적 및 항목<br>① ${x.r==="좌장"?"좌장료":"강의료"} 지급 증빙 ② 필수정보: 성명, 연락처, 은행계좌정보 ③ 고유식별정보: 주민등록번호 ④ 보유 기간: 동의일로부터 최장 5년</p>
 <p>□ 동의를 거부할 권리가 있으며, 그에 대한 불이익은 없습니다.</p>
 <p style="font-weight:700">본인은 위 목적으로 개인정보를 수집 및 이용하는 것에 동의합니다.</p>
 <p style="text-align:right">□ 동의함 &nbsp; □ 동의하지 않음</p>
 <div class="sig">2026년 10월 17일 &nbsp;&nbsp; ${mk(x.n)} &nbsp; (인)<br><b>엠투커뮤니티 귀중</b></div>
 <p style="margin-top:10px">※ ${x.r==="좌장"?"좌장료":"강의료"}는 소득세법에 따라 기타소득세 원천징수 후 지급됩니다.</p>`}
const cv=$("sgCv"),cx=cv.getContext("2d");
function open(i){cur=L[i];drawn=false;$("sgDoc").innerHTML=doc(cur);go("form");requestAnimationFrame(()=>{const d=$("sgDoc"),dpr=window.devicePixelRatio||1;cv.style.left=d.offsetLeft+"px";cv.style.width=d.offsetWidth+"px";cv.style.height=d.offsetHeight+"px";cv.width=d.offsetWidth*dpr;cv.height=d.offsetHeight*dpr;cx.setTransform(dpr,0,0,dpr,0,0);cx.lineCap="round";cx.lineJoin="round";cx.strokeStyle="#111";cx.lineWidth=1.8;$("sgDc").scrollTop=0;$("sgHint").classList.add("on");setTimeout(()=>$("sgHint").classList.remove("on"),2200)})}
let pd=false;const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*(cv.offsetWidth/r.width),(e.clientY-r.top)*(cv.offsetHeight/r.height)]};
cv.addEventListener("pointerdown",e=>{pd=true;cv.setPointerCapture(e.pointerId);const[x,y]=pt(e);cx.beginPath();cx.moveTo(x,y);drawn=true});
cv.addEventListener("pointermove",e=>{if(!pd)return;const[x,y]=pt(e);cx.lineTo(x,y);cx.stroke()});
cv.addEventListener("pointerup",()=>pd=false);cv.addEventListener("pointercancel",()=>pd=false);
function rowY(label){const td=[...$("sgDoc").querySelectorAll("td")].find(t=>t.textContent.trim()===label);if(!td)return null;const r=td.getBoundingClientRect(),d=$("sgDoc").getBoundingClientRect();return[r.right-d.left+8,r.top-d.top+r.height/2+4]}
function scrib(x,y,w){cx.beginPath();cx.moveTo(x,y);for(let i=0;i<=w;i+=3)cx.lineTo(x+i,y+Math.sin(i/3.2)*5-Math.cos(i/7)*2);cx.stroke();cx.beginPath();cx.moveTo(x+w*.3,y-8);cx.lineTo(x+w*.36,y+9);cx.stroke()}
$("sgAuto").addEventListener("click",()=>{const lines=[["주민등록번호","900101 - 1******"],["은 행 명","엠투은행"],["계 좌 번 호","000 - 0000 - 0000"]];cx.save();cx.font="italic 15px 'Segoe Script','Brush Script MT','Nanum Pen Script',cursive";cx.fillStyle="#1a1a1a";
 lines.forEach(([l,t])=>{const p=rowY(l);if(p)cx.fillText(t,p[0],p[1])});cx.restore();
 const n=rowY("성 명");if(n)scrib(n[0]+40,n[1]-4,60);
 const d=$("sgDoc"),dr=d.getBoundingClientRect(),ag=[...d.querySelectorAll("p")].find(p=>p.textContent.includes("동의함"));if(ag){const r=ag.getBoundingClientRect();const ax=r.right-dr.left-108,ay=r.top-dr.top+12;cx.beginPath();cx.moveTo(ax,ay-4);cx.lineTo(ax+4,ay+2);cx.lineTo(ax+12,ay-12);cx.stroke()}
 const sg=d.querySelector(".sig").getBoundingClientRect();scrib(sg.right-dr.left-60,sg.top-dr.top+12,46);drawn=true});
$("sgClr").addEventListener("click",()=>{cx.clearRect(0,0,cv.width,cv.height);drawn=false});
$("sgSave").addEventListener("click",()=>{if(!drawn){$("sgHint").textContent="서명 후 저장할 수 있어요";$("sgHint").classList.add("on");setTimeout(()=>{$("sgHint").classList.remove("on");$("sgHint").textContent="문서 위에 서명해 주세요"},1800);return}
 const d=$("sgDoc");cur.done=ts();cur.html=d.innerHTML;cur.img=cv.toDataURL();tab=1;setTab();go("list")});
function setTab(){$("sgs").querySelectorAll(".tg button").forEach(b=>b.classList.toggle("on",+b.dataset.t===tab))}
$("sgs").addEventListener("click",e=>{const g=e.target.closest("[data-go]"),t=e.target.closest("[data-t]"),s=e.target.closest("[data-s]"),v=e.target.closest(".ok[data-v]"),dl=e.target.closest("[data-d]");
 if(g){go(g.dataset.go)}if(t){tab=+t.dataset.t;setTab();list()}if(s)open(+s.dataset.s);
 if(v){const x=L[+v.dataset.v];$("sgVw").innerHTML=`<div class="doc" style="position:relative">${x.html}<img src="${x.img}" alt="저장된 서명" style="position:absolute;left:0;top:0;width:100%;height:100%"></div>`;go("view")}
 if(dl){const x=L[+dl.dataset.d];x.done=null;x.img=null;list()}});
$("sgQ").addEventListener("input",()=>{q=$("sgQ").value;$("sgX").innerHTML=q?"✕":'<i class="ico ico-search"></i>';list()});
$("sgX").addEventListener("click",()=>{if(q){q="";$("sgQ").value="";$("sgX").innerHTML='<i class="ico ico-search"></i>';list()}});
list();
}
