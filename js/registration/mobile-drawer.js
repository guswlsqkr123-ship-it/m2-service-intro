/* [퍼블] 등록 데모: 모바일 메뉴(드로어) */
{
/* 등록 데모 모바일 메뉴: 드로어 머리·행사 정보·사전등록 버튼 추가, 열 때 맨 위에서 화면 높이만큼 */
const N=document.getElementById("rsNav"),B=document.getElementById("rsB"),mb=document.getElementById("rsMb");if(N&&B&&mb){
const h=document.createElement("div");h.className="rs-dh";h.innerHTML='<b>M2community<small>CONGRESS 2026</small></b><button type="button" class="rs-dx" aria-label="메뉴 닫기">✕</button>';
const i=document.createElement("div");i.className="rs-di";i.innerHTML='<b>2026년 10월 17일(토)~18일(일)</b><br>M2 Convention Center 그랜드홀';
N.prepend(h,i);
const c=document.createElement("button");c.type="button";c.className="rs-dcta";c.dataset.v="reg";c.dataset.s="guide";c.textContent="사전등록 하기";
const f=document.createElement("div");f.className="rs-dft";f.innerHTML='<span>사전등록 마감 2026년 10월 9일(금)</span><span>문의 : M2 임상의학회 사무국</span>';
N.append(c,f);
mb.addEventListener("click",()=>{if(B.classList.contains("mopen"))return;B.scrollTop=0;B.style.setProperty("--dh",Math.min(B.clientHeight||560,640)+"px");document.querySelectorAll(".mscr").forEach(x=>{if(x.contains(document.activeElement)||x.querySelector(".rs-nav")){x.scrollTop=0;x.style.setProperty("--mh",x.clientHeight+"px")}})},true);
}}
