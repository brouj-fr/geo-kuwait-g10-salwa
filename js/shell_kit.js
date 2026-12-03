/* أدوات مشتركة للهيكل: بانر الأقسام، العدّ التصاعدي، السحب والإفلات (مع النقر كبديل)، أسئلة الاختيار. */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};
function H(){ return window.GEO_H; }
K.a = function(p){ var h=H(); return h ? h.asset(p) : p; };
K.shuffle = function(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; };
/* خلط الخيارات بحيث لا يبقى الصحيح دائمًا في الموضع نفسه */
K.mix = function(opts, correct){ var r, n=0; do{ r=K.shuffle(opts); n++; } while(r[0]===correct && n<4); return r; };
K.esc = function(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); };
K.reduced = function(){ return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

/* بانر علوي بنمط السرد التمريري: عنوان ضخم + كلمة برتقالية + أرقام تعدّ */
K.banner = function(o){
  var st = (o.stats||[]).map(function(s){ return '<div class="kb-stat"><b class="num" data-count="'+s[0]+'">'+(K.reduced()?s[0]:0)+'</b><span>'+s[1]+'</span></div>'; }).join('');
  return '<section class="kb"><div class="kb-bg" style="background-image:url(\''+K.a(o.img)+'\')"></div><div class="kb-shade"></div>'+
    '<div class="kb-in"><div class="kb-kicker">'+o.kicker+'</div><h1 class="kb-h">'+o.t1+' <span class="acc">'+o.acc+'</span>'+(o.t2?' '+o.t2:'')+'</h1>'+
    (o.sub?'<p class="kb-sub">'+o.sub+'</p>':'')+(st?'<div class="kb-stats">'+st+'</div>':'')+(o.extra||'')+'</div></section>';
};

/* عدّ تصاعدي عند الظهور */
K.countUp = function(root){
  var els = (root||document).querySelectorAll('[data-count]');
  function run(el){
    if(el._done) return; el._done = 1;
    var to = parseFloat(String(el.getAttribute('data-count')).replace(/,/g,'')), comma = String(el.getAttribute('data-count')).indexOf(',')>-1;
    if(K.reduced()){ el.textContent = el.getAttribute('data-count'); return; }
    var t0 = null, d = 1200;
    function f(ts){ if(!t0) t0=ts; var p=Math.min(1,(ts-t0)/d), e=1-Math.pow(1-p,3), v=Math.round(to*e);
      el.textContent = comma ? v.toLocaleString('en-US') : String(v); if(p<1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }
  if(!('IntersectionObserver' in window)){ [].forEach.call(els, run); return; }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ run(e.target); io.unobserve(e.target); } }); }, {threshold:.3});
  [].forEach.call(els, function(el){ io.observe(el); });
};

/* ظهور تدريجي للعناصر .rv عند التمرير */
K.reveal = function(root){
  var els = (root||document).querySelectorAll('.rv');
  if(K.reduced() || !('IntersectionObserver' in window)){ [].forEach.call(els,function(e){e.classList.add('in');}); return; }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {threshold:.12});
  [].forEach.call(els, function(el){ io.observe(el); });
};

/* سحب وإفلات + نقر بديل (مناسب للسبورة واللمس)
   opt: {chip:'selector', target:'selector', drop:function(chipEl, targetEl)} */
K.dnd = function(root, opt){
  var sel = null, justDragged = false;
  function clear(){ if(sel){ sel.classList.remove('sel'); sel=null; } [].forEach.call(root.querySelectorAll('.k-armed'),function(t){t.classList.remove('k-armed');}); }
  root.addEventListener('click', function(e){
    if(justDragged){ justDragged=false; return; }
    var c = e.target.closest(opt.chip);
    if(c && root.contains(c) && !c.classList.contains('used')){
      var same = sel===c; clear(); if(!same){ sel=c; c.classList.add('sel'); [].forEach.call(root.querySelectorAll(opt.target),function(t){ if(!t.classList.contains('ok')) t.classList.add('k-armed'); }); }
      return;
    }
    var t = e.target.closest(opt.target);
    if(t && sel && root.contains(t)){ var s=sel; clear(); opt.drop(s, t); }
  });
  root.addEventListener('pointerdown', function(e){
    var c = e.target.closest(opt.chip);
    if(!c || !root.contains(c) || c.classList.contains('used') || (e.button && e.button!==0)) return;
    var sx=e.clientX, sy=e.clientY, g=null, moved=false, hot=null;
    function mv(ev){
      if(!moved && Math.abs(ev.clientX-sx)+Math.abs(ev.clientY-sy) < 8) return;
      if(!moved){ moved=true; clear(); g=c.cloneNode(true); g.classList.add('k-ghost'); g.classList.remove('sel'); document.body.appendChild(g); c.classList.add('dragging'); }
      ev.preventDefault();
      g.style.left=ev.clientX+'px'; g.style.top=ev.clientY+'px';
      g.style.display='none'; var el=document.elementFromPoint(ev.clientX, ev.clientY); g.style.display='';
      var t = el && el.closest(opt.target);
      if(hot && hot!==t) hot.classList.remove('k-hot');
      hot = (t && root.contains(t)) ? t : null; if(hot) hot.classList.add('k-hot');
    }
    function up(ev){
      document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
      if(!moved) return;
      justDragged = true; setTimeout(function(){ justDragged=false; }, 60);
      if(g) g.remove(); c.classList.remove('dragging'); if(hot) hot.classList.remove('k-hot');
      if(hot) opt.drop(c, hot);
    }
    document.addEventListener('pointermove', mv, {passive:false}); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  });
};

/* سؤال اختيار من متعدد؛ opts[0] هو الصحيح دائمًا في البيانات وتُخلط عند العرض */
K.mcq = function(el, q, opts, onDone){
  var correct = opts[0], mixed = K.mix(opts, correct), tries = 0;
  el.innerHTML = '<div class="k-mcq"><div class="k-q">'+q+'</div><div class="k-opts">'+mixed.map(function(o,i){ return '<button class="k-opt" data-i="'+i+'">'+o+'</button>'; }).join('')+'</div></div>';
  [].forEach.call(el.querySelectorAll('.k-opt'), function(b){
    b.onclick = function(){
      if(b.disabled) return; var v = mixed[+b.getAttribute('data-i')];
      if(v===correct){ b.classList.add('good'); [].forEach.call(el.querySelectorAll('.k-opt'),function(x){x.disabled=true;}); onDone && onDone(tries); }
      else { tries++; b.classList.add('bad'); b.disabled=true; K.say('إجابة غير صحيحة، حاول مرة أخرى'); }
    };
  });
};
K.say = function(t){ var h=H(); if(h) h.toast(t); };
K.stars = function(n){ var s=''; for(var i=0;i<3;i++) s+='<i class="'+(i<n?'on':'')+'">★</i>'; return '<span class="k-stars">'+s+'</span>'; };
K.starsFor = function(mist, total){ var r = mist/Math.max(1,total); return r<=.15?3:(r<=.5?2:1); };
})();
