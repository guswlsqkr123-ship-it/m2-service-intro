/* [퍼블·개발] 현황판: 입장·퇴장 시각으로 제외 시간·평점 계산 — 연동: 입장·퇴장 기록을 API로 */
{
/* 평점 기준: 입장·퇴장 시각을 지정해 제외시간과 평점 계산 */
const W=document.getElementById("crc");if(W){const crd=W.closest(".crd"),tl=document.getElementById("crdTl"),I=document.getElementById("crcIn"),O=document.getElementById("crcOut"),R=document.getElementById("crcR");
const S=510,E=1050,EX=[[600,620,"브레이크","Break"],[720,780,"점심","Lunch"],[900,920,"브레이크","Break"]];
const sel=document.createElement("em");sel.className="sel";tl.appendChild(sel);
const f=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const en=()=>document.documentElement.classList.contains("en");
function hm(m,e){const h=Math.floor(m/60),n=m%60;return e?(h?h+"h ":"")+n+"m":(h?h+"시간 ":"")+n+"분"}
function calc(src){let a=+I.value,b=+O.value;if(a>b){if(src===I)O.value=b=a;else I.value=a=b}
 document.getElementById("crcInO").textContent=f(a);document.getElementById("crcOutO").textContent=f(b);
 sel.style.left=((a-S)/(E-S)*100)+"%";sel.style.width=((b-a)/(E-S)*100)+"%";
 const e=en(),hit=EX.map(([x,y,k,ke])=>[Math.max(0,Math.min(b,y)-Math.max(a,x)),x,y,e?ke:k]).filter(z=>z[0]>0);const ex=hit.reduce((s,z)=>s+z[0],0),stay=b-a,cr=stay-ex,pt=Math.min(6,Math.floor(cr/60));
 const xl=hit.length?hit.map(z=>`${z[3]} ${f(z[1])}–${f(z[2])} (${z[0]}${e?"m":"분"})`).join(", "):(e?"none":"없음");
 R.innerHTML=e?`Stay <b>${hm(stay,1)}</b> − Excluded <span class="xs">${ex}m</span> = Credited <b>${hm(cr,1)}</b> <span class="pt">${pt} pts</span><br><small>Excluded: ${xl}</small>`
  :`체류 <b>${hm(stay)}</b> − 제외 <span class="xs">${ex}분</span> = 인정 <b>${hm(cr)}</b> <span class="pt">${pt}점</span><br><small>제외된 시간: ${xl}</small>`}
W.addEventListener("click",ev=>{const btn=ev.target.closest(".crc-m button");if(!btn)return;const on=btn.dataset.m==="set";W.classList.toggle("on",on);crd.classList.toggle("cset",on);W.querySelectorAll(".crc-m button").forEach(x=>x.setAttribute("aria-pressed",String(x===btn)));if(on)calc()});
I.addEventListener("input",()=>calc(I));O.addEventListener("input",()=>calc(O));
new MutationObserver(()=>{if(W.classList.contains("on"))setTimeout(calc,30)}).observe(document.documentElement,{attributes:true,attributeFilter:["class","lang"]});
calc();}
}
