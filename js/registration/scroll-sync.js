/* [퍼블] 등록 데모: 화면 안 스크롤 진행 막대·PC/모바일 스크롤 맞춤 */
/* 등록 데모: 화면 안 스크롤 진행 막대 + PC 화면과 모바일 화면 스크롤 위치 맞추기 */
(function(){
  document.querySelectorAll('.rgd .rgpane').forEach(function(pn){
    var bw=pn.querySelector('.bw'),src=bw&&bw.querySelector('.bwb'),bar=bw&&bw.querySelector('.bwp');if(!src)return;
    var mir=function(){return pn.querySelector('.mscr')},lock=0;
    function ratio(el){var m=el.scrollHeight-el.clientHeight;return m>0?el.scrollTop/m:0}
    function upd(){if(bar)bar.style.setProperty('--sp',ratio(src).toFixed(3))}
    src.addEventListener('scroll',function(){upd();var m=mir();if(!m||!m.offsetParent||lock===2)return;lock=1;var t=ratio(src)*(m.scrollHeight-m.clientHeight);m.style.scrollBehavior='auto';m.scrollTop=t;m.style.scrollBehavior='';clearTimeout(src._l);src._l=setTimeout(function(){lock=0},80)},{passive:true});
    pn.addEventListener('scroll',function(e){var m=e.target;if(!m.classList||!m.classList.contains('mscr')||lock===1)return;lock=2;src.style.scrollBehavior='auto';src.scrollTop=ratio(m)*(src.scrollHeight-src.clientHeight);src.style.scrollBehavior='';upd();clearTimeout(m._l);m._l=setTimeout(function(){lock=0},80)},true);
    upd();
  });
})();
