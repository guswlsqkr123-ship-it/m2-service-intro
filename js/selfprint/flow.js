/* [퍼블] 셀프출력 진행방식 흐름도 */
{
/* 셀프출력 진행방식 흐름도(#spFlow): 화면에 보이면 01→04 단계가 차례로 체크되며 배경색이 바뀝니다.
   다시 보기(.spf-re)를 누르면 처음부터, 단계를 누르면 펼쳐서 설명을 봅니다.
   패널이 가려졌다가(다른 항목·탭) 다시 보이면 처음부터 다시 진행합니다. */
const f=document.getElementById("spFlow");
if(f){
 const L=[...f.querySelectorAll(".spf-l>li")],RM=matchMedia("(prefers-reduced-motion:reduce)").matches,T=[];let ran=false;
 const at=(ms,fn)=>T.push(setTimeout(fn,ms));
 const clear=()=>{T.splice(0).forEach(clearTimeout);L.forEach(li=>li.classList.remove("now","done"));f.classList.remove("fin")};
 const run=()=>{clear();ran=true;
  if(RM){L.forEach(li=>li.classList.add("done"));f.classList.add("fin");return}
  L.forEach((li,i)=>{at(250+i*950,()=>li.classList.add("now"));at(850+i*950,()=>{li.classList.remove("now");li.classList.add("done")})});
  at(850+(L.length-1)*950+500,()=>f.classList.add("fin"))};
 f.querySelector(".spf-re").addEventListener("click",run);
 L.forEach(li=>li.addEventListener("click",()=>{if(!f.classList.contains("open"))f.querySelector(":scope>h4").click()}));
 if("IntersectionObserver" in window)new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(!ran)run()}else if(!f.offsetParent){ran=false;clear()}}),{threshold:.35}).observe(f);
 else run();
}
}
