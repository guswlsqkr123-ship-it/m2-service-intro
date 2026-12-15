/* [퍼블] 셀프출력: 명찰 출력 예시 접기 */
/* 셀프출력: 명찰 출력 예시 기본 접기 (미리보기 썸네일을 누르면 해당 명찰로 펼침) */
(function(){
  document.querySelectorAll('.bdx').forEach(function(x){
    if(x.classList.contains('bfold')||x.closest('.mdx'))return;x.classList.add('bfold');
    var h=x.querySelector('.bdh');if(!h)return;
    var b=document.createElement('button');b.type='button';b.className='bfb';b.setAttribute('aria-expanded','false');b.innerHTML='<span>펼치기</span> <i>▾</i>';h.appendChild(b);
    var sm=document.createElement('div');sm.className='bsum';
    var tabs=x.querySelectorAll('.bdt [data-bd]');
    tabs.forEach(function(t){var p=x.querySelector('[data-bp="'+t.dataset.bd+'"] img');var c=document.createElement('button');c.type='button';c.dataset.go=t.dataset.bd;
      c.innerHTML=(p?'<img src="'+p.getAttribute('src')+'" alt="" loading="lazy">':'')+'<span>'+t.textContent+'<small>눌러서 예시 보기</small></span>';sm.appendChild(c)});
    h.insertAdjacentElement('afterend',sm);
    function set(o){x.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.querySelector('span').textContent=o?'접기':'펼치기';if(o&&window.M2Fold)M2Fold.opened(x)}
    if(window.M2Fold)M2Fold.reg(x,function(){return x.classList.contains('open')},function(){set(false)});
    b.addEventListener('click',function(e){e.stopPropagation();set(!x.classList.contains('open'))});
    sm.addEventListener('click',function(e){var c=e.target.closest('[data-go]');if(!c)return;e.stopPropagation();var t=x.querySelector('.bdt [data-bd="'+c.dataset.go+'"]');set(true);if(t)t.click()});
    x.addEventListener('click',function(e){if(!x.classList.contains('open')&&!e.target.closest('button,a'))set(true)});
  });
})();
