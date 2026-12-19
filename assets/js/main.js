(function(){
  var d=document, w=window, BASE=(d.body.getAttribute('data-base')||'');
  var $=function(id){return d.getElementById(id)};

  /* Menu movil */
  var mt=$('menu-toggle'), nw=$('navwrap');
  if(mt && nw){
    mt.addEventListener('click',function(e){e.stopPropagation();var o=nw.classList.toggle('open');mt.setAttribute('aria-expanded',o?'true':'false');});
    d.addEventListener('click',function(e){if(!nw.contains(e.target)){nw.classList.remove('open');mt.setAttribute('aria-expanded','false');}});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'){nw.classList.remove('open');mt.setAttribute('aria-expanded','false');}});
  }
  /* Submenu Otros e idioma */
  [$('cm-more'),$('cm-lang')].forEach(function(L){
    if(!L) return; var b=L.querySelector('button');
    b.addEventListener('click',function(e){e.stopPropagation();var o=L.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
    d.addEventListener('click',function(){L.classList.remove('open');b.setAttribute('aria-expanded','false');});
  });
  var en=$('cm-en'); if(en){ en.href='https://translate.google.com/translate?sl=es&tl=en&u='+encodeURIComponent(location.href); }

  /* Tema claro / oscuro / sistema */
  (function(){
    var root=d.documentElement, KEY='casmitpro-tema', box=d.querySelector('.theme');
    function get(){try{return localStorage.getItem(KEY)||'system';}catch(e){return 'system';}}
    function apply(m){
      if(m==='light'||m==='dark') root.setAttribute('data-theme',m); else root.removeAttribute('data-theme');
      [].forEach.call(d.querySelectorAll('[data-theme-set]'),function(b){b.setAttribute('aria-checked',b.getAttribute('data-theme-set')===m?'true':'false');});
      var meta=d.querySelector('meta[name=theme-color]');
      if(meta){var dk=m==='dark'||(m==='system'&&w.matchMedia&&w.matchMedia('(prefers-color-scheme: dark)').matches);meta.setAttribute('content',dk?'#0e1116':'#f6f7f9');}
    }
    [].forEach.call(d.querySelectorAll('[data-theme-set]'),function(b){
      b.addEventListener('click',function(){var m=b.getAttribute('data-theme-set');try{localStorage.setItem(KEY,m);}catch(e){}apply(m);});
    });
    if(box){box.addEventListener('click',function(e){if(e.target===box)box.classList.toggle('open');});}
    apply(get());
  })();

  var y=$('year'); if(y) y.textContent=new Date().getFullYear();

  /* Barra de progreso y volver arriba */
  var bar=$('read-progress'), bt=$('back-top');
  function onScroll(){
    var h=d.documentElement, max=h.scrollHeight-h.clientHeight;
    if(bar) bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';
    if(bt) bt.classList.toggle('show',h.scrollTop>400);
  }
  w.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  if(bt) bt.addEventListener('click',function(e){e.preventDefault();w.scrollTo({top:0,behavior:'smooth'})});

  /* Entrada: tiempo de lectura, indice, botones de copiar */
  var pb=$('post-body');
  if(pb && d.body.classList.contains('item')){
    var words=pb.textContent.trim().split(/\s+/).length;
    var rt=$('read-time');
    if(rt){ rt.innerHTML='<i class="far fa-hourglass"></i> '+Math.max(1,Math.round(words/200))+' min de lectura'; }
    var hs=pb.querySelectorAll('h2,h3');
    if(hs.length>=3){
      var box=d.createElement('nav'); box.className='toc';
      var tt=d.createElement('div'); tt.className='toc-title'; tt.textContent='Contenido'; box.appendChild(tt);
      var ol=d.createElement('ol');
      [].forEach.call(hs,function(h,i){
        if(!h.id) h.id='sec-'+i;
        var li=d.createElement('li'); if(h.tagName==='H3') li.className='sub';
        var a=d.createElement('a'); a.href='#'+h.id; a.textContent=h.textContent;
        li.appendChild(a); ol.appendChild(li);
      });
      box.appendChild(ol); pb.insertBefore(box,pb.firstChild);
    }
  }
  if(pb){
    [].forEach.call(pb.querySelectorAll('pre'),function(pre){
      var wrap=d.createElement('div'); wrap.className='code-wrap';
      pre.parentNode.insertBefore(wrap,pre); wrap.appendChild(pre);
      var b=d.createElement('button'); b.type='button'; b.className='copy-btn'; b.textContent='Copiar';
      wrap.appendChild(b);
      b.addEventListener('click',function(){
        var done=function(){b.textContent='\u00a1Copiado!';setTimeout(function(){b.textContent='Copiar'},1500)};
        if(navigator.clipboard){navigator.clipboard.writeText(pre.innerText).then(done);}
      });
    });
    [].forEach.call(pb.querySelectorAll('iframe[src*="youtube"]'),function(f){ if(!f.title) f.title='Video de YouTube'; f.removeAttribute('width'); f.removeAttribute('height'); });
  }

  /* Fondo difuminado de las tarjetas */
  function setBg(img){
    var p=img.closest('.card-img'); if(!p)return;
    var s=img.currentSrc||img.src; if(!s)return;
    p.style.setProperty('--bg','url("'+s.replace(/"/g,'%22')+'")');
    if(img.naturalWidth&&img.naturalHeight){p.style.setProperty('--ar',Math.max(1.3,Math.min(2.1,img.naturalWidth/img.naturalHeight)).toFixed(3));}
  }
  function bgAll(root){
    [].forEach.call((root||d).querySelectorAll('.card-img img'),function(g){ if(g.complete)setBg(g); g.addEventListener('load',function(){setBg(g);}); });
  }
  bgAll();

  /* Buscador (pagina /search/) */
  var si=$('search-input-page'), grid=$('post-grid'), msg=$('search-msg');
  if(si && grid && msg){
    var q=(new URLSearchParams(location.search).get('q')||'').trim(); si.value=q;
    var data=null;
    function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
    function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
    function render(){
      var t=norm(si.value.trim()); grid.innerHTML='';
      if(!t){msg.textContent='Escribe una palabra para buscar en las entradas.';return;}
      var words=t.split(/\s+/), hits=data.filter(function(p){var h=norm(p.t+' '+p.l.join(' ')+' '+p.s+' '+p.x);return words.every(function(x){return h.indexOf(x)>-1;});});
      msg.textContent=hits.length?('Resultados para «'+si.value.trim()+'»: '+hits.length):('No encontramos entradas para «'+si.value.trim()+'».');
      grid.innerHTML=hits.map(function(p){
        var tag=p.l.length?'<a class="tag" href="'+BASE+'/search/label/'+encodeURIComponent(p.l[0])+'">'+esc(p.l[0])+'</a>':'';
        var img=p.i?'<img alt="'+esc(p.t)+'" src="'+esc(p.i)+'" height="500" width="800" loading="lazy">':'<span class="ph"><i class="fas fa-microchip"></i></span>';
        return '<article class="card"><div class="card-img"><a class="img-link" href="'+BASE+esc(p.u)+'">'+img+'</a>'+tag+'</div><div class="card-body"><h2 class="card-title"><a href="'+BASE+esc(p.u)+'">'+esc(p.t)+'</a></h2><p class="card-snippet">'+esc(p.s)+'</p><div class="card-foot"><span><i class="far fa-clock"></i> '+esc(p.d)+'</span><a class="more" href="'+BASE+esc(p.u)+'">Leer <i class="fas fa-arrow-right"></i></a></div></div></article>';
      }).join('');
      bgAll(grid);
    }
    fetch(BASE+'/search.json').then(function(r){return r.json();}).then(function(j){data=j;render();});
    si.addEventListener('input',function(){ if(data){ history.replaceState(null,'','?q='+encodeURIComponent(si.value)); render(); } });
    var hs=d.querySelector('.cm-search input'); if(hs) hs.value=q;
  }
})();
