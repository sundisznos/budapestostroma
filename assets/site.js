(function(){
  var bar=document.querySelector('.bar'),tog=document.querySelector('.bar-toggle');
  if(tog){tog.addEventListener('click',function(){var o=bar.classList.toggle('open');tog.setAttribute('aria-expanded',o);tog.textContent=o?'Bezárás':'Menü'});}
  document.querySelectorAll('.bar-nav a').forEach(function(a){a.addEventListener('click',function(){bar.classList.remove('open');if(tog){tog.setAttribute('aria-expanded',false);tog.textContent='Menü'}})});

  // aktuális szakasz kiemelése a menüben
  var links={};document.querySelectorAll('.bar-nav a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){var l=links[en.target.id];if(!l)return;if(en.isIntersecting){Object.values(links).forEach(function(x){x.classList.remove('is-current')});l.classList.add('is-current')}})},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(links).forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s)});
  }

  // galéria nagyítás
  var items=[].slice.call(document.querySelectorAll('.film a'));if(!items.length)return;
  var lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Képnézegető');
  lb.innerHTML='<button class="lb-close" aria-label="Bezárás">&times;</button><button class="lb-prev" aria-label="Előző kép">&#8249;</button><img alt=""><p></p><button class="lb-next" aria-label="Következő kép">&#8250;</button>';
  document.body.appendChild(lb);
  var img=lb.querySelector('img'),cap=lb.querySelector('p'),i=0,last=null;
  function show(n){i=(n+items.length)%items.length;img.src=items[i].href;img.alt=items[i].dataset.caption;cap.textContent=items[i].dataset.caption}
  function open(n){last=document.activeElement;show(n);lb.classList.add('open');document.body.style.overflow='hidden';lb.querySelector('.lb-close').focus()}
  function close(){lb.classList.remove('open');document.body.style.overflow='';if(last)last.focus()}
  items.forEach(function(a,n){a.addEventListener('click',function(ev){ev.preventDefault();open(n)})});
  lb.querySelector('.lb-close').onclick=close;lb.querySelector('.lb-prev').onclick=function(){show(i-1)};lb.querySelector('.lb-next').onclick=function(){show(i+1)};
  lb.addEventListener('click',function(ev){if(ev.target===lb)close()});
  document.addEventListener('keydown',function(ev){if(!lb.classList.contains('open'))return;if(ev.key==='Escape')close();if(ev.key==='ArrowLeft')show(i-1);if(ev.key==='ArrowRight')show(i+1)});
})();
