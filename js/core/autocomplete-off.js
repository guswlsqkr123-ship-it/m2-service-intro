/* [퍼블] 모든 입력 칸 자동완성 끔 */
{
/* 모든 입력폼 자동완성 끔 (동적으로 생기는 입력칸 포함) */
const off=r=>r.querySelectorAll("input,textarea,form").forEach(e=>{if(e.getAttribute("autocomplete")!=="off")e.setAttribute("autocomplete","off")});
off(document);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(x=>{if(x.nodeType===1){if(x.matches("input,textarea,form"))x.setAttribute("autocomplete","off");off(x)}}))).observe(document.body,{childList:true,subtree:true});
}
