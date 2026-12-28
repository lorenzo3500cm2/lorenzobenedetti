/* Optional mobile menu and filters. All pages and content are ordinary HTML. */
document.documentElement.classList.add('js');
const menu=document.querySelector('.menu-toggle'), nav=document.getElementById('navigation');
if(menu&&nav){
  function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.querySelector('span').textContent=open?'−':'+';}
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
}
const search=document.getElementById('search'), period=document.getElementById('period'), archive=document.getElementById('archive');
if(search&&period&&archive){
  document.querySelector('.archive-controls').hidden=false;
  const rows=Array.from(archive.querySelectorAll('.archive-row'));
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
  function filter(){
    const term=normalize(search.value.trim()), decade=Number(period.value);
    let count=0;
    rows.forEach(row=>{const year=Number(row.dataset.year);const show=(!decade||(year>=decade&&year<decade+10))&&normalize(row.textContent).includes(term);row.hidden=!show;if(show)count++;});
    document.getElementById('result-count').textContent=count+' '+(count===1?'exhibition':'exhibitions');
    document.getElementById('no-results').hidden=count!==0;
  }
  search.addEventListener('input',filter);
  period.addEventListener('change',filter);
  document.getElementById('reset').addEventListener('click',()=>{search.value='';period.value='';filter();search.focus()});
  filter();
}document.querySelectorAll(".exhibition-gallery").forEach(gallery => {

    const figures = gallery.querySelectorAll("figure");

    if (figures.length < 2) return;

    let currentIndex = 0;

    gallery.classList.add("gallery-enhanced");

    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "gallery-arrow gallery-prev";
    prev.setAttribute("aria-label", "Previous image");
    prev.textContent = "←";

    const next = document.createElement("button");
    next.type = "button";
    next.className = "gallery-arrow gallery-next";
    next.setAttribute("aria-label", "Next image");
    next.textContent = "→";

    gallery.append(prev, next);

    function showImage(index) {
        figures.forEach((figure, i) => {
            figure.classList.toggle("is-active", i === index);
        });
    }

    prev.addEventListener("click", () => {
        currentIndex =
            (currentIndex - 1 + figures.length) % figures.length;
        showImage(currentIndex);
    });

    next.addEventListener("click", () => {
        currentIndex =
            (currentIndex + 1) % figures.length;
        showImage(currentIndex);
    });

    showImage(currentIndex);

});
