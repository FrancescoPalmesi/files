(function(){
  window.__saReady=true;
  var tg=document.getElementById('tg'),key='soalfa-theme';
  try{var v=localStorage.getItem(key);
    if(v){tg.checked=(v==='light')}
    else{tg.checked=window.matchMedia('(prefers-color-scheme: light)').matches}}catch(e){}
  tg.addEventListener('change',function(){try{localStorage.setItem(key,tg.checked?'light':'dark')}catch(e){}});
  document.querySelectorAll('.fig[data-wiki]').forEach(function(f){
    var img=new Image();img.alt=f.textContent.trim();
    function add(){f.insertBefore(img,f.firstChild)}
    function wiki(){
      fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(f.dataset.wiki))
        .then(function(r){return r.json()})
        .then(function(d){var s=d.originalimage||d.thumbnail;if(s){img.onerror=function(){img.remove()};img.src=s.source}})
        .catch(function(){});
    }
    img.onload=add;
    img.onerror=function(){img.onerror=null;wiki()};
    img.src='images/'+f.dataset.file;
  });
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
  els.forEach(function(e,i){e.style.transitionDelay=(i%4)*80+'ms';io.observe(e)});
})();
