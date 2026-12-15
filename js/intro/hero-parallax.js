/* [퍼블] 첫 화면 배경 패럴랙스 */
/* 첫 화면 배경: 마우스를 움직이면 행사장 원근 배경이 살짝 따라 움직임(패럴랙스) */
(function(){var h=document.querySelector('header.top'),g=document.querySelector('#bgHall .pa');if(!h||!g||!matchMedia('(hover:hover)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var raf=0,tx=0,ty=0;h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*-24;ty=((e.clientY-r.top)/r.height-.5)*-12;if(!raf)raf=requestAnimationFrame(function(){raf=0;g.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px)'})});
h.addEventListener('mouseleave',function(){g.style.transform=''})})();
