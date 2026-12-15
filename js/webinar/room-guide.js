/* [퍼블] 웨비나 강의장 데모: 단계 안내·자동 시연(window.__wb 사용) */
{
/* 웨비나 강의장 데모 따라하기 안내: 지금 할 일과 다음에 누를 버튼, 자동 시연(출결 데모의 안내와 같은 모양).
   데모 조작은 js/webinar/webinar.js가 window.__wb로 내어 준 함수만 사용 */
const $=id=>document.getElementById(id),W=window.__wb,G=$("wbG");if(G&&W){
const EN=()=>document.documentElement.classList.contains("en"),t=(k,e)=>EN()?e:k;
let auto=false,gen=0;
/* 지금 단계: n 단계 번호 · m 안내 문구 · l 버튼 글자 · a 버튼 동작 · d 자동 시연에서 다음 동작까지 기다리는 시간 · w 데모 자체 타이머를 기다리는 중 · done 끝 */
function st(){const S=W.S(),V=W.VOTE,x=S.cur&&W.SK(S.cur);
 if(S.v!=="app")return{n:1,m:t("1단계 · 사전등록하신 성함과 면허번호로 로그인합니다. 면허번호가 없는 분은 휴대폰 번호 뒤 4자리를 입력합니다.","Step 1 · Log in with your pre-registered name and license number. Without a license number, enter the last 4 digits of your phone number."),l:t("로그인 누르기","Press Log in"),a:W.login,d:1500};
 if(W.agreeOpen())return{n:2,m:t("입장 전 안내(세션별 입장·퇴장, 시청 환경, 저작권)에 동의하면 강의장에 들어갑니다.","Agree to the notice (per-session entry and exit, viewing environment, copyright) to enter the room."),l:t("동의하고 입장하기","Agree and enter"),a:W.agree,d:1600};
 if(!S.done[1])return{n:2,m:t("2단계 · 프로그램에서 지금 진행 중인 세션의 ‘강의장 입장하기’를 누릅니다. 입장 시각이 바로 기록됩니다.","Step 2 · Press ‘Enter room’ for the live session in the program. Your entry time is recorded right away."),l:t("Session 2 강의장 입장하기","Enter Session 2"),a:W.enter,d:900};
 const inV=S.cur===V.k||S.vote>0||S.vRes;
 if(inV&&!S.voted){
  if(!S.qs.some(o=>o.k===V.k))return{n:3,m:t("3단계 · 연자에게 질문을 보냅니다. 좌장이 고른 질문은 송출 화면에 크게 표시됩니다.","Step 3 · Send the speaker a question. A question the chair picks is shown large on the broadcast."),l:t("예시 질문 보내기","Send a sample question"),a:W.ask,d:1200};
  return{n:3,m:t("좌장이 질문을 고르면 선택한 질문이 송출 화면에 크게 나오고, 이어서 운영자가 보팅을 시작합니다.","When the chair picks your question it appears large on the broadcast, and then the operator starts a vote."),l:t("좌장 선택 기다리는 중…","Waiting for the chair…"),w:1}}
 if(S.vote===1){
  if(S.vph!=="open")return{n:3,m:t("송출 화면에 보팅 아이패드 화면이 나왔습니다 · START 뒤 카운트다운이 끝나면 번호를 누를 수 있습니다.","The voting iPad is on the broadcast · you can tap a number once the countdown ends."),l:t("카운트다운 중…","Counting down…"),w:1};
  if(S.vSel<0)return{n:3,m:t("보팅이 열렸습니다 · 보팅 탭에서 1–5 중 번호를 누릅니다. 마감 전까지 바꿀 수 있습니다.","Voting is open · tap a number from 1 to 5 in the Voting tab. You can change it until voting closes."),l:t("2번 누르기","Tap 2"),a:()=>W.vote(1),d:1200};
  return{n:3,m:t("응답이 전송되었습니다 · 운영자가 마감하면 결과가 송출 화면에 공개됩니다.","Your answer is in · results appear on the broadcast when the operator closes the vote."),l:t("마감 기다리는 중…","Waiting to close…"),w:1}}
 if(S.vRes)return{n:3,m:t("결과가 송출 화면에 공개되었습니다 · 잠시 후 강의 화면으로 돌아갑니다.","Results are on the broadcast · the lecture screen returns shortly."),l:t("결과 보는 중…","Showing results…"),w:1};
 if(!S.done[3]){
  if(S.cur)return{n:4,m:t("4단계 · 세션이 끝나면 ‘퇴장’을 눌러 퇴장 시각을 남깁니다. 입장·퇴장은 세션마다 따로 기록됩니다.","Step 4 · Press ‘Leave’ to record your exit time. Entry and exit are recorded for each session."),l:t(x.n+" 퇴장","Leave "+x.n),a:W.leave,d:2200};
  return{n:4,m:t("다음 세션에 입장해 봅니다. 체험용으로 시계가 13:00으로 이동하고, Session 3 입장이 새 기록으로 쌓입니다.","Now enter the next session. For this demo the clock moves to 13:00, and Session 3 starts a new record."),l:t("Session 3 입장해 보기","Try Session 3"),a:W.next,d:2000}}
 if(!S.done[4])return{n:5,m:t("5단계 · 마이페이지에서 세션별 입장·퇴장 기록과 합산 시청 시간, 예상 평점을 확인합니다.","Step 5 · Check your per-session records, total viewing time and expected credits on My page."),l:t("마이페이지 열기","Open My page"),a:W.my,d:800};
 return{n:6,m:t("완료 · 세션별 기록이 합산되어 평점이 계산되었습니다. 참가증 출력, Room 2 이동, 끝난 세션 다시보기도 눌러 보세요.","Done · Your session records are totalled and credits calculated. Try the certificate, moving to Room 2 and replaying a finished session too."),done:1}}
function render(){const g=st(),A=$("wbGa");$("wbGt").textContent=g.m;A.hidden=!!g.done;A.textContent=g.l||"";A.disabled=!!g.w||auto;G.dataset.n=g.n;return g}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function stop(){auto=false;gen++;$("wbGp").disabled=false;$("wbGp").textContent=t("▶︎ 자동으로 보기","▶︎ Play automatically");render()}
async function run(){const me=++gen;auto=true;$("wbGp").disabled=true;$("wbGp").textContent=t("시연 중…","Playing…");W.reset();await sleep(900);
 let n=0;while(auto&&gen===me&&n++<400){const g=render();if(g.done)break;if(g.w){await sleep(300);continue}g.a();await sleep(g.d||1500)}
 if(gen===me)stop()}
$("wbGa").addEventListener("click",()=>{const g=st();if(g.a&&!g.w)g.a();setTimeout(render,80)});
$("wbGp").addEventListener("click",run);
$("wbReset").addEventListener("click",stop);
const mo=new MutationObserver(()=>{clearTimeout(mo.t);mo.t=setTimeout(render,50)});
mo.observe($("wbB"),{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["class","hidden","aria-selected","aria-disabled","aria-pressed"]});
mo.observe($("wbSt"),{subtree:true,attributes:true,attributeFilter:["class"]});
new MutationObserver(()=>{if(!auto)$("wbGp").textContent=t("▶︎ 자동으로 보기","▶︎ Play automatically");$("wbReset").textContent=t("↺ 처음부터","↺ Start over");render()}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
render()}
}
