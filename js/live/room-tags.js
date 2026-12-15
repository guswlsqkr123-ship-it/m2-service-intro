/* [퍼블·개발] 현황판: 룸 1–5 입실·퇴실 태그 기록 — 연동: 룸별 태그 기록을 API로 */
{
/* 실시간 현황판: 룸 1–5 입실·퇴실 태그 기록 */
const G=document.getElementById("lbrG");if(G){const $=id=>document.getElementById(id);
const RM=[["Room 1","그랜드홀","Session 2. Valve Disease Today",400,112,16],["Room 2","컨벤션홀 A","Stroke Prevention Update",220,66,9],["Room 3","컨벤션홀 B","Young Investigator Award",160,42,6],["Room 4","세미나룸 1","Echo Hands-on: Basic Views",60,28,3],["Room 5","세미나룸 2","Pediatric Cases Review",80,20,4]];
const NM=["홍*동","김*연","박*윤","이*호","정*린","최*우","한*수","오*진","서*아","강*민","윤*호","임*희","조*현","배*린","문*준"];
const L=RM.map(()=>[]);const rnd=n=>Math.floor(Math.random()*n);
function t(){const c=$("clock");return c?c.textContent.trim():"09:12"}
G.innerHTML=RM.map((r,i)=>`<div class="rmc" data-r="${i}"><div class="rh"><b>${r[0]}</b><span>${r[1]}</span></div><div class="rs" title="${r[2]}">${r[2]}</div><div class="rn"><b class="ri">0</b><small>명 재실 / ${r[3]}석</small></div><div class="rbar"><i></i></div><div class="rk"><span>입실 <b class="ra">0</b></span><span>퇴실 <b class="ro">0</b></span></div><ul></ul></div>`).join("");
const cards=[...G.children];
RM.forEach((r,i)=>{for(let k=0;k<4;k++)L[i].push([NM[rnd(NM.length)],Math.random()<.8?"i":"o",t()])});
function draw(i,fresh){const r=RM[i],c=cards[i];const ins=r[4]-r[5];c.querySelector(".ri").textContent=ins;c.querySelector(".ra").textContent=r[4];c.querySelector(".ro").textContent=r[5];c.querySelector(".rbar i").style.width=Math.min(100,ins/r[3]*100)+"%";
 c.querySelector("ul").innerHTML=L[i].slice(0,4).map((x,j)=>`<li class="${fresh&&j===0?"nw":""}"><span>${x[0]}</span><em class="${x[1]}">${x[1]==="i"?"입실":"퇴실"}</em><time>${x[2]}</time></li>`).join("");
 if(fresh){c.classList.add("fl");setTimeout(()=>c.classList.remove("fl"),600)}}
const tot2=()=>tot();function tot(){$("lbrIn").textContent=RM.reduce((a,r)=>a+r[4],0).toLocaleString();$("lbrOut").textContent=RM.reduce((a,r)=>a+r[5],0).toLocaleString()}
RM.forEach((_,i)=>draw(i,false));tot();
window.__rooms=function(T){const LV=window.__lb;const inside=LV?LV.A-LV.out:0;const brk=(T>=600&&T<620)||(T>=900&&T<920),lunch=T>=720&&T<780;const f=T<510?.15:lunch?.12:brk?.45:.82;const tot=RM.reduce((a,r)=>a+r[3],0);let left=Math.round(inside*f);RM.forEach((r,i)=>{let n=Math.min(Math.round(inside*f*r[3]/tot),Math.round(r[3]*.95),left);left-=n;const o=Math.round(n*(T<720?.12:.35));r[4]=n+o;r[5]=o;L[i]=[];for(let k=0;k<4;k++)L[i].push([NM[rnd(NM.length)],Math.random()<.8?"i":"o",t()]);draw(i,false)});tot2()};
setInterval(()=>{if(window.__lbPause)return;const n=1+rnd(2);for(let k=0;k<n;k++){const i=[0,0,1,1,2,3,4][rnd(7)],r=RM[i];const ins=r[4]-r[5];const LV=window.__lb,inRooms=RM.reduce((a,z)=>a+z[4]-z[5],0),cap=LV?LV.A-LV.out:1e9;const o=ins>r[3]*.9||inRooms>=cap*.85||Math.random()<.22;if(o&&ins>0)r[5]++;else r[4]++;L[i].unshift([NM[rnd(NM.length)],o&&ins>0?"o":"i",t()]);L[i].length=Math.min(L[i].length,8);draw(i,true)}tot()},2300);
}}
