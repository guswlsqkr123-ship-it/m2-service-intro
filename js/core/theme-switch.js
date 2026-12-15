/* [퍼블] 밝은/다크 모드 전환 스위치 */
/* 밝은/다크 모드 전환: 기본은 밝은 모드, 고른 값은 이 브라우저에만 기억 */
(function(){
  var h=document.documentElement,b=document.getElementById('thSw'),l=document.getElementById('langSw'),nav=b&&b.closest('nav');if(!b)return;
  function pos(){if(!l||!nav)return;var r=nav.getBoundingClientRect(),q=l.getBoundingClientRect();nav.style.setProperty('--thr',Math.round(r.right-q.left+8)+'px')}
  function sync(){var d=h.getAttribute('data-theme')==='dark';b.setAttribute('aria-checked',d?'true':'false');var t=d?'밝은 모드로 보기':'다크 모드로 보기';b.setAttribute('aria-label',t);b.setAttribute('title',t)}
  b.addEventListener('click',function(){var d=h.getAttribute('data-theme')!=='dark';h.classList.add('thx');h.setAttribute('data-theme',d?'dark':'light');try{localStorage.setItem('m2theme',d?'dark':'light')}catch(e){try{sessionStorage.setItem('m2theme',d?'dark':'light')}catch(_){}}sync();clearTimeout(b._t);b._t=setTimeout(function(){h.classList.remove('thx')},520)});
  sync();pos();addEventListener('resize',pos);if(window.ResizeObserver&&l)new ResizeObserver(pos).observe(l);document.querySelectorAll('[data-lsw]').forEach(function(x){x.addEventListener('click',function(){setTimeout(pos,30)})});
})();
