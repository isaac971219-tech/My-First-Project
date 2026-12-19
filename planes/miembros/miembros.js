/* Área de miembros: pinta el programa semana a semana y la guía de ejercicios
   a partir de window.PLAN_DATA (planes/miembros/data/<plan>.js).
   Imágenes: free-exercise-db (dominio público) vía jsDelivr. */
(function(){
  var D = window.PLAN_DATA; if (!D) return;
  var IMG = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/';
  var UI = {
    en:{area:'Members area',weeks:'weeks',perweek:'sessions / week',session:'per session',program:'Your program',week:'Week',day:'Day',sets:'Sets × reps',rest:'Rest',done:'Done',markdone:'Mark as done',guide:'Exercise guide',guidelead:'Every exercise in your plan, with the start and finish position, step-by-step technique and the most common mistakes.',open:'See technique',start:'Start',finish:'Finish',steps:'How to do it',cues:'Key cues',errors:'Common mistakes',muscles:'Muscles',close:'Close',noimg:'Guide without photo',back:'Back to the plan',phase:'Phase',progress:'days done',habits:'This week’s habits',nprog:'Program',nguide:'Guide',personal:'This is the base program. After your check-in, loads and exercises are adjusted to your level, schedule and equipment.'},
    es:{area:'Área de miembros',weeks:'semanas',perweek:'sesiones / semana',session:'por sesión',program:'Tu programa',week:'Semana',day:'Día',sets:'Series × reps',rest:'Descanso',done:'Hecho',markdone:'Marcar como hecho',guide:'Guía de ejercicios',guidelead:'Todos los ejercicios de tu plan, con la posición inicial y final, la técnica paso a paso y los errores más comunes.',open:'Ver técnica',start:'Inicio',finish:'Final',steps:'Cómo hacerlo',cues:'Claves',errors:'Errores comunes',muscles:'Músculos',close:'Cerrar',noimg:'Guía sin foto',back:'Volver al plan',phase:'Fase',progress:'días hechos',habits:'Hábitos de la semana',nprog:'Programa',nguide:'Guía',personal:'Este es el programa base. Después de tu revisión, las cargas y los ejercicios se ajustan a tu nivel, horario y material.'},
    de:{area:'Mitgliederbereich',weeks:'Wochen',perweek:'Einheiten / Woche',session:'pro Einheit',program:'Dein Programm',week:'Woche',day:'Tag',sets:'Sätze × Wdh.',rest:'Pause',done:'Erledigt',markdone:'Als erledigt markieren',guide:'Übungsguide',guidelead:'Alle Übungen deines Plans mit Start- und Endposition, Technik Schritt für Schritt und den häufigsten Fehlern.',open:'Technik ansehen',start:'Start',finish:'Ende',steps:'So geht’s',cues:'Wichtige Punkte',errors:'Häufige Fehler',muscles:'Muskeln',close:'Schließen',noimg:'Guide ohne Foto',back:'Zurück zum Plan',phase:'Phase',progress:'Tage erledigt',habits:'Gewohnheiten der Woche',nprog:'Programm',nguide:'Guide',personal:'Das ist das Basisprogramm. Nach deinem Check-in werden Gewichte und Übungen an dein Level, deinen Zeitplan und deine Ausrüstung angepasst.'}
  };
  var lang = 'en'; try { lang = localStorage.getItem('isaac-lang') || 'en'; } catch(e) {}
  if (!UI[lang]) lang = 'en';
  var KEYW = 'isaac-week-' + D.plan, KEYD = 'isaac-done-' + D.plan;
  var week = 1; try { week = +localStorage.getItem(KEYW) || 1; } catch(e) {}
  var done = {}; try { done = JSON.parse(localStorage.getItem(KEYD) || '{}'); } catch(e) {}
  if (week < 1 || week > D.weeks.length) week = 1;

  function t(o){ if (o == null) return ''; if (typeof o === 'string') return o; return o[lang] || o.en || ''; }
  function u(k){ return UI[lang][k]; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function $(s){ return document.querySelector(s); }
  function ex(id){ return D.exercises[id] || { name:{en:id}, img:null }; }
  function thumb(e, n, cls){
    if (e.img) return '<img class="'+cls+'" loading="lazy" src="'+IMG+e.img+'/'+n+'.jpg" alt="'+esc(t(e.name))+' · '+esc(n ? u('finish') : u('start'))+'">';
    return '<div class="'+cls+' noimg"><span>'+esc(t(e.name))+'</span></div>';
  }

  function renderHead(){
    $('#m-area').textContent = u('area');
    $('#m-intro').textContent = t(D.intro);
    $('#m-stats').innerHTML =
      '<div><b>'+D.weeks.length+'</b><span>'+u('weeks')+'</span></div>'+
      '<div><b>'+esc(D.perWeek)+'</b><span>'+u('perweek')+'</span></div>'+
      '<div><b>'+esc(D.sessionLength)+'</b><span>'+u('session')+'</span></div>';
    $('#m-back').textContent = u('back');
    $('#m-personal').textContent = u('personal');
    $('#m-nav-program').textContent = u('nprog');
    $('#m-nav-guide').textContent = u('nguide');
  }

  function renderTabs(){
    var h = '';
    D.phases.forEach(function(p, i){
      h += '<div class="ph"><div class="ph-name"><span>'+u('phase')+' '+(i+1)+'</span>'+esc(t(p.name))+'</div><div class="ph-weeks">';
      p.weeks.forEach(function(w){
        var wk = D.weeks[w-1], nd = wk.days.length, nDone = 0;
        for (var d = 0; d < nd; d++) if (done[w+'-'+d]) nDone++;
        h += '<button type="button" class="wk'+(w===week?' on':'')+(nDone===nd?' full':'')+'" data-week="'+w+'" aria-pressed="'+(w===week)+'">'+w+'</button>';
      });
      h += '</div></div>';
    });
    $('#m-tabs').innerHTML = h;
    [].forEach.call(document.querySelectorAll('[data-week]'), function(b){
      b.addEventListener('click', function(){ week = +b.dataset.week; try { localStorage.setItem(KEYW, week); } catch(e) {} renderTabs(); renderWeek(); });
    });
  }

  function renderWeek(){
    var wk = D.weeks[week-1], ph = D.phases.filter(function(p){ return p.weeks.indexOf(week) > -1; })[0];
    var nDone = 0; wk.days.forEach(function(_, d){ if (done[week+'-'+d]) nDone++; });
    var h = '<div class="wk-head"><div><div class="eyebrow">'+u('program')+(ph ? ' · '+esc(t(ph.name)) : '')+'</div>'+
            '<h2 class="h2">'+u('week')+' '+week+'</h2>'+
            (wk.note ? '<p class="lead">'+esc(t(wk.note))+'</p>' : (ph && ph.focus ? '<p class="lead">'+esc(t(ph.focus))+'</p>' : ''))+'</div>'+
            '<div class="wk-prog"><b>'+nDone+'/'+wk.days.length+'</b><span>'+u('progress')+'</span></div></div>'+
            (wk.habits && wk.habits.length ? '<div class="habits"><div class="eyebrow">'+u('habits')+'</div><ul>'+wk.habits.map(function(x){ return '<li>'+esc(t(x))+'</li>'; }).join('')+'</ul></div>' : '')+
            '<div class="days">';
    wk.days.forEach(function(day, d){
      var key = week+'-'+d, isDone = !!done[key];
      h += '<article class="day'+(isDone?' is-done':'')+'"><header class="day-head"><div><div class="ex-num">'+u('day')+' '+(d+1)+'</div><h3 class="h3">'+esc(t(day.title))+'</h3>'+
           (day.note ? '<p class="day-note">'+esc(t(day.note))+'</p>' : '')+'</div>'+
           '<label class="chk"><input type="checkbox" data-done="'+key+'"'+(isDone?' checked':'')+'><span>'+(isDone?u('done'):u('markdone'))+'</span></label></header><ol class="items">';
      day.items.forEach(function(it, i){
        var e = ex(it.ex);
        h += '<li><button type="button" class="item" data-ex="'+esc(it.ex)+'">'+thumb(e, 0, 'it-img')+
             '<span class="it-body"><span class="it-name">'+(i+1)+'. '+esc(t(e.name))+'</span>'+
             '<span class="it-meta"><b>'+esc(t(it.sets))+'</b>'+(it.rest ? ' · '+u('rest')+' '+esc(t(it.rest)) : '')+'</span>'+
             (it.note ? '<span class="it-note">'+esc(t(it.note))+'</span>' : '')+
             '<span class="it-open">'+u('open')+' →</span></span></button></li>';
      });
      h += '</ol></article>';
    });
    h += '</div>';
    $('#m-week').innerHTML = h;
    bindItems($('#m-week'));
    [].forEach.call(document.querySelectorAll('[data-done]'), function(c){
      c.addEventListener('change', function(){
        if (c.checked) done[c.dataset.done] = 1; else delete done[c.dataset.done];
        try { localStorage.setItem(KEYD, JSON.stringify(done)); } catch(e) {}
        renderTabs(); renderWeek();
      });
    });
  }

  function renderGuide(){
    $('#m-guide-title').textContent = u('guide');
    $('#m-guide-lead').textContent = u('guidelead');
    var ids = [], seen = {};
    D.weeks.forEach(function(w){ w.days.forEach(function(d){ d.items.forEach(function(it){ if (!seen[it.ex]) { seen[it.ex] = 1; ids.push(it.ex); } }); }); });
    $('#m-lib').innerHTML = ids.map(function(id){
      var e = ex(id);
      return '<button type="button" class="lib" data-ex="'+esc(id)+'"><span class="lib-imgs">'+thumb(e,0,'lib-a')+(e.img ? thumb(e,1,'lib-b') : '')+'</span>'+
             '<span class="lib-name">'+esc(t(e.name))+'</span><span class="lib-mus">'+esc(t(e.muscles))+'</span></button>';
    }).join('');
    bindItems($('#m-lib'));
  }

  var modal, lastFocus;
  function openEx(id){
    var e = ex(id); lastFocus = document.activeElement;
    function list(o, tag){ var a = (o && (o[lang] || o.en)) || []; return a.length ? '<'+tag+'>'+a.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join('')+'</'+tag+'>' : ''; }
    modal.querySelector('.md-body').innerHTML =
      '<div class="md-imgs">'+(e.img ? '<figure>'+thumb(e,0,'md-img')+'<figcaption>'+u('start')+'</figcaption></figure><figure>'+thumb(e,1,'md-img')+'<figcaption>'+u('finish')+'</figcaption></figure>'
                                     : '<figure class="wide">'+thumb(e,0,'md-img')+'<figcaption>'+u('noimg')+'</figcaption></figure>')+'</div>'+
      '<div class="md-text"><div class="eyebrow">'+u('muscles')+' · '+esc(t(e.muscles))+'</div><h2 class="h2" id="md-title">'+esc(t(e.name))+'</h2>'+
      '<h4>'+u('steps')+'</h4>'+list(e.steps,'ol')+
      (e.cues ? '<h4>'+u('cues')+'</h4>'+list(e.cues,'ul') : '')+
      (e.errors ? '<h4>'+u('errors')+'</h4>'+list(e.errors,'ul') : '')+'</div>';
    modal.querySelector('.md-close').setAttribute('aria-label', u('close'));
    modal.hidden = false; document.body.style.overflow = 'hidden';
    modal.querySelector('.md-close').focus();
  }
  function closeEx(){ modal.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  function bindItems(root){ [].forEach.call(root.querySelectorAll('[data-ex]'), function(b){ b.addEventListener('click', function(){ openEx(b.dataset.ex); }); }); }

  function all(){ renderHead(); renderTabs(); renderWeek(); renderGuide(); }
  document.addEventListener('DOMContentLoaded', function(){
    modal = $('#m-modal');
    modal.addEventListener('click', function(ev){ if (ev.target === modal || ev.target.closest('.md-close')) closeEx(); });
    document.addEventListener('keydown', function(ev){ if (ev.key === 'Escape' && !modal.hidden) closeEx(); });
    [].forEach.call(document.querySelectorAll('[data-lang]'), function(b){
      b.addEventListener('click', function(){ lang = UI[b.dataset.lang] ? b.dataset.lang : 'en'; all(); });
    });
    all();
  });
})();
