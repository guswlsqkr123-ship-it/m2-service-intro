/* [퍼블] 밝은/다크 모드: 페이지를 그리기 전에 저장된 모드 적용 */
(function(){var t=null;try{t=localStorage.getItem("m2theme")}catch(e){try{t=sessionStorage.getItem("m2theme")}catch(_){}}document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light")})()
