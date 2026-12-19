/* Modo administrador (solo para Isaac).
   Se activa abriendo cualquier página con #admin=<clave> (en el hash: no se envía al servidor) (la clave no está en el código: solo su SHA-256).
   Se desactiva con #admin=off. Queda guardado en este navegador (localStorage 'isaac-admin').
   Muestra un botón flotante con acceso a las 6 áreas de miembros. Los clientes no lo ven. */
(function(){
  var HASH = '77bf8b7cf6da38aec35a21dc3064f68d2f0b49854e69c8e911ff8d83cba4f417';
  var KEY = 'isaac-admin';
  var me = document.currentScript && document.currentScript.src;
  var base = me ? me.replace(/admin\.js(\?.*)?$/, '') : '';
  var plans = [['fat-loss','Fat Loss'],['mass','Mass'],['get-strong','Get Strong'],['shred','Shred'],['functional','Functional'],['fit-nutrition','Fit Nutrition']];
  function on(){ try { return localStorage.getItem(KEY) === HASH; } catch(e) { return false; } }
  function cleanUrl(){ history.replaceState(null, '', location.pathname + location.search); }
  function sha(s){ return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function(b){ return Array.prototype.map.call(new Uint8Array(b), function(x){ return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
  function show(){
    if (document.getElementById('isaac-admin')) return;
    var css = document.createElement('style');
    css.textContent = '#isaac-admin{position:fixed;right:18px;bottom:18px;z-index:9999;font-family:Inter,Arial,sans-serif}'+
      '#isaac-admin>button{display:flex;align-items:center;gap:.5rem;padding:.8em 1.3em;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(20,20,20,.92);color:#fff;font:700 .72rem Inter,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;box-shadow:0 12px 40px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}'+
      '#isaac-admin>button::before{content:"";width:7px;height:7px;border-radius:50%;background:#B08D57;box-shadow:0 0 10px #B08D57}'+
      '#isaac-admin .ia-menu{position:absolute;right:0;bottom:calc(100% + 10px);min-width:230px;padding:.6rem;border:1px solid rgba(255,255,255,.15);border-radius:16px;background:rgba(20,20,20,.97);box-shadow:0 24px 60px rgba(0,0,0,.6)}'+
      '#isaac-admin .ia-menu[hidden]{display:none}'+
      '#isaac-admin .ia-t{padding:.4rem .7rem .6rem;font-size:.62rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#B08D57}'+
      '#isaac-admin a{display:block;padding:.6rem .7rem;border-radius:10px;color:#e6e6e6;text-decoration:none;font-size:.9rem}'+
      '#isaac-admin a:hover{background:rgba(255,255,255,.08);color:#fff}'+
      '#isaac-admin .ia-off{margin-top:.3rem;border-top:1px solid rgba(255,255,255,.1);padding-top:.7rem;color:#8f8f8f;font-size:.78rem}';
    document.head.appendChild(css);
    var w = document.createElement('div'); w.id = 'isaac-admin';
    w.innerHTML = '<div class="ia-menu" hidden><div class="ia-t">Admin · Full access</div>'+
      plans.map(function(p){ return '<a href="'+base+'miembros/'+p[0]+'.html">'+p[1]+'</a>'; }).join('')+
      '<a href="#" class="ia-off">Salir del modo admin</a></div><button type="button" aria-expanded="false">Admin</button>';
    document.body.appendChild(w);
    var btn = w.querySelector('button'), menu = w.querySelector('.ia-menu');
    btn.addEventListener('click', function(){ menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', String(!menu.hidden)); });
    w.querySelector('.ia-off').addEventListener('click', function(e){ e.preventDefault(); try { localStorage.removeItem(KEY); } catch(x) {} w.remove(); });
    document.addEventListener('click', function(e){ if (!w.contains(e.target)) { menu.hidden = true; btn.setAttribute('aria-expanded','false'); } });
  }
  function start(){
    var m = location.hash.match(/^#admin=([^&]*)/); var q = m ? decodeURIComponent(m[1]) : null;
    if (q === 'off') { try { localStorage.removeItem(KEY); } catch(e) {} cleanUrl(); return; }
    if (q && window.crypto && crypto.subtle) {
      sha(q).then(function(h){ if (h === HASH) { try { localStorage.setItem(KEY, HASH); } catch(e) {} show(); } cleanUrl(); });
      return;
    }
    if (on()) show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
