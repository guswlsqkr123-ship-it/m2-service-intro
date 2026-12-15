/* [퍼블] 첫 화면 배경: 로고 마크가 천천히 떠다님 */
{
/* 첫 화면 배경: M2 로고 마크가 천천히 떠다니고, 마우스를 가까이 대면 살짝 밀려남 */
const box=document.getElementById("hmarks");if(box){const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const hd=document.querySelector("header.top");const mob=matchMedia("(max-width:600px)").matches;const N=mob?10:18;
const it=[];for(let k=0;k<N;k++){const ring=k%3===1;const el=document.createElement("img");el.src=ring?"img/m2-ring.png":"img/m2-mark.png";el.alt="";el.draggable=false;
 const sz=ring?(18+Math.random()*44):(22+Math.random()*60);el.style.width=sz+"px";const o={el,x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00016,vy:(Math.random()-.5)*.00012,ring,r:ring?Math.random()*360:(Math.random()-.5)*24,vr:ring?(Math.random()-.5)*.12:0,op:.06+Math.random()*.1,ph:Math.random()*6.28,ox:0,oy:0};
 el.style.opacity=o.op;box.appendChild(el);it.push(o)}
let W=hd.clientWidth,H=hd.clientHeight,mx=-999,my=-999,vis=true;
addEventListener("resize",()=>{W=hd.clientWidth;H=hd.clientHeight});
if(matchMedia("(pointer:fine)").matches){hd.addEventListener("mousemove",e=>{const r=hd.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});hd.addEventListener("mouseleave",()=>{mx=my=-999})}
if("IntersectionObserver" in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(hd);
hd.addEventListener("click",e=>{if(1||RM||mode!=="free"||e.target.closest("a,button,input,.console,.live,.peek,.pop"))return;const r=hd.getBoundingClientRect();const hw=Math.min(100,r.width*.2);gx=Math.max(hw+10,Math.min(r.width-hw-10,e.clientX-r.left));gy=Math.max(40,Math.min(r.height-40,e.clientY-r.top));mode="gather";mt=0});
let t=0,mode="free",mt=0,gx=0,gy=0;
const big=document.createElement("img");big.src="img/m2-logo-white.png";big.alt="";big.className="bigm";box.appendChild(big);
let ft=0;function step(){t+=.016;if(mode!=="free"){mt+=.016;ft=0}else{ft+=.016;if(false&&ft>4.5){const w=W||hd.clientWidth,h=H||hd.clientHeight;const hw=Math.min(100,w*.2);gx=w>900?w*(.7+Math.random()*.12):w*(.3+Math.random()*.4);gy=Math.max(50,Math.min(h-50,h*(.35+Math.random()*.3)));gx=Math.max(hw+10,Math.min(w-hw-10,gx));const tb=hd.querySelector(".hero-tour");if(tb&&tb.offsetParent){const hr=hd.getBoundingClientRect(),br=tb.getBoundingClientRect(),L=br.left-hr.left-hw,Rr=br.right-hr.left+hw,T=br.top-hr.top-80,Bm=br.bottom-hr.top+80;if(gx>L&&gx<Rr&&gy>T&&gy<Bm)gy=Math.max(50,T-10)}mode="gather";mt=0;ft=0}}
 if(mode==="gather"&&mt>.95){mode="logo";mt=0;big.style.left=gx+"px";big.style.top=gy+"px";big.classList.remove("out");void big.offsetWidth;big.classList.add("on")}
 else if(mode==="logo"&&mt>1.9){mode="scatter";mt=0;big.classList.remove("on");big.classList.add("out");it.forEach(o=>{const a=Math.random()*6.283,sp=.004+Math.random()*.006;o.x=gx/W;o.y=gy/H;o.vx=Math.cos(a)*sp;o.vy=Math.sin(a)*sp})}
 else if(mode==="scatter"&&mt>1.6){mode="free"}
 it.forEach(o=>{
  if(mode==="gather"||mode==="logo"){const k=mode==="gather"?Math.min(1,mt/.95):1;const tx=gx/W,ty=gy/H;o.x+=(tx-o.x)*(.06+k*.1);o.y+=(ty-o.y)*(.06+k*.1);o.r+=(o.ring?6:0);
   o.el.style.opacity=(mode==="logo"?0:Math.min(.9,o.op+k*.6)).toFixed(3);o.el.style.transform=`translate(${(o.x*W).toFixed(1)}px,${(o.y*H).toFixed(1)}px) translate(-50%,-50%) rotate(${o.r.toFixed(1)}deg) scale(${(1-k*.55).toFixed(2)})`;return}
  if(mode==="scatter"){o.vx*=.965;o.vy*=.965;if(Math.hypot(o.vx,o.vy)<.00025){o.vx+=(Math.random()-.5)*.0004;o.vy+=(Math.random()-.5)*.0004}}
  if(!RM){o.x+=o.vx;o.y+=o.vy;if(o.x<-.05||o.x>1.05)o.vx*=-1;if(o.y<-.05||o.y>1.05)o.vy*=-1;o.r+=o.vr}
 const px=o.x*W,py=o.y*H,dx=px-mx,dy=py-my,d=Math.hypot(dx,dy);const push=d<140?(1-d/140)*18:0;o.ox+=((d?dx/d*push:0)-o.ox)*.08;o.oy+=((d?dy/d*push:0)-o.oy)*.08;
 const pulse=RM?0:Math.sin(t*.5+o.ph)*.025;o.el.style.opacity=Math.max(.03,o.op+pulse).toFixed(3);
 const bob=RM?0:Math.sin(t*.6+o.ph)*7;o.el.style.transform=`translate(${(px+o.ox).toFixed(1)}px,${(py+o.oy+bob).toFixed(1)}px) translate(-50%,-50%) rotate(${(o.ring?o.r:o.r+Math.sin(t*.35+o.ph)*4).toFixed(1)}deg)`})}
step();if(!RM)(function loop(){if(vis)step();requestAnimationFrame(loop)})();
const bg=hd.querySelector(".hbg");if(!RM&&matchMedia("(pointer:fine)").matches)hd.addEventListener("mousemove",e=>{const r=hd.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;bg.style.transform=`translate(${(-x*14).toFixed(1)}px,${(-y*10).toFixed(1)}px)`});
}}
