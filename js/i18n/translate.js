/* [퍼블] 국문/영문 전환: 사전(dictionary-en.js) 기반으로 화면 문구를 바꿈 */
{
/* 국문/영문 전환: 접속 시 언어 선택, 영문은 사전 기반으로 화면 문구를 바꿈 */
const D=window.M2_I18N_EN||{};;
const H=/[가-힣]/,HG=/[가-힣]/,RUN=/[가-힣][^<>"`\n{}$']*/g;
const DOW={"월":"Mon","화":"Tue","수":"Wed","목":"Thu","금":"Fri","토":"Sat","일":"Sun"},MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const PRE=[[/LOGIN을 눌러 로그인해 보세요/g,"Tap LOGIN to log in"],[/(\d+)일차 이후/g,"Day $1 or later"],[/(\d+)일차/g,"Day $1"],[/(\d+)번에 투표했어요\./g,"You voted $1."],[/(\d+)번을 선택했어요\./g,"You chose $1."],[/(\d+)번 문항에 답해 주세요\./g,"Please answer question $1."],[/(\d+)\s?번 응답이 전송되었습니다/g,"Answer $1 sent"],[/오전 (\d{1,2}:\d{2})/g,"$1 AM"],[/오후 (\d{1,2}:\d{2})/g,"$1 PM"],[/(\d+)시간 (\d+)분/g,"$1h $2m"]];
const UNIT=[[/(\d{4})년\s?(\d{1,2})월\s?(\d{1,2})일/g,(m,y,mo,d)=>MON[mo-1]+" "+d+", "+y],[/(\d{1,2})월\s?(\d{1,2})일/g,(m,mo,d)=>MON[mo-1]+" "+d],[/\((월|화|수|목|금|토|일)\)/g,(m,x)=>"("+DOW[x]+")"],[/(\d+)일/g,"$1"],[/(\d{4})년/g,"$1"],[/(\d+)번/g,"No. $1"],[/([\d,]+)명/g,"$1"],[/(\d+)분/g,"$1 min"],[/(\d+)점/g,"$1 pts"],[/(\d+)시/g,"$1:00"],[/([\d,]+)건/g,"$1"],[/(\d+)개/g,"$1"],[/(\d+)회/g,"$1×"],[/([\d,]+)원/g,"$1 won"],[/(\d+)세/g,"$1"],[/(\d+)대/g,"$1 units"],[/(\d+)석/g,"$1 seats"],[/(\d+)장/g,"$1"]];
const BY={};Object.keys(D).sort((a,b)=>b.length-a.length).forEach(k=>{(BY[k[0]]=BY[k[0]]||[]).push(k)});
const LB=/[A-Za-z0-9)\]%]/,ST=/^[A-Za-z(#]/,RA=/[A-Za-z0-9(]/,EN_=/[A-Za-z0-9.)]$/;
const pad=(t,b,a)=>{if(t&&b&&LB.test(b)&&ST.test(t))t=" "+t;if(t&&a&&RA.test(a)&&EN_.test(t))t+=" ";return t};
function greedy(m,prev,next){let o="",i=0;
 while(i<m.length){const c=m[i];
  const pv=i?m[i-1]:prev;if(HG.test(c)&&(i===0||!HG.test(m[i-1]))&&pv!=="*"){const L=BY[c];let hit=null;
   if(L)for(const k of L){if(m.startsWith(k,i)){const e=m[i+k.length];if((e===undefined||!HG.test(e))&&e!=="*"){hit=k;break}}}
   if(hit){o+=pad(D[hit],i?m[i-1]:prev,i+hit.length<m.length?m[i+hit.length]:next);i+=hit.length;continue}}
  o+=c;i++}
 return o}
function tr(s,pc){if(!H.test(s))return s;pc=pc||"";
 {const w=s.trim();if(w&&Object.prototype.hasOwnProperty.call(D,w))return s.replace(w,s.startsWith(w)?pad(D[w],pc,""):D[w])}
 for(const [re,v] of PRE)s=s.replace(re,v);
 s=s.replace(RUN,(m,off,str)=>{const k=m.trimEnd(),tail=m.slice(k.length),prev=str[off-1]||(off?"":pc);
  if(k.length<=2&&/\d/.test(prev))return m;if(prev==="*"||(!tail&&str[off+m.length]==="*"))return m;
  if(Object.prototype.hasOwnProperty.call(D,k))return pad(D[k],prev,tail?"":(str[off+m.length]||""))+tail;
  return m});
 if(!H.test(s))return s;
 for(const [re,v] of UNIT)s=s.replace(re,v);
 if(!H.test(s))return s;
 return s.replace(RUN,(m,off,str)=>greedy(m,str[off-1]||(off?"":pc),str[off+m.length]||""))}
const AT=["placeholder","title","aria-label","alt"],ORIG=new Map(),AO=new Map(),LAST=new WeakMap();let EN=false;
function pch(n){let x=n;for(let i=0;i<3&&x;i++){const ps=x.previousSibling;if(ps){const t=ps.textContent;return t?t[t.length-1]:""}x=x.parentNode}return ""}
function tn(n){const v=n.nodeValue;if(!v||!H.test(v))return;const t=tr(v,/^[\uac00-\ud7a3]/.test(v)?pch(n):"");if(t!==v){if(!ORIG.has(n))ORIG.set(n,v);LAST.set(n,t);n.nodeValue=t}}
function te(el){for(const a of AT){const v=el.getAttribute(a);if(v&&H.test(v)){const t=tr(v);if(t!==v){let o=AO.get(el);if(!o){o={};AO.set(el,o)}if(!(a in o))o[a]=v;el.setAttribute(a,t)}}}}
const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1};
function walk(r){if(!r)return;if(r.nodeType===3){if(!(r.parentNode&&SKIP[r.parentNode.nodeName]))tn(r);return}if(r.nodeType!==1||SKIP[r.nodeName])return;
 te(r);const w=document.createTreeWalker(r,5,{acceptNode:n=>n.nodeType===1&&SKIP[n.nodeName]?2:1});let n;while(n=w.nextNode()){if(n.nodeType===3)tn(n);else te(n)}r.querySelectorAll("textarea[placeholder]").forEach(te)}
const mo=new MutationObserver(ms=>{if(!EN)return;for(const m of ms){
 if(m.type==="characterData"){const n=m.target;if(LAST.get(n)===n.nodeValue)continue;ORIG.delete(n);if(!(n.parentNode&&SKIP[n.parentNode.nodeName]))tn(n)}
 else if(m.type==="attributes"){const el=m.target,o=AO.get(el);if(o&&m.attributeName in o&&!H.test(el.getAttribute(m.attributeName)||""))continue;if(o)delete o[m.attributeName];te(el)}
 else m.addedNodes.forEach(walk)}});
const html=document.documentElement;
function setLang(l){const en=l==="en";try{sessionStorage.setItem("m2lang",l)}catch(_){}
 document.querySelectorAll("[data-lsw]").forEach(b=>{b.innerHTML=en?'<span><i class="ico ico-globe"></i></span><b>KOR</b>':'<span><i class="ico ico-globe"></i></span><b>ENG</b>';b.setAttribute("aria-label",en?"한국어로 보기":"View in English")});
 if(en===EN)return;EN=en;html.classList.toggle("en",en);html.lang=en?"en":"ko";
 if(en){walk(document.body);document.querySelectorAll("textarea").forEach(t=>{const v=t.value.trim();if(D[v]){t.dataset.ko=t.value;t.value=D[v]}});mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT})}
 else{mo.disconnect();ORIG.forEach((v,n)=>{if(n.isConnected&&LAST.get(n)===n.nodeValue)n.nodeValue=v});AO.forEach((o,el)=>{for(const a in o)el.setAttribute(a,o[a])});ORIG.clear();AO.clear();document.querySelectorAll("textarea[data-ko]").forEach(t=>{if(D[t.dataset.ko]===t.value)t.value=t.dataset.ko;delete t.dataset.ko})}}
document.querySelectorAll("[data-lsw]").forEach(b=>b.addEventListener("click",()=>setLang(EN?"ko":"en")));
let saved=null;try{saved=sessionStorage.getItem("m2lang")}catch(_){}
setLang(saved||"ko");
}
