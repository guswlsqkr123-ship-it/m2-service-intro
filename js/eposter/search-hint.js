/* [퍼블] E-Poster: 검색 칸 안내 */
{const q=document.getElementById("epQ");if(q){q.classList.add("qhint");const off=()=>{q.classList.remove("qhint");q.placeholder="Please enter a keyword"};q.addEventListener("click",off,{once:true});q.addEventListener("focus",off,{once:true})}}
