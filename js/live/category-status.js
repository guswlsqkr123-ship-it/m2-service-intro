/* [퍼블] 현황판: 구분별 출결 현황 */
{
/* 구분별 출결 현황: 상단 입장·퇴장 수에 맞춰 구분별로 나눠 표시 */
const G=document.getElementById("grp");if(G){
const rows=[["전문의",.44,.5],["전공의",.24,.2],["간호사",.12,.12],["의료기사",.08,.08],["기타",.12,.1]];
G.innerHTML='<div class="rt"><div class="rt-n"><span>사전등록 <b id="grpPre">0</b>명</span><span>현장등록 <b id="grpSite">0</b>명</span></div><div class="rt-b"><i id="grpPreB"></i></div></div>'+rows.map(r=>`<div class="r"><b>${r[0]}</b><s><i></i><u></u></s><em><strong>0</strong>명 · 퇴장 <span>0</span></em></div>`).join("")+'<div class="grp-lg"><span>입장</span><span class="o">퇴장</span></div>';
const R=[...G.querySelectorAll(".r")];const num=id=>parseInt((document.getElementById(id)||{}).textContent.replace(/\D/g,""))||0;
let prev=[];
function split(n,ws){const a=ws.map(w=>Math.floor(n*w));a[0]+=n-a.reduce((x,y)=>x+y,0);return a}
function upd(){const inn=num("kIn"),out=num("kOut");if(!inn)return;const LV=window.__lb,site=LV?Math.round(inn*LV.O/(LV.O+LV.P)):num("kSite"),pre=Math.max(0,inn-site);document.getElementById("grpPre").textContent=pre;document.getElementById("grpSite").textContent=site;document.getElementById("grpPreB").style.width=(pre/inn*100)+"%";const a=split(inn,rows.map(r=>r[1])),o=split(out,rows.map(r=>r[2]));const mx=Math.max(...a);
 R.forEach((r,k)=>{const st=r.querySelector("strong");if(prev[k]!==undefined&&prev[k]!==a[k]){st.classList.remove("bump");void st.offsetWidth;st.classList.add("bump")}st.textContent=a[k];r.querySelector("span").textContent=o[k];r.querySelector("i").style.width=(a[k]/mx*100)+"%";r.querySelector("u").style.width=(o[k]/mx*100)+"%"});prev=a}
setTimeout(upd,600);setInterval(upd,1000);}
}
