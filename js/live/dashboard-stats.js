/* [퍼블·개발] 현황판: 등록자(사전·현장)·QR 출결 통계 — 연동: 집계 값을 주기 호출로 갱신 */
{
/* 실시간 현황판: 등록자(사전·현장)와 QR 출결 통계 */
const B=document.getElementById("lbd");if(B){const $=id=>document.getElementById(id);
const pre=[450,280,160,100,90],on=[70,30,30,20,10],att=[118,74,42,25,21],H={8:186,9:94};let out=0,onT=0,rec=[],last=-1,sec=0;
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt=n=>n.toLocaleString();const sum=a=>a.reduce((x,y)=>x+y,0);
function cur(){const m=($("clock")||{}).textContent?.match(/(\d+):(\d+)/);return m?+m[1]*60+ +m[2]:552}
function flip(el,str){str=String(str);const cs=[...str];while(el.children.length<cs.length)el.prepend(document.createElement("i"));while(el.children.length>cs.length)el.firstChild.remove();if(el.childNodes.length!==el.children.length)[...el.childNodes].forEach(n=>{if(n.nodeType===3)n.remove()});cs.forEach((c,i)=>{const d=el.children[i];d.className=/\d/.test(c)?"":"sp";if(d.textContent!==c){d.textContent=c;if(!RM){d.classList.remove("go");void d.offsetWidth;d.classList.add("go")}}})}
function set(id,v){const e=$(id);if(!e)return;const t=typeof v==="number"?fmt(v):v;if(e.classList.contains("lbf")){if(e.dataset.v!==t){e.dataset.v=t;flip(e,t)}return}if(e.textContent!==t){e.textContent=t;if(!RM&&e.tagName==="B"){e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")}}}
const HIS=[];let lastA=-1;
function draw(){const P=sum(pre),O=sum(on),T=P+O,A=sum(att),rate=T?A/T*100:0,r1=rate.toFixed(1);
 set("lbTot",T);set("lbPre",P);set("lbPreP",(P/T*100).toFixed(1)+"%");set("lbOn",O);set("lbOnT",onT);set("lbAtt",A);set("lbRate",r1);set("lbRate2",r1);set("lbIn",Math.max(0,A-out));set("lbOut",out);
 const t=cur();rec=rec.filter(x=>t-x[0]<10);set("lbRec","+"+sum(rec.map(x=>x[1])));
 $("lbArc").style.strokeDashoffset=(314.16*(1-rate/100)).toFixed(1);{const a=rate/100*2*Math.PI;const d=$("lbTd");d.setAttribute("cx",(60+50*Math.cos(a)).toFixed(2));d.setAttribute("cy",(60+50*Math.sin(a)).toFixed(2))}
 if(lastA>=0&&A>lastA&&!RM){const pl=$("lbPls");pl.textContent="+"+(A-lastA);pl.classList.remove("go");void pl.offsetWidth;pl.classList.add("go");const dn=$("lbDn");dn.classList.remove("hit");void dn.offsetWidth;dn.classList.add("hit")}lastA=A;
 HIS.push(rate);if(HIS.length>40)HIS.shift();if(HIS.length>1){const mn=Math.min(...HIS)-.3,mxr=Math.max(...HIS)+.3,X=i=>(i/(HIS.length-1)*200).toFixed(1),Y=v=>(40-(v-mn)/(mxr-mn)*36).toFixed(1);const pts=HIS.map((v,i)=>X(i)+","+Y(v));$("lbSl").setAttribute("d","M"+pts.join(" L"));$("lbSa").setAttribute("d","M0,44 L"+pts.join(" L")+" L200,44 Z");$("lbSd").setAttribute("cx",200);$("lbSd").setAttribute("cy",Y(HIS[HIS.length-1]));set("lbTrend",(rate-HIS[0]>=0?"+":"")+(rate-HIS[0]).toFixed(1)+"%p")}set("lbLa",A);set("lbLn",T-A);
 $("lbSbP").style.flexGrow=P;$("lbSbO").style.flexGrow=O;set("lbSbPt",P);set("lbSbOt",O);
 [...$("lbCats").children].forEach((r,i)=>{const g=pre[i]+on[i],p=g?att[i]/g*100:0;r.querySelector(".cb i").style.width=p+"%";r.querySelector(".ca").textContent=fmt(att[i]);r.querySelector(".cg").textContent=fmt(g);r.querySelector(".cp b").textContent=Math.round(p);r.title=`${r.querySelector(".cn").textContent} · ${fmt(att[i])} / ${fmt(g)} (${Math.round(p)}%)`});
 const hn=Math.floor(t/60),mx=Math.max(60,...Object.values(H));[...$("lbHrs").children].forEach(b=>{const h=+b.dataset.h,v=H[h]||0;b.querySelector("i").style.height=(v/mx*82)+"%";b.querySelector(".hv").textContent=v;b.classList.toggle("now",h===hn);b.classList.toggle("z",!v)});
 const s2=t*60+sec;set("lbUpd",String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")+":"+String(sec).padStart(2,"0"))}
function pick(){const w=pre.map((p,i)=>Math.max(0,p+on[i]-att[i]));const tot=sum(w);if(!tot)return -1;let r=Math.random()*tot;for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 0}
const PROF={8:186,9:330,10:170,11:110,12:35,13:95,14:50,15:30,16:15,17:5},BASEON=[70,30,30,20,10],WF=[1,1.05,.95,.9,.85];
function tick(){if(window.__lbPause)return;const t=cur();sec=(sec+17)%60;const lunch=t>=720&&t<780;const rt=(PROF[Math.floor(t/60)]||0)/60*1.6;const n=Math.floor(rt+Math.random());let got=0;
 for(let k=0;k<n;k++){if(Math.random()<.14){const c=pick();if(c>=0){on[c]++;onT++}}const c=pick();if(c<0)break;att[c]++;got++;const h=Math.floor(t/60);H[h]=(H[h]||0)+1}
 if(got)rec.push([t,got]);if(t>=720&&Math.random()<.12)out++;draw()}
function aAt(t){let a=0;for(let h=8;h<18;h++){const v=PROF[h]||0;const f=Math.max(0,Math.min(1,(t-h*60)/60));a+=v*f}return Math.round(a)}
function dist(n,w){const tw=w.reduce((x,y)=>x+y,0),a=w.map(x=>Math.floor(n*x/tw));let r=n-a.reduce((x,y)=>x+y,0);for(let i=0;r>0;i=(i+1)%a.length,r--)a[i]++;return a}
window.__lbSet=function(T){const A=aAt(T),oT=Math.round(A*.1);onT=oT;const oa=dist(oT,BASEON);for(let i=0;i<5;i++)on[i]=BASEON[i]+oa[i];
 const g=pre.map((p,i)=>(p+on[i])*WF[i]);const aa=dist(A,g);for(let i=0;i<5;i++)att[i]=Math.min(aa[i],pre[i]+on[i]);
 Object.keys(H).forEach(k=>delete H[k]);for(let h=8;h<18;h++){const v=Math.round((PROF[h]||0)*Math.max(0,Math.min(1,(T-h*60)/60)));if(v)H[h]=v}
 out=T<720?0:Math.round(A*Math.min(1,(T-720)/330)*.55);
 rec=[];for(let k=0;k<10;k++){const d=aAt(T-k)-aAt(T-k-1);if(d>0)rec.push([T-k,d])}
 HIS.length=0;const tot=sum(pre)+sum(on);for(let k=39;k>=0;k--)HIS.push(aAt(T-k*2)/tot*100);lastA=-1;sec=0;draw()};
draw();setInterval(tick,2000);
window.__lb={get A(){return sum(att)},get O(){return sum(on)},get P(){return sum(pre)},get out(){return out},get T(){return cur()},H,add(){const c=pick();if(c<0)return;att[c]++;const t=cur(),h=Math.floor(t/60);H[h]=(H[h]||0)+1;rec.push([t,1]);draw()},exit(){if(out<sum(att)){out++;draw()}}};
const tip=$("lbTip");$("lbHrs").addEventListener("mousemove",e=>{const b=e.target.closest(".hb");if(!b){tip.hidden=true;return}const pr=b.closest(".pn").getBoundingClientRect(),br=b.getBoundingClientRect();const h=+b.dataset.h;tip.textContent=(document.documentElement.classList.contains("en")?`${h}:00–${h+1}:00 · ${H[h]||0} check-ins`:`${h}시대 · ${H[h]||0}명 입장`);tip.style.left=(br.left-pr.left+br.width/2)+"px";tip.style.top=(br.top-pr.top+br.height*0.3)+"px";tip.hidden=false});
$("lbHrs").addEventListener("mouseleave",()=>tip.hidden=true);

}}
