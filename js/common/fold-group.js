/* [퍼블] 펼치기 토글 아코디언: 같은 화면에서 하나만 열림 */
/* 펼치기 토글 아코디언: 같은 화면(탭 상세 패널 .mdx-panel, 없으면 섹션) 안에서는 토글이 한 번에 하나만 열립니다.
   각 토글 스크립트가 reg(요소, 열림 여부 함수, 닫기 함수)로 등록하고, 열릴 때 opened(요소)를 부르면 같은 화면의 나머지가 닫힙니다.
   (키워드 목록 .kf · 설명 카드 .card.fold · 명찰 예시 .bdx · 현장 사진 .mdx-ph · 개요 키워드 카드 .ovk-c · 체험 배너 .tb-fold) */
window.M2Fold=(function(){
  var R=[];
  function group(el){return el.closest('.mdx-panel')||el.closest('section,header')||document.body}
  return {
    reg:function(el,isOpen,close){R.push({el:el,isOpen:isOpen,close:close})},
    opened:function(el){var g=group(el);R.forEach(function(r){if(r.el!==el&&r.isOpen()&&group(r.el)===g&&!r.el.contains(el)&&!el.contains(r.el))r.close()})}
  };
})();
