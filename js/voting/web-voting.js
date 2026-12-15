/* [퍼블] 보팅: 웹보팅 휴대폰·스크린 결과 데모 */
{
const $=id=>document.getElementById(id);const R=n=>Math.floor(Math.random()*n);const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".vqtabs button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".vqtabs button").forEach(x=>x.setAttribute("aria-selected",x===b));document.querySelectorAll(".vqpane").forEach(p=>p.classList.toggle("on",p.id===b.dataset.p))}));
const QS=[["금일 행사장소는 어디인가요?",["서울","부산","대구","대전","광주"],[8,2,1,1,1]],["수술 후 조기 보행, 며칠째가 적절할까요?",["당일","1일차","2일차","3일차","4일차 이후"],[2,5,3,1,.4]],["가장 관심 있는 세션은 무엇인가요?",["기초 연구","임상 사례","영상 진단","수술 술기","보험·정책"],[2,4,3,3,1]]];
let qi=0,st="idle",votes=[0,0,0,0,0],timer=null,my=null;
function ops(show){const q=QS[qi],tot=votes.reduce((a,b)=>a+b,0),mx=Math.max(...votes);$("vbOps").innerHTML=q[1].map((o,i)=>{const p=tot?Math.round(votes[i]/tot*100):0;return `<div class="op${show&&votes[i]===mx&&mx>0?" lead":""}"><span class="n">${i+1}</span><span>${o}</span><em>${show?p+"%":""}</em><span class="bar"><i data-w="${show?p:0}"></i></span></div>`}).join("");requestAnimationFrame(()=>requestAnimationFrame(()=>$("vbOps").querySelectorAll(".bar i").forEach(i=>i.style.width=i.dataset.w+"%")))}
function box(h,c){const b=$("vbBox");b.className="box"+(c?" "+c:"");b.innerHTML=h}
function cir(on){$("upCir").setAttribute("aria-disabled",!on)}
function info(){$("vcInfo").textContent="참여 "+votes.reduce((a,b)=>a+b,0)+"명"}
function setQ(){const q=QS[qi];$("vbQ").textContent=q[0];votes=[0,0,0,0,0];my=null;st="idle";box('<div><div class="ic">⏻</div><b>START</b></div>',"click");ops(false);info();cir(false);[...$("upCir").children].forEach(b=>b.classList.remove("on"));$("upMsg").textContent="보팅이 시작되면 번호를 누를 수 있어요.";$("vcStart").disabled=false;$("vcClose").disabled=true;$("vcNext").disabled=true}
function start(){if(st!=="idle")return;st="count";$("vcStart").disabled=true;let c=5;const show=()=>box(`<div class="num">${c}</div>`);if(RM)c=1;show();const t=setInterval(()=>{c--;if(c<1){clearInterval(t);open();return}show()},1000)}
function open(){st="open";box('<div><div class="ic">✔︎</div><b>VOTING</b><small style="display:block;font-size:12px;opacity:.85;margin-top:4px">누르면 마감</small></div>',"open");cir(true);$("upMsg").textContent="지금 투표할 수 있어요. 마감 전까지 번호를 바꿀 수 있어요.";$("vcClose").disabled=false;const w=QS[qi][2],ws=w.reduce((a,b)=>a+b,0);
 timer=setInterval(()=>{for(let k=0;k<2+R(4);k++){let r=Math.random()*ws,j=0;while(r>w[j]){r-=w[j];j++}votes[j]++}info()},400)}
function close(){if(st!=="open")return;st="done";clearInterval(timer);cir(false);box('<div><div class="ic">✔︎</div><b>RESULT</b></div>');ops(true);$("upMsg").textContent=my===null?"보팅이 마감되었습니다.":`${my+1}번에 투표했어요. 결과가 스크린에 나왔어요.`;$("vcClose").disabled=true;$("vcNext").disabled=false}
function next(){clearInterval(timer);qi=(qi+1)%QS.length;setQ()}
$("upCir").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||st!=="open")return;const i=[...$("upCir").children].indexOf(b);if(my!==null)votes[my]--;my=i;votes[i]++;[...$("upCir").children].forEach(x=>x.classList.toggle("on",x===b));$("upMsg").textContent=`${i+1}번을 선택했어요. 마감 전까지 바꿀 수 있어요.`;info()});
$("vcStart").addEventListener("click",start);$("vbBox").addEventListener("click",()=>{if(st==="idle")start();else if(st==="open")close()});$("vcClose").addEventListener("click",close);$("vcNext").addEventListener("click",next);$("vbNext").addEventListener("click",()=>{if(st==="done"||st==="idle")next()});
setQ();
}
