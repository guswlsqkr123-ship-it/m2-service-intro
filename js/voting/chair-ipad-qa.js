/* [퍼블] 보팅·Q&A: 참가자 질문 → 좌장 아이패드 목록 */
{
const $=id=>document.getElementById(id);const R=n=>Math.floor(Math.random()*n);
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const SP=[["김지훈","한울대학교병원"],["이서연","가람내과의원"],["박도윤","새솔병원"],["정하린","누리정형외과"],["최우진","바다메디컬센터"],["한예린","온빛의원"]];
const Q=["고령 환자에서도 같은 기준을 적용하나요?","보행 보조기 사용 기간은 어떻게 정하시나요?","통증 조절 프로토콜을 공유해 주실 수 있나요?","재활 시작 시점과 합병증의 관계가 궁금합니다.","외래 추적 간격은 어떻게 잡으시나요?","수술 전 영양 평가는 어떤 기준으로 하시나요?","소아 환자에게도 동일하게 적용 가능한가요?","입원 기간 단축 효과가 어느 정도였나요?","다학제 협진은 어떻게 운영하시나요?","가이드라인 개정 예정이 있나요?","재수술 비율은 어느 정도였나요?","보험 적용 기준이 궁금합니다."];
let m=9*60+30,qi=0,id=0,items=[],selId=null,touched=0,qTried=false;
const hm=x=>String(Math.floor(x/60)).padStart(2,"0")+":"+String(x%60).padStart(2,"0");
function mkq(){const sp=SP[R(SP.length)];return{id:++id,sp:mk(sp[0])+" ("+mk(sp[1])+")",q:Q[qi++%Q.length],at:hm(m),rd:false,nw:true}}
function draw(){const L=$("ipList"),sc=L.scrollTop;L.innerHTML=items.map((o,i)=>`<li class="${o.nw?"nw":""}" data-id="${o.id}"><span class="ic ${o.rd?"rd":""}">${o.rd?"읽음":"•••"}</span><div class="lt"><b>강의명</b><span>${o.sp}</span></div><button class="sel ${o.id===selId?"on":""}${!qTried&&i===0?" try":""}" type="button">질문선택${!qTried&&i===0?'<span class="qtry">눌러보세요</span>':""}</button><span class="qx">${o.q}</span><time>2026/10/17 ${o.at}</time></li>`).join("");L.scrollTop=sc;items.forEach(o=>o.nw=false);const h=9+Math.floor((m-540)/60);$("ipClock").textContent=`오전 ${Math.floor(m/60)}:${String(m%60).padStart(2,"0")}`}
window.__qaAdd=(q,who)=>{const o=mkq();o.q=q;o.sp=who||"앱 참가자";qi--;items.unshift(o);draw()};
function show(o){selId=o.id;o.rd=true;$("monScr").innerHTML=`<span class="rb">QUESTION</span><div class="tx">${o.q}</div>`}
m-=8;for(let i=0;i<3;i++){m+=2;items.unshift(mkq())}m+=2;items.forEach(o=>o.nw=false);items[2].rd=true;draw();
$("ipList").addEventListener("click",e=>{const b=e.target.closest(".sel");if(!b)return;qTried=true;touched=Date.now();const o=items.find(x=>x.id==b.closest("li").dataset.id);show(o);draw()});
$("upSend").addEventListener("click",()=>{const v=$("upQ").value.trim();if(!v){$("upOk").textContent="질문을 입력해 주세요.";return}const o=mkq();o.q=v.replace(/[<>&]/g,"");o.sp="나 (현장 참가자)";qi--;items.unshift(o);draw();$("upQ").value="";$("upOk").textContent="✓ 전송되었습니다. 좌장 아이패드를 확인해 보세요.";setTimeout(()=>$("upOk").textContent="",3500)});
$("ipReset").addEventListener("click",()=>{touched=Date.now();selId=null;$("monScr").innerHTML='<span class="rb">QUESTION</span><div class="idle">좌장이 질문을 선택하면 이 화면에 표시됩니다.</div>';draw()});
let hov=false;$("ipList").addEventListener("mouseenter",()=>hov=true);$("ipList").addEventListener("mouseleave",()=>hov=false);
let n=0;setInterval(()=>{if(hov)return;n++;if(Math.random()<.6)m++;items.unshift(mkq());if(items.length>30)items.pop();
 if(n%3===0&&Date.now()-touched>15000){const c=items.filter(x=>!x.rd);const o=c[c.length-1];if(o)show(o)}draw()},3500);
}
