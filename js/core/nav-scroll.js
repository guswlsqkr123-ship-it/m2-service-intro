/* [퍼블] 메뉴 바: 현재 탭이 보이게 가로 스크롤 */
{const sc=document.querySelector("nav .scroll");if(sc){const nv=sc.parentElement;if(getComputedStyle(nv).position==="static")nv.style.position="relative";
const mk=(c,t,l)=>{const b=document.createElement("button");b.type="button";b.className="nvm "+c;b.setAttribute("aria-label",l);b.innerHTML="<span>"+t+"</span>";nv.appendChild(b);return b};
const L=mk("l","‹","이전 메뉴 보기"),R=mk("r","›","메뉴 더 보기");
const up=()=>{const m=sc.scrollWidth-sc.clientWidth;L.classList.toggle("on",sc.scrollLeft>8);R.classList.toggle("on",sc.scrollLeft<m-8)};
sc.addEventListener("scroll",up,{passive:true});addEventListener("resize",up);
L.addEventListener("click",()=>sc.scrollBy({left:-sc.clientWidth*.6,behavior:"smooth"}));R.addEventListener("click",()=>sc.scrollBy({left:sc.clientWidth*.6,behavior:"smooth"}));
up();setTimeout(up,600);}}
