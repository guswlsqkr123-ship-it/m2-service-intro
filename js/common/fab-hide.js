/* [퍼블] 모바일: 스크롤 중 떠 있는 버튼 비켜 두기 */
{
/* 모바일(700px 이하): 아래로 읽어 내려가는 동안 떠 있는 버튼(체험·문의·TOP)을 옆으로 비켜 두고, 위로 올리거나 맨 아래에 닿으면 다시 보여 줍니다. */
const mq=matchMedia("(max-width:700px)"),B=document.body;let y0=scrollY,acc=0;
addEventListener("scroll",()=>{const y=scrollY,d=y-y0;y0=y;if(!mq.matches){B.classList.remove("fab-off");return}
 acc=(acc>=0)===(d>=0)?acc+d:d;const end=y+innerHeight>=document.documentElement.scrollHeight-60;
 if(end||y<240||acc<-40)B.classList.remove("fab-off");else if(acc>80)B.classList.add("fab-off")},{passive:true});
}
