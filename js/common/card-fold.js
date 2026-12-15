/* [퍼블] 설명 카드 기본 접힘·펼치기 */
{
/* 설명 카드: 모든 탭에서 기본 접힘, 카드를 누르면 펼치기 */
const SM={"사전등록":["반응형 사전등록 사이트","엑셀 명단 접수","무통장 · 카드결제"],"현장등록":["모바일","현장 노트북","종이 작성"]};
const mob=()=>matchMedia("(max-width:600px)").matches;
document.querySelectorAll("section.band .card").forEach(c=>{const h=c.querySelector(":scope>h4");if(!h||c.matches(".apu,.xsel")||c.closest(".mdx")||c.querySelector("#apF,.rgd,.qdemo"))return;
 const pre=c.classList.contains("fold");let b=h.querySelector(":scope>.fbt");
 if(!b){b=document.createElement("button");b.type="button";b.className="fbt";h.appendChild(b)}
 c.classList.add("fold");c.classList.remove("open");
 const k=(h.firstChild&&h.firstChild.textContent||"").trim();
 if(SM[k]){const ul=document.createElement("ul");ul.className="fsum";SM[k].forEach(x=>{const li=document.createElement("li");li.textContent=x;ul.appendChild(li)});h.after(ul)}
 else{const f=c.querySelector(":scope>ul>li,:scope>ol>li,:scope>p");if(f){const d=document.createElement("p");d.className="fpv";d.append(...[...f.childNodes].map(n=>n.cloneNode(true)));let last=h;while(last.nextElementSibling&&last.nextElementSibling.classList.contains("pop"))last=last.nextElementSibling;last.after(d)}}
 const lab=()=>{const o=c.classList.contains("open");b.innerHTML=(o?"접기":"펼치기")+" <i>▾</i>";h.setAttribute("aria-expanded",o)};lab();
 h.setAttribute("role","button");h.tabIndex=0;
 h.addEventListener("click",e=>{if(e.target.closest(".peek,.pop"))return;if(pre&&mob()){setTimeout(lab);return}e.preventDefault();c.classList.toggle("open");lab();if(c.classList.contains("open")&&window.M2Fold)M2Fold.opened(c)});
 if(window.M2Fold)M2Fold.reg(c,()=>c.classList.contains("open"),()=>{c.classList.remove("open");lab()});
 h.addEventListener("keydown",e=>{if(e.target!==h)return;if(e.key==="Enter"||e.key===" "){e.preventDefault();h.click()}});
 c.addEventListener("click",e=>{if(c.classList.contains("open")||e.target.closest("h4,.peek,.pop,a,button"))return;h.click()});
});
}
