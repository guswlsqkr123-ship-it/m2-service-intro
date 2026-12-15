/* [퍼블] 출결: 강의장별 올인원 PC 출결 데모(1 참가자 → 2 시각 → 3 QR 찍기) */
{
/* 룸별 올인원 PC 출결 데모: 첫 태그 = 입장, 다음 태그 = 퇴장(확인), 점심 12:00–13:00·브레이크 10:00–10:20, 15:00–15:20 제외, 60분당 1점, 최대 6점 */
const R=document.getElementById("rpc");if(R){
const $$=id=>document.getElementById(id);
const mk=x=>x.length<=2?x[0]+"*":x[0]+"*".repeat(x.length-2)+x[x.length-1];
const P=[{n:"홍길동",o:"가람대학교병원"},{n:"김서연",o:"한울의료원"},{n:"박도윤",o:"새솔병원"},{n:"이준호",o:"다온병원",up:1}];
const st={};let room="Room 1",sel=0,back=0;
const key=()=>room+"|"+sel;
const hm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const dur=m=>Math.floor(m/60)+"시간 "+String(m%60).padStart(2,"0")+"분";
const now=()=>+$$("rpcR").value;
const EN=()=>document.documentElement.classList.contains("en"),tt=(ko,en)=>EN()?en:ko;
const durL=m=>EN()?Math.floor(m/60)+"h "+String(m%60).padStart(2,"0")+"m":dur(m);
/* 선택한 참가자에게 다음 태그가 무엇으로 기록되는지 미리 보여 줌 */
function nx(){const p=P[sel],r=st[key()],t=now(),nm=mk(p.n);let go,msg,s=[0,0,0],v=["–","–","–"];
 if(p.up){go=tt(nm+" · QR 찍기",nm+" · Scan QR");msg=tt("미입금 참가자는 출결이 기록되지 않고 등록데스크 결제 안내가 표시됩니다.","Unpaid participants are not recorded; the screen sends them to the registration desk.")}
 else if(!r){go=tt(nm+" · 입장 찍기",nm+" · Scan to check in");msg=tt(`지금 찍으면 <b>${hm(t)} 입장</b>으로 기록됩니다.`,`Scanning now records <b>check-in at ${hm(t)}</b>.`)}
 else{s[0]=1;v[0]=hm(r.in);
  if(r.out!=null){s[1]=s[2]=1;v[1]=hm(r.out);v[2]=calc(r.in,r.out).pt+tt("점"," pt")}
  go=r.out!=null?tt(nm+" · 퇴장 다시 찍기",nm+" · Scan out again"):tt(nm+" · 퇴장 찍기",nm+" · Scan to check out");
  if(t<=r.in)msg=tt(`입장(${hm(r.in)})보다 늦은 시각으로 옮긴 뒤 찍어 주세요.`,`Move the time past check-in (${hm(r.in)}) first.`);
  else{const c=calc(r.in,t);msg=tt(`지금 찍으면 <b>${hm(t)} 퇴장</b> · 인정 ${durL(c.cr)} · <b>평점 ${c.pt}점</b>${r.out!=null?" (마지막 태그 기준으로 바뀜)":""}`,`Scanning now records <b>check-out at ${hm(t)}</b> · ${durL(c.cr)} counted · <b>${c.pt} credit${c.pt===1?"":"s"}</b>${r.out!=null?" (last scan counts)":""}`)}}
 $$("rpcGoT").textContent=go;$$("rpcNx").innerHTML=msg;
 const L=[tt("입장","In"),tt("퇴장","Out"),tt("평점","Credits")];
 $$("rpcTrk").innerHTML=L.map((l,i)=>`<li class="${s[i]?"on":""}${!s[i]&&(i===0||s[i-1])&&!p.up?" nx":""}"><span>${l}</span><b>${v[i]}</b></li>`).join("")}
function idle(){$$("rpcBd").innerHTML=`<div class="rm">${room}</div><div class="msg">우측 QR 리더기에<br>명찰의 QR코드를 <em>인식</em>시켜주세요.</div><i class="arr"></i>`}
function calc(a,b){const stay=b-a;const ex=[[600,620],[720,780],[900,920]].reduce((s,[x,y])=>s+Math.max(0,Math.min(b,y)-Math.max(a,x)),0);const cr=stay-ex;return{stay,ex,cr,pt:Math.min(6,Math.floor(cr/60))}}
function ppl(){$$("rpcPpl").innerHTML=P.map((p,i)=>{const r=st[room+"|"+i];const s=p.up?'<span class="st up">미입금</span>':!r?'<span class="st">미입장</span>':r.out==null?`<span class="st in">입장 ${hm(r.in)}</span>`:`<span class="st out">퇴장 ${hm(r.out)}</span>`;return `<button type="button" aria-pressed="${i===sel}" data-i="${i}">${mk(p.n)}${s}<small>${mk(p.o)}</small></button>`}).join("");nx()}
function log(nw){const rows=P.map((p,i)=>[p,st[room+"|"+i],i]).filter(x=>x[1]);
 $$("rpcLog").innerHTML=rows.length?rows.map(([p,r,i])=>{if(r.up)return `<tr class="${i===nw?"nw":""} upr"><td>${mk(p.n)}</td><td>${hm(r.at)}</td><td colspan="4" class="up"><i class="ico ico-warn"></i> 미입금 · 출결 미반영 (등록데스크 결제 안내)</td></tr>`;const c=r.out!=null?calc(r.in,r.out):null;return `<tr class="${i===nw?"nw":""}"><td>${mk(p.n)}</td><td>${hm(r.in)}</td><td>${r.out!=null?hm(r.out):"-"}</td><td>${c?dur(c.stay):"-"}</td><td>${c?dur(c.cr):"-"}</td><td class="pt">${c?c.pt+"점":"-"}</td></tr>`}).join(""):'<tr class="em"><td colspan="6">아직 기록이 없습니다.</td></tr>';$$("rpcRoomL").textContent=room}
function tag(){const rd=$$("rpcScan");rd.classList.add("tapped");rd.classList.remove("beam");void rd.offsetWidth;rd.classList.add("beam");
 const p=P[sel],k=key(),t=now();let r=st[k];clearTimeout(back);let h;
 if(p.up){st[k]={up:1,at:t};h=`<div class="ok bad"><div class="ic">!</div><h5>미입금 상태입니다</h5><div class="nm">${mk(p.n)} · ${mk(p.o)}</div><div class="tm"><span>등록비 결제 후 출결이 기록됩니다<b style="color:#d23048;font-size:14px">등록데스크로 안내</b></span></div></div>`}
 else if(!r){st[k]=r={in:t,out:null};h=`<div class="ok"><div class="ic">✓</div><h5>입장 되었습니다</h5><div class="nm">${mk(p.n)} · ${mk(p.o)}</div><div class="tm"><span>입장시간<b>${hm(t)}</b></span></div></div>`}
 else if(t<=r.in){h=`<div class="ok"><div class="msg warn">입장 시각보다 늦은 시각으로 옮긴 뒤<br>다시 찍어 주세요.</div></div>`}
 else{r.out=t;const c=calc(r.in,t);h=`<div class="ok out"><div class="ic">✓</div><h5>확인되었습니다</h5><div class="nm">${mk(p.n)} · ${mk(p.o)}</div><div class="tm"><span>입장<b>${hm(r.in)}</b></span><span>퇴장<b>${hm(t)}</b></span><span>체류<b>${dur(c.stay)}</b></span>${c.ex?`<span class="x">제외<b>${c.ex}분</b></span>`:""}<span class="pt">평점<b>${c.pt}점</b></span></div></div>`}
 setTimeout(()=>{$$("rpcBd").innerHTML=h;ppl();log(sel);back=setTimeout(idle,5200)},450)}
const tm=()=>{$$("rpcT").textContent=hm(now());R.querySelectorAll(".rpc-qk button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.t===now()));nx()};
$$("rpcR").addEventListener("input",tm);
R.querySelector(".rpc-qk").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$$("rpcR").value=b.dataset.t;tm()});
new MutationObserver(nx).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
$$("rpcPpl").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;sel=+b.dataset.i;ppl()});
R.querySelector(".rpc-rooms").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;room=b.dataset.r;R.querySelectorAll(".rpc-rooms button").forEach(x=>x.setAttribute("aria-pressed",x===b));clearTimeout(back);idle();ppl();log()});
$$("rpcGo").addEventListener("click",tag);$$("rpcScan").addEventListener("click",tag);
tm();idle();ppl();
}}
