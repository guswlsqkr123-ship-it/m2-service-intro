/* [퍼블] E-Poster: 키오스크 터치 키보드(한/영) */
{
/* E-Poster 키워드 영역을 누르면 키오스크 터치 키보드(한/영) */
const Q=document.getElementById("epQ"),S=document.getElementById("eps");if(Q&&S){
const kb=document.createElement("div");kb.className="kb";kb.setAttribute("aria-label","터치 키보드");S.appendChild(kb);
const KO=[["ㅂ","ㅈ","ㄷ","ㄱ","ㅅ","ㅛ","ㅕ","ㅑ","ㅐ","ㅔ"],["ㅁ","ㄴ","ㅇ","ㄹ","ㅎ","ㅗ","ㅓ","ㅏ","ㅣ"],["ㅋ","ㅌ","ㅊ","ㅍ","ㅠ","ㅜ","ㅡ"]];
const EN=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["z","x","c","v","b","n","m"]];
const NUM=["1","2","3","4","5","6","7","8","9","0"];
const CHO="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",JUNG="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ",JONG=" ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ";
const VV={"ㅗㅏ":"ㅘ","ㅗㅐ":"ㅙ","ㅗㅣ":"ㅚ","ㅜㅓ":"ㅝ","ㅜㅔ":"ㅞ","ㅜㅣ":"ㅟ","ㅡㅣ":"ㅢ"};
const TT={"ㄱㅅ":"ㄳ","ㄴㅈ":"ㄵ","ㄴㅎ":"ㄶ","ㄹㄱ":"ㄺ","ㄹㅁ":"ㄻ","ㄹㅂ":"ㄼ","ㄹㅅ":"ㄽ","ㄹㅌ":"ㄾ","ㄹㅍ":"ㄿ","ㄹㅎ":"ㅀ","ㅂㅅ":"ㅄ"};
const isC=c=>CHO.includes(c)||c==="ㄳ",isV=c=>JUNG.includes(c);
function compose(a){let o="",i=0;while(i<a.length){const c=a[i];
 if(CHO.includes(c)&&isV(a[i+1])){let v=a[i+1],j=i+2;if(VV[v+a[j]]){v=VV[v+a[j]];j++}
  let t="";if(JONG.includes(a[j])&&a[j]!==" "&&!isV(a[j+1])){t=a[j];j++;if(TT[t+a[j]]&&!isV(a[j+1])){t=TT[t+a[j]];j++}}
  o+=String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+(t?JONG.indexOf(t):0));i=j}
 else if(isV(c)&&VV[c+a[i+1]]){o+=VV[c+a[i+1]];i+=2}else{o+=c;i++}}return o}
let raw=[],ko=true,shift=false;
const row=(keys)=>`<div class="rw">${keys.map(k=>`<button type="button" data-k="${k}">${k}</button>`).join("")}</div>`;
function draw(){const L=ko?KO:EN.map(r=>r.map(k=>shift?k.toUpperCase():k));
 kb.innerHTML=`<div class="kt"><b id="epKv">${compose(raw)}</b><span>${ko?"한글":"English"}</span></div>`+row(NUM)+row(L[0])+row(L[1])+
 `<div class="rw"><button type="button" class="w${shift?" on":""}" data-a="shift">⇧</button>${L[2].map(k=>`<button type="button" data-k="${k}">${k}</button>`).join("")}<button type="button" class="w" data-a="bs">⌫</button></div>`+
 `<div class="rw"><button type="button" class="w" data-a="lang">${ko?"한/영":"한/영"}</button><button type="button" class="sp" data-k=" ">space</button><button type="button" class="w cl" data-a="clr">지우기</button><button type="button" class="w go" data-a="ok">검색</button><button type="button" class="w" data-a="close">닫기</button></div>`}
function sync(){Q.value=compose(raw);const v=document.getElementById("epKv");if(v)v.textContent=Q.value;Q.dispatchEvent(new Event("input",{bubbles:true}))}
function open(){if(!kb.classList.contains("on")){raw=[...Q.value];draw();kb.classList.add("on");Q.classList.add("kbf")}}
function close(){kb.classList.remove("on");Q.classList.remove("kbf")}
Q.addEventListener("focus",open);Q.addEventListener("click",open);
Q.addEventListener("input",e=>{if(e.isTrusted){raw=[...Q.value];const v=document.getElementById("epKv");if(v)v.textContent=Q.value}});
kb.addEventListener("pointerdown",e=>e.preventDefault());
kb.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;b.classList.add("pr");setTimeout(()=>b.classList.remove("pr"),120);
 const k=b.dataset.k,a=b.dataset.a;
 if(k!==undefined){let ch=k;if(ko&&shift){const m={"ㅂ":"ㅃ","ㅈ":"ㅉ","ㄷ":"ㄸ","ㄱ":"ㄲ","ㅅ":"ㅆ","ㅐ":"ㅒ","ㅔ":"ㅖ"};ch=m[k]||k}raw.push(ch);if(shift){shift=false;draw()}sync();return}
 if(a==="bs"){raw.pop();sync()}else if(a==="clr"){raw=[];sync()}else if(a==="shift"){shift=!shift;draw()}else if(a==="lang"){ko=!ko;shift=false;draw()}
 else if(a==="ok"){document.getElementById("epS").click();close()}else if(a==="close")close()});
document.getElementById("epC").addEventListener("click",()=>{raw=[];const v=document.getElementById("epKv");if(v)v.textContent=""});
S.addEventListener("click",e=>{if(kb.classList.contains("on")&&!e.target.closest(".kb")&&e.target!==Q)close()});
}}
