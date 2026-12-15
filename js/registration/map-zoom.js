/* [퍼블] 사전등록 데모: 오시는 길 지도 확대·축소 */
/* 사전등록 데모 · 오시는 길 지도 확대·축소 (1~3단계) */
{document.querySelectorAll('.rs-mapw').forEach(function(w){
  function upd(){var z=+w.dataset.z;w.querySelector('[data-z="+"]').disabled=z>=3;w.querySelector('[data-z="-"]').disabled=z<=1}
  w.addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(!b||b===w)return;var z=+w.dataset.z+(b.dataset.z==='+'?1:-1);w.dataset.z=Math.max(1,Math.min(3,z));upd()});
  upd();
});}
