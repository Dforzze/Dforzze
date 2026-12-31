// ============================================================
// Menú de celular igual al de la tienda (para About y Membership)
// En computadora no hace nada.
// ============================================================
(function(){
  var page = (location.pathname.split('/').pop() || 'tienda.html');
  var css = ''
    + '@media(max-width:767px){'
    + '.mm-old{display:none!important}'
    + '.mm-hdr{position:fixed;top:0;left:0;right:0;z-index:150;background:rgba(0,0,0,.92);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-bottom:1px solid rgba(255,255,255,.06)}'
    + '.mm-in{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:54px;padding:0 10px}'
    + '.mm-burger{justify-self:start;background:none;border:none;cursor:pointer;padding:10px;display:flex;flex-direction:column;gap:5px}'
    + '.mm-burger span{display:block;width:22px;height:2px;background:#fff;border-radius:2px}'
    + '.mm-logo{display:flex;align-items:center;justify-content:center}'
    + '.mm-logo img{height:36px;width:auto;filter:brightness(0) invert(1)}'
    + '.mm-cart{justify-self:end;position:relative;width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:#fff}'
    + '.mm-badge{position:absolute;top:4px;right:2px;min-width:16px;height:16px;border-radius:8px;background:#fff;color:#000;font-size:9px;font-weight:800;display:none;align-items:center;justify-content:center;padding:0 4px;font-family:inherit}'
    + '.mm-panel{display:none;position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.97);flex-direction:column;align-items:center;justify-content:center}'
    + '.mm-panel.open{display:flex}'
    + '.mm-x{position:absolute;top:20px;right:20px;background:none;border:none;color:#fff;font-size:28px;cursor:pointer;line-height:1}'
    + '.mm-panel img{height:48px;width:auto;filter:brightness(0) invert(1);margin-bottom:48px;opacity:.6}'
    + '.mm-panel a{color:rgba(255,255,255,.7);font-weight:700;font-size:28px;letter-spacing:-.02em;text-transform:uppercase;text-decoration:none;padding:16px 0;border-bottom:1px solid rgba(255,255,255,.08);width:80%;text-align:center;font-family:inherit}'
    + '.mm-panel a:last-of-type{border-bottom:none}'
    + '.mm-panel a.on{color:#fff;font-weight:800;font-size:32px}'
    + '}'
    + '@media(min-width:768px){.mm-hdr,.mm-panel{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function link(href, txt){ return '<a href="' + href + '"' + (page === href ? ' class="on"' : '') + '>' + txt + '</a>'; }

  function build(){
    // Oculta en celular el encabezado propio de la página
    [].forEach.call(document.querySelectorAll('header'), function(h){ h.classList.add('mm-old'); });
    var mm = document.getElementById('mobMenu'); if(mm) mm.classList.add('mm-old');

    var hdr = document.createElement('div'); hdr.className = 'mm-hdr';
    hdr.innerHTML = '<div class="mm-in">'
      + '<button class="mm-burger" aria-label="Menú" onclick="mmToggle()"><span></span><span></span><span></span></button>'
      + '<a class="mm-logo" href="dforzze.html" aria-label="DFORZZE"><img src="images/logo.png" alt="DFORZZE"></a>'
      + '<a class="mm-cart" href="tienda.html#carrito" aria-label="Carrito"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg><span class="mm-badge" id="mmCount">0</span></a>'
      + '</div>';
    var panel = document.createElement('div'); panel.className = 'mm-panel'; panel.id = 'mmPanel';
    panel.innerHTML = '<button class="mm-x" onclick="mmToggle()" aria-label="Cerrar">✕</button>'
      + '<img src="images/logo.png" alt="DFORZZE">'
      + link('tienda.html','Tienda') + link('dforzze.html','Membership') + link('about.html','About');
    document.body.insertBefore(panel, document.body.firstChild);
    document.body.insertBefore(hdr, document.body.firstChild);

    // Número de prendas en el carrito
    try{
      var g = JSON.parse(sessionStorage.getItem('dforzze_cart') || 'null');
      var n = (g && Date.now() - g.t < 3600000 ? g.c : []).reduce(function(s,i){ return s + (i.qty||0); }, 0);
      var b = document.getElementById('mmCount'); if(n){ b.textContent = n; b.style.display = 'flex'; }
    }catch(e){}
    [].forEach.call(panel.querySelectorAll('a'), function(a){ a.addEventListener('click', function(){ mmToggle(false); }); });
  }
  window.mmToggle = function(force){
    var p = document.getElementById('mmPanel'); if(!p) return;
    var open = typeof force === 'boolean' ? force : !p.classList.contains('open');
    p.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
