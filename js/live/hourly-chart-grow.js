/* [퍼블] 현황판: 시간대별 입장 그래프가 보일 때 자라남 */
{
/* 시간대별 입장 그래프: 보일 때마다 순서대로 자라나게 */
const H=document.getElementById("hours");if(H){const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
[...H.children].forEach((d,k)=>d.style.setProperty("--k",k));
const play=()=>{if(RM)return;const bars=[...H.querySelectorAll("i")];const hs=bars.map(b=>b.style.height);H.classList.remove("grow");bars.forEach(b=>{b.style.transition="none";b.style.height="0%"});void H.offsetWidth;bars.forEach(b=>b.style.transition="");H.classList.add("grow");requestAnimationFrame(()=>bars.forEach((b,k)=>b.style.height=hs[k]));};
setTimeout(play,400);
if("IntersectionObserver" in window){let seen=true;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!seen)play();seen=e[0].isIntersecting},{threshold:.5}).observe(H)}
H.title="눌러서 다시 보기";H.addEventListener("click",play);
}}
