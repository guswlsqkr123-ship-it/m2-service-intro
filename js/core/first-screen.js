/* [퍼블] 첫 화면: 나머지 스크립트를 불러오기 전에 개요가 잠깐 보이지 않도록 인트로 상태로 시작 */
document.body.classList.add("paged","pg-intro");(function(){var v=(location.search.match(/[?&]intro=([bc])/)||[])[1];if(v)document.documentElement.classList.add("iv-"+v)})()
