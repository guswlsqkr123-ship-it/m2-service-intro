/* [퍼블] 데모 공통 단계 안내·자동으로 보기·처음부터 */
{
/* 데모 공통 단계 안내: 현재 단계 · 다음에 누를 곳 강조 · 자동으로 보기 · 처음부터 */
const EN=()=>document.documentElement.classList.contains("en"),T=x=>Array.isArray(x)?(EN()?x[1]:x[0]):x;
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function reveal(el){if(!el)return;let p=el.parentElement;while(p&&p!==document.body){const cs=getComputedStyle(p);if(/(auto|scroll)/.test(cs.overflowY)&&p.scrollHeight>p.clientHeight+4){const r=el.getBoundingClientRect(),pr=p.getBoundingClientRect();if(r.top<pr.top+10||r.bottom>pr.bottom-10)p.scrollTop+=r.top-pr.top-p.clientHeight/3;break}p=p.parentElement}}
function guide(o){const H=document.getElementById(o.id);if(!H)return;const n=o.steps.length;let done=new Array(n).fill(false),auto=false,tok=0;
 H.className="atg gd";H.innerHTML=`<ol class="atgs" style="grid-template-columns:repeat(${n},minmax(0,1fr))"></ol><div class="atgb"><p></p><div class="atga"><button type="button" class="atgo1"></button><button type="button" class="gp"></button><button type="button" class="gr"></button></div></div>`;
 const L=H.querySelector(".atgs"),P=H.querySelector("p"),A=H.querySelector(".atgo1"),BP=H.querySelector(".gp"),BR=H.querySelector(".gr");
 o.steps.forEach(()=>L.appendChild(document.createElement("li")));
 const cur=()=>done.indexOf(false);
 const tg=i=>{const t=o.steps[i].t;return(typeof t==="function"?t():QA(t)).filter(Boolean)};
 function render(){const k=cur();[...L.children].forEach((li,i)=>{li.textContent=T(o.steps[i].l);li.className=k<0||i<k?"dn":i===k?"cur":""});
  BP.textContent=auto?T(["시연 중…","Playing…"]):T(["▶︎ 자동으로 보기","▶︎ Play automatically"]);BP.disabled=auto;BR.textContent=T(["↺ 처음부터","↺ Start over"]);
  document.querySelectorAll(".atgo[data-gd='"+o.id+"']").forEach(x=>{x.classList.remove("atgo");delete x.dataset.gd});
  if(k<0){P.innerHTML=T(o.fin);A.hidden=true;return}
  P.innerHTML=`<b>${k+1}${T(["단계","/"])}${EN()?n:""}</b> · `+T(o.steps[k].m);A.hidden=false;A.textContent=T(o.steps[k].b);
  if(!auto)tg(k).forEach(x=>{if(x.offsetParent||x.getClientRects().length){x.classList.add("atgo");x.dataset.gd=o.id}})}
 async function act(k){const s=o.steps[k];if(auto){const e0=(s.sc?QA(s.sc):tg(k))[0];if(e0){reveal(e0);const bx=e0.closest(".bw,.mph,.apph,.spk,.rpc-set");const R=(bx||e0).getBoundingClientRect();const tall=R.height>innerHeight-110;if(bx&&!tall){if(R.top<70||R.bottom>innerHeight-10)scrollBy({top:R.top-Math.max(80,(innerHeight-R.height)/2),behavior:"smooth"})}else{const r=e0.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-20)scrollBy({top:r.top-innerHeight*.4,behavior:"smooth"})}await sleep(450)}}if(s.a)await s.a();else{const e=tg(k)[0];if(e)e.click()}done[k]=true;render();const nx=cur();if(nx>=0)setTimeout(()=>reveal(tg(nx)[0]),80)}
 document.addEventListener("click",e=>{if(auto)return;const k=cur();if(k<0)return;if(e.target.closest&&e.target.closest("#"+o.id))return;
  if(tg(k).some(x=>x===e.target||x.contains(e.target))){setTimeout(()=>{done[k]=true;render()},o.steps[k].d||30)}},true);
 A.addEventListener("click",()=>{const k=cur();if(k>=0)act(k)});
 BR.addEventListener("click",()=>{tok++;auto=false;if(o.reset)o.reset();done.fill(false);render()});
 BP.addEventListener("click",async()=>{const my=++tok;if(o.reset)o.reset();done.fill(false);auto=true;render();await sleep(700);
  while(auto&&my===tok&&cur()>=0){const k=cur();await act(k);await sleep(o.steps[k].w||1700)}if(my===tok){auto=false;render()}});
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
 setInterval(()=>{if(H.offsetParent&&!auto)render()},900);render()}
/* 사전등록 */
guide({id:"gdPre",fin:["완료 · 사전등록부터 입금 확인, 영수증·참가확인증까지 모두 진행해 보셨습니다. 가상 등록자로 조회해 보기도 눌러 보세요.","Done · You tried registration, payment check, receipt and certificate."],steps:[
 {l:["등록 화면","Open"],m:["상단 메뉴에서 사전등록 화면을 엽니다.","Open the registration page from the menu."],b:["사전등록 열기","Open registration"],t:()=>[Q('#rsNav [data-v="reg"][data-s="guide"]'),Q('#rsSt [data-s="form"]')],a:()=>{Q('#rsNav [data-v="reg"][data-s="guide"]').click();Q('#rsSt [data-s="form"]').click()}},
 {l:["정보 입력","Fill"],m:["가상 참가자 정보로 등록 양식을 채웁니다.","Fill the form with a sample participant."],b:["가상 데이터 채우기","Fill sample data"],t:"#rsFill",a:()=>{if(Q("#rsForm").offsetParent===null)Q('#rsSt [data-s="form"]').click();Q("#rsFill").click()}},
 {l:["등록","Submit"],m:["사전등록 하기를 누르면 등록번호와 입금 안내가 나옵니다.","Submit to get a registration number and payment guide."],b:["사전등록 하기","Submit"],t:"#rsForm button[type=submit]"},
 {l:["조회","Look up"],m:["등록 조회로 넘어가 방금 등록한 내역을 확인합니다.","Look up the registration you just made."],b:["등록 조회하기","Look up"],t:"#rsToS",w:1500},
 {l:["입금 확인","Payment"],m:["사무국이 입금을 확인하면 결제 상태가 입금완료로 바뀝니다.","When the office confirms payment, the status changes to paid."],b:["입금 확인 (관리자)","Confirm payment"],t:"#rsRes [data-pay]"},
 {l:["영수증","Receipt"],m:["입금이 확인되면 영수증과 참가확인증을 바로 출력할 수 있습니다.","After payment, print the receipt and certificate."],b:["영수증 보기","View receipt"],t:"#rsRes [data-rc]:not(:disabled),#rsRes [data-ct]:not(:disabled)",w:2400}],
 reset:()=>{const rc=Q("#rsRc");if(rc.classList.contains("on"))rc.click();Q('#rsNav [data-v="home"]').click();Q("#rsRes").innerHTML=""}});
/* 현장등록 */
guide({id:"gdOn",fin:["완료 · 현장 입력부터 결제 확인, 명찰 출력, 입장까지 한 번에 처리되었습니다.","Done · On-site entry, payment, badge and check-in are complete."],steps:[
 {l:["정보 입력","Fill"],m:["참가자가 현장 노트북에서 정보를 입력합니다.","The participant enters details on the on-site laptop."],b:["가상 참가자로 채우기","Fill sample data"],t:"#onFill"},
 {l:["등록","Submit"],m:["등록하기를 누르면 데스크 처리 화면으로 넘어갑니다.","Submit to go to the desk screen."],b:["등록하기","Submit"],t:()=>QA("#onForm:not([hidden]) button[type=submit],#onFormEn:not([hidden]) button[type=submit]")},
 {l:["결제 확인","Payment"],m:["데스크에서 결제를 확인합니다.","The desk confirms payment."],b:["결제 확인","Confirm payment"],t:"#onPay"},
 {l:["명찰 출력","Badge"],m:["결제가 확인되면 명찰을 출력합니다.","Print the badge after payment."],b:["명찰 출력","Print badge"],t:"#onPrt"},
 {l:["입장","Check in"],m:["입장 처리하면 출결 기록이 바로 남습니다.","Check in to record attendance."],b:["입장 처리","Check in"],t:"#onIn"}],
 reset:()=>{if(Q("#onDone").classList.contains("on"))Q("#onX").click()}});
/* 셀프출력 */
const spPick=i=>Q('#spPick [data-i="'+i+'"]');
guide({id:"gdSp",fin:["완료 · 입금완료, VIP, 미입금 참가자가 리더기 앞에서 각각 어떻게 안내되는지 확인하셨습니다.","Done · You saw how paid, VIP and unpaid participants are handled."],steps:[
 {l:["QR 문자","QR text"],m:["참가자가 문자로 받은 입장 QR을 엽니다.","The participant opens the entry QR from the text message."],b:["QR코드 열기","Open QR"],t:"#spSms a:not(.lk)"},
 {l:["스캔·출력","Scan"],m:["리더기에 QR을 비추면 명찰이 출력되고 입장시간이 기록됩니다.","Scan at the reader: the badge prints and entry time is recorded."],b:["리더기에 스캔","Scan"],t:"#spScan",w:4600},
 {l:["VIP","VIP"],m:["연자(VIP)로 바꿔 봅니다.","Switch to a speaker (VIP)."],b:["연자(VIP) 고르기","Pick VIP"],t:()=>[spPick(1)],w:900},
 {l:["VIP 스캔","VIP scan"],m:["VIP는 셀프출력 대신 현장 데스크에서 명찰을 받도록 안내됩니다.","VIPs are guided to pick up badges at the desk."],b:["리더기에 스캔","Scan"],t:"#spScan",w:2600},
 {l:["미입금","Unpaid"],m:["미입금 참가자로 바꿔 봅니다.","Switch to an unpaid participant."],b:["미입금 고르기","Pick unpaid"],t:()=>[spPick(2)],w:900},
 {l:["미입금 스캔","Unpaid scan"],m:["미입금이면 명찰이 나오지 않고 등록데스크 결제로 안내됩니다.","Unpaid: no badge, guided to the registration desk."],b:["리더기에 스캔","Scan"],t:"#spScan",w:2600}],
 reset:()=>{spPick(0).click()}});
/* Q&A */
guide({id:"gdQa",fin:["완료 · 질문 전송부터 좌장 선택, 메인 스크린 표시까지 확인하셨습니다. 상단 메뉴의 Program·Feedback도 눌러 보세요.","Done · From sending a question to the main screen."],steps:[
 {l:["질문 전송","Send"],m:["청중이 휴대폰에서 질문을 적고 SEND를 누릅니다.","The audience types a question and taps SEND."],b:["SEND 누르기","Tap SEND"],t:"#upSend",w:1800},
 {l:["질문 선택","Select"],m:["좌장이 아이패드에서 고른 질문의 '질문선택'을 누릅니다.","The chair taps Select on the iPad."],b:["질문선택 누르기","Tap Select"],t:()=>QA("#ipList .sel").slice(0,1),w:2000},
 {l:["스크린 확인","Screen"],m:["선택한 질문이 메인 스크린에 크게 뜹니다. 설문은 휴대폰 상단의 Feedback에서 응답합니다.","The selected question appears on the main screen. Surveys are under Feedback."],b:["Feedback 열어 보기","Open Feedback"],t:()=>QA("#vqQ .uph .tb>*").filter(x=>/Feedback/.test(x.textContent))}]});
/* 보팅 */
guide({id:"gdVt",fin:["완료 · 시작, 투표, 마감, 결과까지 한 문제를 진행하셨습니다. 다음 문제로 계속 진행해 보실 수 있습니다.","Done · One full voting round."],steps:[
 {l:["START","START"],m:["연자가 신호하면 스크린의 START를 누릅니다. 5초 카운트 후 보팅이 열립니다.","Press START on the screen; voting opens after a 5-second count."],b:["START 누르기","Press START"],t:"#vcStart",w:6200},
 {l:["투표","Vote"],m:["청중이 휴대폰에서 번호를 누릅니다. 마감 전까지 바꿀 수 있습니다.","The audience taps a number; it can change before closing."],b:["3번 누르기","Tap 3"],t:"#upCir button",a:()=>{const b=QA("#upCir button")[2];if(b)b.click()},w:2200},
 {l:["마감","Close"],m:["VOTING을 누르면 마감되고 결과가 나옵니다.","Press VOTING to close and show results."],b:["VOTING (마감)","Close voting"],t:"#vcClose",w:2600},
 {l:["다음 문제","Next"],m:["결과를 확인한 뒤 다음 문제로 넘어갑니다.","Move to the next question."],b:["다음 문제","Next question"],t:"#vcNext"}]});
/* E-Poster */
const epHome=()=>{const h=Q('#eps .v.on [data-go="home"]')||Q('#eps .v.on [data-go="list"]');if(h)h.click();const h2=Q('#eps .v.on [data-go="home"]');if(h2)h2.click()};
guide({id:"gdEp",fin:["완료 · 카테고리, 검색, 포스터 열람, 확대까지 DID에서 하는 그대로 체험하셨습니다.","Done · Category, search, open and zoom, just like the DID."],steps:[
 {l:["카테고리","Category"],m:["DID 첫 화면에서 분야를 고릅니다.","Pick a category on the DID home screen."],b:["첫 카테고리 누르기","Tap a category"],t:"#epCg [data-c]",a:()=>{const b=Q("#epCg [data-c]");if(b)b.click()}},
 {l:["검색","Search"],m:["제목·이름·소속·번호로 검색합니다.","Search by title, name, affiliation or number."],b:["P-00 검색해 보기","Search P-00"],t:"#epQ,#epS",a:()=>{const q=Q("#epQ");q.value="P-00";q.dispatchEvent(new Event("input",{bubbles:true}))}},
 {l:["포스터 열기","Open"],m:["목록에서 포스터를 누르면 크게 열립니다.","Tap a poster to open it."],b:["첫 포스터 열기","Open first poster"],t:()=>QA("#epLs [data-p]").slice(0,1)},
 {l:["확대","Zoom"],m:["확대 버튼으로 내용을 크게 봅니다.","Zoom in to read details."],b:["확대하기","Zoom"],t:"#epZ"},
 {l:["목록","List"],m:["LIST로 목록에 돌아가 다른 포스터를 봅니다.","Go back to the list."],b:["LIST 누르기","Tap LIST"],t:'#eps .v[data-v="det"] [data-go="list"]'}],
 reset:()=>{const q=Q("#epQ");if(q){q.value="";q.dispatchEvent(new Event("input",{bubbles:true}))}epHome()}});
/* 앱 */
const apGo=v=>{const pg=Q('#aps .v[data-v="page"]');if(pg&&pg.classList.contains("on"))Q("#apBk").click();setTimeout(()=>{const b=Q('#aps .v[data-v="home"] [data-go="'+v+'"]');if(b)b.click()},250)};
const apT=v=>()=>QA('#aps .v[data-v="home"] [data-go="'+v+'"]').slice(0,1);
guide({id:"gdAp",fin:["완료 · 로그인부터 프로그램, Now, 부스 스탬프, MY PAGE까지 둘러보셨습니다.","Done · You toured the main app menus."],steps:[
 {l:["로그인","Log in"],m:["등록할 때 쓴 이름과 휴대폰 번호로 로그인합니다.","Log in with the name and phone number used to register."],b:["LOGIN 누르기","Tap LOGIN"],t:"#apLogin",w:5200},
 {l:["프로그램","Program"],m:["세션별 프로그램과 강의를 확인합니다.","Check the program by session."],b:["프로그램 열기","Open Program"],t:apT("prog"),a:()=>apGo("prog"),w:2200},
 {l:["Now","Now"],m:["Now에서 지금 진행 중인 강의의 질문·보팅에 참여합니다.","Join Q&A and voting for the current talk in Now."],b:["Now 열기","Open Now"],t:apT("now"),a:()=>apGo("now"),w:2200},
 {l:["부스 스탬프","Stamps"],m:["부스를 돌며 스탬프를 모읍니다.","Collect booth stamps."],b:["부스 스탬프 열기","Open stamps"],t:apT("stamp"),a:()=>apGo("stamp"),w:2200},
 {l:["MY PAGE","MY PAGE"],m:["MY PAGE에서 내 QR과 즐겨찾기, 출결을 확인합니다.","See your QR, favorites and attendance in MY PAGE."],b:["MY PAGE 열기","Open MY PAGE"],t:apT("my"),a:()=>apGo("my"),w:2200}]});
/* 갈라디너 좌석 안내 (조작 함수는 js/more/gala-dinner.js의 window.__gd) */
const gdTg=()=>Q("#gdB tr.nw .tg")||Q("#gdB tr:not(.gded) .tg");
const gdSel=()=>{const r=QA("#gdB tr:not(.gded)").find(x=>x.querySelector("td.in"))||Q("#gdB tr:not(.gded)");const s=r&&r.querySelector("select");return s?[s]:[]};
guide({id:"gdGala",fin:["완료 · 엑셀 명단 업로드부터 테이블별 수정, 입구 PDP 자리 안내, 대상자 확인까지 진행해 보셨습니다. 연필 버튼으로 이름·소속 수정과 삭제·되돌리기도 눌러 보세요.","Done · From uploading the guest list to table edits, entrance PDP guidance and guest checks. Try the pencil button to edit, remove and undo as well."],steps:[
 {l:["명단 업로드","Upload"],m:["사전에 받은 테이블 번호·이름 엑셀을 올립니다. 72명이 12개 테이블에 배정됩니다.","Upload the Excel list of table numbers and names. 72 guests are assigned to 12 tables."],b:["엑셀 업로드","Upload Excel"],t:"#gdUp",w:1600},
 {l:["테이블 선택","Table"],m:["테이블 번호를 누르면 그 테이블 명단만 보입니다. 5번 테이블을 눌러 봅니다.","Tap a table number to see only its guests. Try table 5."],b:["5번 테이블 보기","Show table 5"],t:'#gdTb button[data-t="5"]',w:1400},
 {l:["참석자 추가","Add"],m:["현장에서 온 추가 참석자를 5번 테이블에 넣습니다. 참석자 추가를 누르고 이름·소속을 입력한 뒤 추가를 누릅니다.","Add a walk-in guest to table 5: press Add guest, type the name and affiliation, then press Add."],b:["참석자 추가 (가상 입력)","Add guest (sample)"],t:"#gdAddB",a:async()=>{Q("#gdAddB").click();await sleep(500);const r=Q("#gdB tr.gdnew");if(!r)return;r.querySelector('[name="n"]').value="이도윤";r.querySelector('[name="o"]').value="가나병원";await sleep(700);r.querySelector(".sv").click()},w:1800},
 {l:["명찰 태그","Tag"],m:["입구 PDP에서 명찰을 태그하면 이름과 테이블 번호가 10초간 표시되고 입장 인원이 올라갑니다. 방금 추가한 참석자의 태그를 눌러 봅니다.","Tag a badge at the entrance PDP: the name and table number show for 10 seconds and the entry count goes up. Tap Tag on the guest you just added."],b:["추가한 참석자 태그","Tag the new guest"],t:()=>[gdTg(),Q("#gdTag")],sc:"#gdSc",a:()=>{const b=gdTg()||Q("#gdTag");if(b)b.click()},w:3200},
 {l:["자리 변경","Move"],m:["입장한 참석자의 테이블 번호를 바꾸면 PDP 안내도 그 자리에서 바뀝니다. 테이블 칸을 7번으로 바꿔 봅니다.","Change an entered guest's table number and the PDP guidance updates on the spot. Try moving them to table 7."],b:["7번 테이블로 옮기기","Move to table 7"],t:gdSel,d:400,sc:"#gdSc",a:()=>{const s=gdSel()[0];if(!s)return;s.value="7";s.dispatchEvent(new Event("change",{bubbles:true}))},w:3400},
 {l:["대상자 확인","Not listed"],m:["명단에 없는 명찰을 태그하면 ‘대상자가 아닙니다’가 표시되고 입장 인원은 바뀌지 않습니다.","A badge that is not on the list shows ‘Not on the guest list’ and the entry count does not change."],b:["명단에 없는 명찰 태그","Tag an unlisted badge"],t:"#gdNo",sc:"#gdSc",a:()=>{Q("#gdNo").click()},w:2600}],
 reset:()=>{if(window.__gd)window.__gd.reset()}});
}
