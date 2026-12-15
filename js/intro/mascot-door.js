/* [퍼블] 첫 화면 명찰이: 문 열림 → 들어감 → 나와서 체험 카드 툭툭 */
/* 명찰이 행사장 문 연출
   - 처음 1회(PC): 체험하기 버튼은 보이지 않음 → 문이 열리고 명찰이가 "행사 체험하기" 표지판을 들고 걸어나옴 → 들어 보인 뒤 카드 자리에 놓음(hand) → 톡 눌러 카드로 펼침(grow)
   - 그 뒤 반복: 인사 → 문 열림 → 뒤돌아 걸어 들어감 → 문 닫힘 → 다시 나와 카드 툭툭
   - 화면에 보일 때만 움직임. 표지판·접힌 알약에 마우스·키보드 초점이 오면 바로 펼침. 동작 줄이기 설정이면 처음부터 펼친 카드 */
(function(){
  var BK='<g class="mz-bk"><rect x="22" y="32" width="76" height="98" rx="12" fill="#eef3fa" stroke="#f2c14e" stroke-width="3"/><rect x="30" y="40" width="60" height="82" rx="8" fill="none" stroke="#d3deec" stroke-width="2"/><text x="60" y="86" text-anchor="middle" font-size="11" font-weight="900" font-style="italic" fill="#b7c6db" font-family="Arial Black,Arial,sans-serif">M2</text></g>';
  var DOOR='<i class="cx cx-wall"></i><i class="cx cx-floor"></i><i class="cx cx-glow"></i><i class="cx cx-door"><i class="cx-l"><b></b></i><i class="cx-r"><b></b></i></i><i class="cx cx-step"></i><i class="cx cx-sign">CONVENTION HALL</i>';
  /* 손에 든 표지판(오른손 그룹 안에 넣어 팔과 함께 움직임): 막대 + 둥근 판 + 글자 + 화살표. 글자 길이에 맞춰 판 너비를 다시 잼 */
  var SIGN='<g class="mz-sign" aria-hidden="true"><path class="mz-sign-s" d="M110 52 L116 22" stroke="#8a6a2e" stroke-width="3.5" stroke-linecap="round"/><g class="mz-sign-b"><rect class="mz-sign-r" x="100" y="-16" width="140" height="36" rx="18" fill="none" stroke="#f2d38a" stroke-width="3" opacity="0"/><rect class="mz-sign-bg" x="100" y="-16" width="140" height="36" rx="18" fill="#fff" stroke="#c8a96a" stroke-width="2.5"/><text x="116" y="2" dominant-baseline="central"></text><path class="mz-sign-a" d="M0 0h16M11 -4l5 4-5 4" fill="none" stroke="#123f7a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function signText(){return document.documentElement.classList.contains('en')?'Try the event':'행사 체험하기'}
  function sign(w){
    var arm=w.querySelector('svg.mz .mz-armR');if(!arm)return;
    var g=arm.querySelector('.mz-sign');
    if(!g){arm.insertAdjacentHTML('afterbegin',SIGN);g=arm.querySelector('.mz-sign')}
    var tx=g.querySelector('text'),txt=signText();if(tx.textContent!==txt)tx.textContent=txt;
    var L=0;try{L=tx.getComputedTextLength()}catch(e){}
    if(!L)L=txt.length*(/[가-힣]/.test(txt)?12.6:6.8);
    var W=16+L+8+18+16;
    g.querySelectorAll('rect').forEach(function(r){r.setAttribute('width',W.toFixed(1))});
    g.querySelector('.mz-sign-a').setAttribute('transform','translate('+(116+L+8).toFixed(1)+' 2)');
  }
  function prep(){
    document.querySelectorAll('header.top .hero-tour .mz-wrap').forEach(function(w){
      if(!w.querySelector('.cx-door'))w.insertAdjacentHTML('afterbegin',DOOR);
      var b=w.querySelector('svg.mz .mz-body');if(b&&!b.querySelector('.mz-bk'))b.insertAdjacentHTML('beforeend',BK);
      sign(w);
    });
  }
  function W(){return document.querySelector('header.top .hero-tour .mz-wrap')}
  function B(){return document.querySelector('header.top .hero-tour')}
  var step=0,tm=0,vis=true,run=false,first=false;
  /* 표지판 → 카드 자리의 알약: 알약을 표지판 위치·크기에서 출발시켜 제자리로 미끄러지게(FLIP) */
  function hand(){
    var b=B(),w=W();if(!b||!w||!b.classList.contains('mz-mini')||b.classList.contains('mz-handed'))return;
    var p=b.querySelector('.mz-mini-l'),sg=w.querySelector('.mz-sign-bg');
    if(p&&sg&&!w.classList.contains('s-hide')){
      var r1=sg.getBoundingClientRect(),r2=p.getBoundingClientRect();
      if(r1.width>4&&r2.width>4){
        p.style.transition='none';p.style.transformOrigin='0 0';
        p.style.translate=(r1.left-r2.left).toFixed(1)+'px '+(r1.top-r2.top).toFixed(1)+'px';
        p.style.scale=(r1.width/r2.width).toFixed(3)+' '+(r1.height/r2.height).toFixed(3);
      }
    }
    b.classList.add('mz-handed','mz-fly');
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      if(p){p.style.transition='';p.style.translate='';p.style.scale=''}
      setTimeout(function(){b.classList.remove('mz-fly');if(p)p.style.transformOrigin=''},620);
    })});
  }
  /* 접힌 알약 → 카드: 알약 너비를 px로 고정한 뒤 카드 크기(100%)로 늘리고, 끝나면 카드 내용을 차례로 보임 */
  function grow(){
    var b=B();if(!b||!b.classList.contains('mz-mini')||b.classList.contains('mz-grow'))return;
    if(!b.classList.contains('mz-handed')){hand();setTimeout(grow,640);return}
    var p=b.querySelector('.mz-mini-l');
    if(p){p.style.width=p.offsetWidth+'px';void p.offsetWidth;p.style.width=''}
    b.classList.remove('mz-press');b.classList.add('mz-grow');
    setTimeout(function(){b.classList.remove('mz-mini','mz-grow');b.classList.add('mz-reveal');setTimeout(function(){b.classList.remove('mz-reveal')},900)},480);
  }
  var FIRST=[
    [900, function(w){w.classList.add('s-hide')}],                               // 문만 보임(버튼 없음), 명찰이는 문 안
    [900, function(w){w.classList.add('s-open')}],                               // 문이 열림
    [2300,function(w){w.classList.remove('s-hide');w.classList.add('s-walk','s-out','s-carry')}], // 표지판을 들고 걸어 나옴
    [500, function(w){w.classList.remove('s-walk','s-open')}],                   // 문 닫힘
    [1500,function(w){w.classList.remove('s-carry');w.classList.add('s-show');   // 표지판을 들어 보임 → 카드 자리에 놓음
      setTimeout(hand,850)}],
    [1800,function(w){w.classList.remove('s-show');w.classList.add('s-tap');     // 알약을 톡 누름 → 카드 펼침
      setTimeout(function(){var b=B();if(b&&b.classList.contains('mz-mini'))b.classList.add('mz-press')},330);
      setTimeout(grow,410)}]
  ];
  var seq=[
    [3600,function(w){w.classList.remove('s-open','s-walk','s-back','s-in','s-out','s-tap','s-carry','s-show')}], // 문 앞에서 인사
    [1000,function(w){w.classList.add('s-open')}],                               // 문이 열림
    [350, function(w){w.classList.add('s-back')}],                               // 뒤돌기
    [2700,function(w){w.classList.add('s-walk','s-in')}],                        // 문 앞까지 → 안으로 걸어 들어감
    [1900,function(w){w.classList.remove('s-open','s-walk')}],                   // 문 닫힘
    [1000,function(w){w.classList.add('s-open')}],                               // 다시 열림
    [2300,function(w){w.classList.remove('s-back','s-in');w.classList.add('s-walk','s-out')}], // 걸어 나옴
    [700, function(w){w.classList.remove('s-walk','s-open')}],                   // 문 닫힘
    [1800,function(w){w.classList.add('s-tap')}]                                 // 체험 카드를 툭툭(PC)
  ];
  function go(){
    clearTimeout(tm);var w=W();if(!w||!vis){run=false;return}
    prep();run=true;var list=first?FIRST:seq,s=list[step];s[1](w);
    if(++step>=list.length){step=0;first=false}
    tm=setTimeout(go,s[0]);
  }
  function init(){
    prep();if(reduce)return;
    var b0=B(),w0=W();
    if(b0&&w0&&matchMedia('(min-width:701px)').matches){b0.classList.add('mz-mini');w0.classList.add('s-hide');first=true}
    var h=document.querySelector('header.top');
    if('IntersectionObserver' in window&&h){new IntersectionObserver(function(e){vis=e[0].isIntersecting&&!document.hidden;if(vis&&!run)go();if(!vis){clearTimeout(tm);run=false}}).observe(h)}
    else go();
    document.addEventListener('visibilitychange',function(){vis=!document.hidden;if(vis&&!run)go()});
    if(h)new MutationObserver(function(){var w=W(),b=B();if(w&&!w.querySelector('.cx-door')){prep();step=0;first=!!(b&&b.classList.contains('mz-mini')&&!b.classList.contains('mz-grow'));if(first)b.classList.remove('mz-handed','mz-fly','mz-press');go()}}).observe(h,{childList:true,subtree:true});
    new MutationObserver(function(){var w=W();if(w)sign(w)}).observe(document.documentElement,{attributes:true,attributeFilter:['class']}); // 언어 전환 시 표지판 글자
    document.addEventListener('mouseover',function(e){var t=e.target.closest&&e.target.closest('header.top .hero-tour');if(!t)return;if(t.classList.contains('mz-mini')){grow();return}if(!first&&step===1){clearTimeout(tm);go()}});
    document.addEventListener('focusin',function(e){var t=e.target.closest&&e.target.closest('header.top .hero-tour');if(t)grow()});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
