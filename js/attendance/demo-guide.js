/* [퍼블] 출결 데모: 단계 안내·자동 시연 */
{
/* 출결 데모 따라하기 안내: 현재 단계와 다음에 누를 곳 표시, 자동 시연 */
const $=id=>document.getElementById(id),G=$("atG");if(G&&window.__at){
const EN=()=>document.documentElement.classList.contains("en"),t=(k,e)=>EN()?e:k;
const on=id=>$(id).classList.contains("on");
const cnt=()=>{const m=($("atSum").textContent.match(/\d+/g)||[0,0]).map(Number);return{i:m[0]||0,o:m[1]||0}};
const late=()=>{const b=document.querySelector('.atctl [aria-pressed="true"]');return b&&b.dataset.t==="1050"};
let step=0,act=null,auto=false,timers=[];
/* 강조 표시는 출결 섹션 안에서만 지웁니다(다른 데모의 단계 안내 강조를 건드리지 않도록) */
const SEC=G.closest("section")||document;function mark(els){SEC.querySelectorAll(".atgo").forEach(x=>x.classList.remove("atgo"));els.forEach(x=>x&&x.classList.add("atgo"))}
function state(){
 const c=cnt();if(on("atV1"))return 1;if(on("atV2"))return 2;
 if(c.o>0)return 6;if(c.i===0)return 3;return late()?5:4}
function render(){step=state();const L=[...$("atGs").children];L.forEach((li,i)=>{li.className=i+1<step?"dn":i+1===step?"cur":""});
 const A=$("atGa");A.hidden=false;let msg="",lab="",tg=[];
 const kp=on("atV3"),inp=$("atIn").textContent;
 if(step===1){msg=t("1단계 · 담당자 계정으로 로그인합니다.","Step 1 · Log in with the staff account.");lab=t("로그인 누르기","Press Log in");tg=[document.querySelector("#atLogin .btn")];act=()=>$("atLogin").requestSubmit()}
 else if(step===2){msg=t("2단계 · 출결 방식을 고릅니다. 면허번호 입력과 QR코드 인식 중 하나를 눌러 보세요.","Step 2 · Choose a check-in type: license number or QR code.");lab=t("면허번호 입력 고르기","Choose license number");tg=[...document.querySelectorAll("#atV2 [data-go]:not(.back)")];act=()=>document.querySelector('#atV2 [data-go="3"]').click()}
 else if(step===3||step===5){const out=step===5;
  msg=out?t("5단계 · 같은 사람을 다시 체크하면 그 시간이 퇴장으로 기록되고, 인정시간과 평점이 계산됩니다. 이후 다시 체크하면 마지막 시간으로 바뀝니다.","Step 5 · Check the same person again to record check-out and calculate credited time and points. Any later check replaces it with the last time."):t("3단계 · 참가자 입장을 체크합니다. 데모 시각은 09:12입니다.","Step 3 · Check a participant in. Demo time is 09:12.");
  if(kp){if(inp.length<6){lab=t("예시 면허번호 102938 넣기","Enter sample license 102938");tg=[$("atIn")];act=()=>window.__at.type("102938")}else{lab=t("확인 누르기","Press OK");tg=[document.querySelector('#atKp [data-k="ok"]')];act=()=>document.querySelector('#atKp [data-k="ok"]').click()}}
  else{lab=t("홍*동 명찰 QR 스캔하기","Scan 홍*동's badge QR");tg=[document.querySelector("#atV4 .fr"),document.querySelector("#atQr button")];act=()=>document.querySelector("#atQr button").click()}}
 else if(step===4){msg=t("4단계 · 퇴장 시간대로 옮깁니다. 데모 시각을 17:30으로 바꿔 주세요.","Step 4 · Move to check-out time. Change the demo time to 17:30.");lab=t("17:30으로 바꾸기","Change to 17:30");tg=[document.querySelector('.atctl [data-t="1050"]')];act=()=>document.querySelector('.atctl [data-t="1050"]').click()}
 else{msg=t("완료 · 입장·퇴장 기록과 평점이 관리자 출결 기록에 남았습니다. 다른 번호(564738, 778899)도 넣어 보세요.","Done · Check-in, check-out and points are in the attendance log. Try other numbers (564738, 778899) too.");A.hidden=true;tg=[document.querySelector("#atBody tr.hl")];act=null;stop()}
 $("atGt").textContent=msg;A.textContent=lab;mark(auto?[]:tg)}
function stop(){auto=false;timers.forEach(clearTimeout);timers=[];$("atGp").disabled=false;$("atGp").textContent=t("▶︎ 자동으로 보기","▶︎ Play automatically")}
$("atGa").addEventListener("click",()=>{if(act)act();setTimeout(render,60)});
$("atGr").addEventListener("click",()=>{stop();window.__at.reset();setTimeout(render,60)});
$("atGp").addEventListener("click",()=>{stop();window.__at.reset();auto=true;$("atGp").disabled=true;$("atGp").textContent=t("시연 중…","Playing…");render();
 const run=()=>{if(!auto)return;render();if(step>=6||!act){stop();render();return}act();setTimeout(render,60);timers.push(setTimeout(run,step===3||step===5?1500:1900))};timers.push(setTimeout(run,900))});
const mo=new MutationObserver(()=>{clearTimeout(mo.t);mo.t=setTimeout(render,40)});
mo.observe($("atSc"),{subtree:true,attributes:true,attributeFilter:["class"],childList:true,characterData:true});
mo.observe($("atSum"),{childList:true,characterData:true,subtree:true});
document.querySelectorAll(".atctl button").forEach(b=>mo.observe(b,{attributes:true,attributeFilter:["aria-pressed"]}));
new MutationObserver(()=>{if(!auto)$("atGp").textContent=t("▶︎ 자동으로 보기","▶︎ Play automatically");$("atGr").textContent=t("↺ 처음부터","↺ Start over");render()}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
render();}
}
