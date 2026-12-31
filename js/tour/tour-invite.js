/* [퍼블] 체험 초대 카드 */
{
/* 체험 초대: 페이지 진입 후 한 번 묻기. 입력값은 체험 화면에서만 쓰고 저장·전송하지 않음 */
const EN=()=>document.documentElement.classList.contains("en"),t=(k,e)=>EN()?e:k;
let asked=false;/* 방문(탭)마다 1회만: 한 번 뜬 뒤에는 새로고침해도 다시 뜨지 않음 */try{asked=sessionStorage.getItem("m2TourOnce")==="1"}catch(e){}
const C=document.createElement("div");C.className="tinv";C.setAttribute("role","dialog");C.setAttribute("aria-label","체험 안내");
function html(){C.innerHTML=`<button type="button" class="tix" aria-label="${t("닫기","Close")}">✕</button><b>${t("M2community CONGRESS 2026에 참가해 보시겠어요?","Would you like to attend M2community CONGRESS 2026?")}</b><p>${t("참가자는 본인 이름과 소속으로 등록하고 행사장에 참석하는 하루를 체험하고, 주최자는 학회·사무국·PCO 또는 행사 담당자의 입장에서 사전 준비부터 결과보고까지 체험해 보세요.","Attendees: register under your own name and attend the event on site. Organizers (society, secretariat, PCO or event managers): from setup to the final report.")}</p><div class="tif"><input id="tiNm" maxlength="10" placeholder="${t("이름","Name")}" autocomplete="off"><input id="tiOg" maxlength="20" placeholder="${t("소속","Affiliation")}" autocomplete="off"></div><div class="tib"><button type="button" class="tiy">${t("참가자로 체험","As attendee")}</button><button type="button" class="tio">${t("주최자로 체험","As organizer")}</button><button type="button" class="tin">${t("다음에","Later")}</button></div><small>${t("입력한 내용은 이 화면에서만 쓰이고 저장·전송되지 않습니다. 비워 두시면 가상 참가자로 진행됩니다.","Nothing is saved or sent. Leave blank to use a sample participant.")}</small>`}
html();document.body.appendChild(C);
const F=document.createElement("button");F.type="button";F.className="ftour";F.id="ftour";
const fh=()=>{F.setAttribute("aria-label",t("행사 체험하기","Try the event"));F.innerHTML=`<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M8 1.5 12 6l4-4.5" fill="none" stroke="#c8a96a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="6" width="18" height="21" rx="3.5" fill="#fff" stroke="#c8a96a" stroke-width="1.6"/><path d="M3 9.5A3.5 3.5 0 0 1 6.5 6h11A3.5 3.5 0 0 1 21 9.5V11H3z" fill="#2f7de0"/><circle cx="9" cy="16.5" r="1.4" fill="#13233f"/><circle cx="15" cy="16.5" r="1.4" fill="#13233f"/><path d="M9.5 20q2.5 2 5 0" fill="none" stroke="#13233f" stroke-width="1.4" stroke-linecap="round"/></svg><b>${t("체험","Try")}</b><em>${t("행사 체험하기","Try the event")}</em>`};fh();document.body.appendChild(F);
const fabOn=()=>{F.classList.add("show","hi");clearTimeout(F._t);F._t=setTimeout(()=>F.classList.remove("hi"),3200)};
F.addEventListener("click",()=>{F.classList.remove("show","hi");C.classList.add("on");setTimeout(()=>{const x=C.querySelector("#tiNm");if(x&&matchMedia("(hover:hover)").matches)x.focus()},300)});
new MutationObserver(fh).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
const done=(fb)=>{C.classList.remove("on");if(fb)fabOn()};
C.addEventListener("click",e=>{if(e.target.closest(".tix,.tin")){done(1);return}if(e.target.closest(".tiy")){const n=C.querySelector("#tiNm").value.trim(),o=C.querySelector("#tiOg").value.trim();C.querySelector("#tiNm").value="";C.querySelector("#tiOg").value="";done();if(window.__tourOpen)window.__tourOpen(n,o,"p")}if(e.target.closest(".tio")){C.querySelector("#tiNm").value="";C.querySelector("#tiOg").value="";done();if(window.__tourOpen)window.__tourOpen(null,null,"o")}});
C.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("input"))C.querySelector(".tiy").click();if(e.key==="Escape")done(1)});
new MutationObserver(()=>{const a=C.querySelector("#tiNm").value,b=C.querySelector("#tiOg").value;html();C.querySelector("#tiNm").value=a;C.querySelector("#tiOg").value=b}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
const ask=()=>{if(!document.getElementById("tour").classList.contains("on")){C.classList.add("on");try{sessionStorage.setItem("m2TourOnce","1")}catch(e){}}};
/* 모바일(700px 이하): 인트로 화면에는 체험 카드가 이미 있으므로, 인트로를 지나 다른 화면으로 넘어간 뒤에 한 번 띄움 */
const onIntro=()=>document.body.classList.contains("pg-intro"),mob=()=>matchMedia("(max-width:700px)").matches;
if(!asked)setTimeout(function wait(){if(mob()&&onIntro()){const o=new MutationObserver(()=>{if(!onIntro()){o.disconnect();setTimeout(ask,1600)}});o.observe(document.body,{attributes:true,attributeFilter:["class"]});return}ask()},3500);else F.classList.add("show");
{const T=document.getElementById("tour");if(T)new MutationObserver(()=>{if(T.classList.contains("on")){F.classList.remove("show","hi");C.classList.remove("on")}else if(!C.classList.contains("on"))F.classList.add("show")}).observe(T,{attributes:true,attributeFilter:["class"]})}
}
