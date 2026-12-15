/* [퍼블] 키워드 먼저 보기(.kf): 제목 줄 펼치기 */
{
/* 키워드 먼저 보기(.kf): 단계·기능 이름만 먼저 보여 주고, 제목 줄의 펼치기를 누르면 설명이 열립니다. PC·모바일 동일.
   - 자동 적용: 탭 상세(.mdx) 안의 흐름 레인(.lane)·카드(.card) 중 목록이 <li><b>이름</b> <span>설명</span></li> 구조인 것
   - 직접 적용: 묶음에 class="kf"를 달고 맨 앞에 제목 <h4>를 둡니다. */
const EN=()=>document.documentElement.classList.contains("en"),K=[];
document.querySelectorAll(".mdx .lane,.mdx .card,.kf").forEach(box=>{
 const h=box.querySelector(":scope>h4"),ol=box.querySelector(":scope>ol");if(!h)return;
 if(!box.classList.contains("kf")){if(!ol||!ol.children.length||![...ol.children].every(li=>li.querySelector(":scope>b+span")))return;box.classList.add("kf")}
 const t=document.createElement("span");t.className="kft";t.append(...h.childNodes);h.appendChild(t);
 const n=ol?ol.children.length:0,c=n?document.createElement("small"):null;if(c){c.className="kfn";h.appendChild(c)}
 const b=document.createElement("button");b.type="button";b.className="kfb";h.appendChild(b);
 const lab=()=>{const o=box.classList.contains("open"),en=EN();if(c)c.textContent=en?n+" steps":n+"단계";b.innerHTML=(o?(en?"Collapse":"접기"):(en?"Expand":"펼치기"))+" <i></i>";b.setAttribute("aria-expanded",o)};
 const opened=()=>{if(box.classList.contains("open")&&window.M2Fold)M2Fold.opened(box)};
 h.addEventListener("click",e=>{if(e.target.closest("a"))return;box.classList.toggle("open");lab();opened()});
 if(box.classList.contains("kfg"))box.addEventListener("click",e=>{if(!box.classList.contains("open")&&!e.target.closest("h4")&&e.target.closest(".wbf")){box.classList.add("open");lab();opened()}});
 if(window.M2Fold)M2Fold.reg(box,()=>box.classList.contains("open"),()=>{box.classList.remove("open");lab()});
 K.push(lab);lab()});
let en=EN();new MutationObserver(()=>{if(EN()!==en){en=EN();K.forEach(f=>f())}}).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
}
