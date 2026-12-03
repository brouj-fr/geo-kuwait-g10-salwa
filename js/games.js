/* قاعة الألعاب: 16 لعبة (4 لكل وحدة)، لكل لعبة بطاقة مصوّرة خاصة بها، والإجابات تُخلط في كل مرة. */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};
function H(){ return window.GEO_H; }
function quizOf(u){ var r=[]; H().lessonsOf(u).forEach(function(l){ (l.quiz||[]).forEach(function(q){ r.push(q); }); }); return r; }
function termsOf(u){ var r=[]; H().lessonsOf(u).forEach(function(l){ (l.terms||[]).forEach(function(t){ r.push([t.t, t.d]); }); }); return r; }
function MS(i){ return (window.MEMORY_SETS||[])[i]||{pairs:[]}; }
function SS(i){ return (window.SORT_SETS||[])[i]||{bins:[],items:[]}; }

var GAMES = [
 {id:'u1-terms', unit:1, type:'match', img:'c01', title:'صِل المفهوم بتعريفه', sub:'مفاهيم الوحدة الأولى', data:function(){ return {pairs:K.shuffle(termsOf(1)).slice(0,6), ha:'المفهوم', hb:'التعريف'}; }},
 {id:'u1-tf', unit:1, type:'tf', img:'c02', title:'صح أم خطأ؟', sub:'تحقّق من المعلومة كما يفعل المؤرخ', data:function(){ return {qs:quizOf(1)}; }},
 {id:'u1-order', unit:1, type:'order', img:'c03', title:'خطوات البحث التاريخي', sub:'رتّب الخطوات كما يفعل الباحث', data:function(){ var l=H().lesson('1-2'); return {h:'رتّب خطوات البحث التاريخي من الأولى إلى الأخيرة:', items:(l&&l.order?l.order.items:[])}; }},
 {id:'u1-race', unit:1, type:'race', img:'c04', title:'سباق مع الزمن', sub:'أجب قبل أن تنفد الرمال', data:function(){ return {qs:quizOf(1)}; }},

 {id:'u2-titles', unit:2, type:'memory', img:'c06', title:'ذاكرة ألقاب الحكام', sub:'اقلب البطاقات وطابق الحاكم بلقبه', data:function(){ return {pairs:MS(0).pairs}; }},
 {id:'u2-places', unit:2, type:'match', img:'c13', title:'أماكن وأحداث', sub:'صِل المكان بالحضارة أو الحدث', data:function(){ return {pairs:MS(1).pairs, ha:'المكان', hb:'الحضارة / الحدث'}; }},
 {id:'u2-order', unit:2, type:'order', img:'c07', title:'رتّب الأحداث', sub:'من الأقدم إلى الأحدث', data:function(){ return {h:'رتّب الأحداث التالية من الأقدم إلى الأحدث:', items:['إقامة العتوب في قرية الفريحة','انتقال العتوب إلى الكويت','اختيار الشيخ صباح الأول حاكمًا للكويت','بناء السور الأول']}; }},
 {id:'u2-race', unit:2, type:'race', img:'c05', title:'سباق السفينة', sub:'أسئلة الوحدة الثانية على الوقت', data:function(){ return {qs:quizOf(2)}; }},

 {id:'u3-density', unit:3, type:'sort', img:'c11', title:'أين يتركّز السكان؟', sub:'صنّف المناطق حسب الكثافة', data:function(){ return SS(2); }},
 {id:'u3-factors', unit:3, type:'sort', img:'c10', title:'عوامل توزيع السكان', sub:'طبيعية أم بشرية؟', data:function(){ return SS(3); }},
 {id:'u3-terms', unit:3, type:'match', img:'c09', title:'قاموس الجغرافي', sub:'صِل المفهوم الجغرافي بتعريفه', data:function(){ return {pairs:K.shuffle(termsOf(3)).slice(0,6), ha:'المفهوم', hb:'التعريف'}; }},
 {id:'u3-tf', unit:3, type:'tf', img:'c12', title:'صح أم خطأ؟', sub:'الموقع والحدود والسكان', data:function(){ return {qs:quizOf(3)}; }},

 {id:'u4-surface', unit:4, type:'memory', img:'c14', title:'ذاكرة مظاهر السطح', sub:'طابق المكان بنوعه', data:function(){ return {pairs:MS(2).pairs}; }},
 {id:'u4-numbers', unit:4, type:'match', img:'c16', title:'الكويت في أرقام', sub:'صِل المعلومة برقمها من الكتاب', data:function(){ return {pairs:MS(3).pairs, ha:'المعلومة', hb:'الرقم'}; }},
 {id:'u4-coast', unit:4, type:'sort', img:'c08', title:'الأشكال الساحلية', sub:'جزر وخلجان ورؤوس وأخوار', data:function(){ return SS(1); }},
 {id:'u4-climate', unit:4, type:'sort', img:'c15', title:'الرياح والأمطار', sub:'صنّف عناصر مناخ الكويت', data:function(){ return SS(4); }}
];

/* صور بطاقات الألعاب: لكل عنصر صورته الخاصة (assets/img/games). المفتاح = نص البطاقة. */
var IMGS = {
 'u1-terms':{'علم التاريخ':'t1_history','مصادر دراسة التاريخ':'t1_sources','الباحث التاريخي':'t1_researcher','التحليل التاريخي':'t1_analysis','الهوية الوطنية':'t1_identity','الوعي المجتمعي':'t1_awareness','تزييف التاريخ':'t1_forgery'},
 'u2-places':{'منطقة الصبية':'sabiya','جزيرة فيلكا':'failaka','كاظمة':'kazma','القصر الأحمر':'redpalace','الهدار':'hadar','الفريحة':'fariha'},
 'u2-titles':{'الشيخ مبارك الصباح':'p_mubarak','الشيخ عبدالله السالم':'p_abdullah','الشيخ صباح السالم':'p_sabah','الشيخ جابر الأحمد':'p_jaber','الشيخ سعد العبدالله':'p_saad','الشيخ مشعل الأحمد':'p_mishal'},
 'u3-terms':{'علم الجغرافيا':'t3_geo','المكان':'t3_place','الموقع الجغرافي':'t3_location','القيمة الاستراتيجية':'t3_strategic','مظاهر سطح الأرض':'t3_surface','المناخ':'t3_climate','الحدود السياسية':'t3_borders','السكان':'t3_pop','الكثافة السكانية':'t3_density'},
 'u3-density':{'المدن الكبرى':'d_cities','المناطق الصناعية':'d_industry','السهول الخصبة':'d_plains','المناطق الساحلية':'d_coast','الصحاري':'d_desert','المناطق الجبلية الوعرة':'d_mount','المناطق شديدة البرودة':'d_cold'},
 'u3-factors':{'التضاريس':'f_terrain','الأرض الخصبة':'f_fertile','المواصلات':'f_transport','فرص العمل':'f_jobs','النشاط الاقتصادي':'f_economy'},
 'u4-surface':{'هضبة الأحمدي':'ahmadi','جال الزور':'jal','الدبدبة':'dibdiba','الباطن':'batin','أم العيش':'umaleesh','أم نقا':'umnaqa'},
 'u4-numbers':{'مساحة الكويت':'area','طول الحدود الكلي':'border_total','الحدود البرية':'border_land','طول السواحل':'coastlen','أول تعداد رسمي':'census','قرار مجلس الأمن':'unsc'},
 'u4-coast':{'بوبيان':'c_bubiyan','قاروه':'c_qaruh','جون الكويت':'c_kuwaitbay','خليج الصليبخات':'c_sulaibikhat','رأس الأرض':'c_rasard','رأس عشيرج':'c_rasashairij','خور عبدالله':'c_khorabdullah','خور العمي':'c_khorummi'},
 'u4-climate':{'الكوس':'w_kaus','السموم':'w_samum','الشمالية الغربية':'w_shamal','الإعصارية':'w_cyclonic','الرعدية':'w_thunder'}
};
function gimg(d, t, cls){ var n = d.im && d.im[t]; return n ? '<img class="gm-ph'+(cls?' '+cls:'')+'" alt="" draggable="false" loading="lazy" src="'+K.a('assets/img/games/'+n+'.jpg')+'">' : ''; }
K.GAMES = GAMES;
var TYPE = {match:'مطابقة', memory:'ذاكرة', sort:'تصنيف', order:'ترتيب', tf:'صح أم خطأ', race:'سباق'};

K.games = function(view, id){
  var g = GAMES.filter(function(x){ return x.id===id; })[0];
  if(g) return run(view, g);
  hall(view);
};

function hall(v){
  var h = H(), played = GAMES.filter(function(g){ return h.S.games[g.id]; }).length;
  var html = K.banner({img:'assets/img/games_hall.jpg', kicker:'تعلّم باللعب • أربع ألعاب لكل وحدة', t1:'قاعة', acc:'الألعاب',
    sub:'مطابقة، ذاكرة، تصنيف، ترتيب، صح أم خطأ، وسباق مع الزمن. الإجابات تتبدّل في كل مرة.',
    stats:[[GAMES.length,'لعبة'],[4,'وحدات'],[played,'لعبتها']]});
  html += '<div class="gm-hall">';
  h.U.forEach(function(u){
    html += '<section class="ml-sec rv" style="--uc:'+u.color+'"><h2 class="ml-sec-h"><span>'+u.name+'</span>'+u.title+'</h2><div class="gm-cards">';
    GAMES.filter(function(g){ return g.unit===u.id; }).forEach(function(g){
      var best = h.S.games[g.id];
      html += '<a class="gm-card" href="#game/'+g.id+'"><div class="gm-img"><img loading="lazy" alt="" src="'+K.a('assets/img/cards/'+g.img+'.jpg')+'"><span class="gm-type">'+TYPE[g.type]+'</span></div>'+
        '<div class="gm-cb"><h3>'+g.title+'</h3><p>'+g.sub+'</p>'+(best?'<span class="gm-best">أفضل نتيجة: '+K.stars(best.s||1)+'</span>':'<span class="gm-go">العب ←</span>')+'</div></a>';
    });
    html += '</div></section>';
  });
  v.innerHTML = html + '</div>';
  K.countUp(v); K.reveal(v);
}

function run(v, g){
  var h = H(), u = h.unit(g.unit), d = g.data(); d.im = IMGS[g.id] || null;
  v.innerHTML = '<div class="gm-run" style="--uc:'+u.color+'"><div class="gm-head"><img alt="" src="'+K.a('assets/img/cards/'+g.img+'.jpg')+'"><div><span class="gm-tag">'+u.name+' • '+TYPE[g.type]+'</span><h2>'+g.title+'</h2><p>'+g.sub+'</p></div>'+
    '<div class="gm-hud" id="gHud"></div></div><div class="gm-board" id="gB"></div><div class="gm-foot"><button class="btn ghost" id="gR">↻ العب من جديد (ترتيب جديد)</button><a class="btn ghost" href="#games">كل الألعاب</a></div></div>';
  document.getElementById('gR').onclick = function(){ run(v, g); };
  var B = document.getElementById('gB'), hud = document.getElementById('gHud');
  ({match:match, memory:memory, sort:sort, order:order, tf:tf, race:race})[g.type](B, d, hud, function(score, total){ end(B, g, score, total); });
}

function end(B, g, score, total){
  var h = H(), stars = score>=total ? 3 : (score>=total*.7 ? 2 : 1), prev = h.S.games[g.id];
  if(!prev || stars > (prev.s||0)) h.S.games[g.id] = {s:stars, sc:score, t:total}; h.save();
  var idx = GAMES.indexOf(g), nx = GAMES[(idx+1)%GAMES.length];
  B.insertAdjacentHTML('beforeend', '<div class="gm-end"><div class="gm-end-in">'+K.stars(stars)+'<div class="gm-end-s">النتيجة: <b class="num">'+score+' / '+total+'</b></div><p>'+(stars===3?'ممتاز! إجابات كاملة.':(stars===2?'أحسنت! راجع الأخطاء وحاول الوصول إلى العلامة الكاملة.':'بداية جيدة؛ راجع الدرس ثم أعد المحاولة.'))+'</p>'+
    '<div class="gm-end-b"><button class="btn" onclick="location.hash=\'#game/'+g.id+'\';window.GEO_SHELL.games(document.getElementById(\'view\'),\''+g.id+'\')">↻ مرة أخرى</button><a class="btn teal" href="#game/'+nx.id+'">التالية: '+nx.title+' ←</a></div></div></div>');
}
function shake(el){ el.classList.remove('k-bad'); void el.offsetWidth; el.classList.add('k-bad'); }
function hudSet(hud, html){ hud.innerHTML = html; }

/* ---- مطابقة ---- */
function match(B, d, hud, done){
  var P = d.pairs, A = K.shuffle(P.map(function(p,i){return i;})), Bc = K.shuffle(P.map(function(p,i){return i;})), sel = null, ok = 0, mist = 0;
  B.innerHTML = '<div class="gm-match"><div class="gm-col"><h4>'+(d.ha||'')+'</h4>'+A.map(function(i){ var im=gimg(d,P[i][0]); return '<button class="gm-it a'+(im?' hi':'')+'" data-i="'+i+'">'+im+'<span>'+P[i][0]+'</span></button>'; }).join('')+'</div>'+
    '<div class="gm-col"><h4>'+(d.hb||'')+'</h4>'+Bc.map(function(i){ return '<button class="gm-it b" data-i="'+i+'">'+P[i][1]+'</button>'; }).join('')+'</div></div><p class="gm-hint">انقر عنصرًا من العمود الأول ثم ما يناسبه من العمود الثاني.</p>';
  function upd(){ hudSet(hud, '<span>صحيح <b class="num">'+ok+' / '+P.length+'</b></span><span>أخطاء <b class="num">'+mist+'</b></span>'); }
  upd();
  [].forEach.call(B.querySelectorAll('.gm-it'), function(b){ b.onclick = function(){
    if(b.classList.contains('ok')) return;
    if(!sel || sel.classList.contains(b.classList.contains('a')?'a':'b')){ if(sel) sel.classList.remove('sel'); sel=b; b.classList.add('sel'); return; }
    if(sel.getAttribute('data-i')===b.getAttribute('data-i')){ sel.classList.remove('sel'); sel.classList.add('ok'); b.classList.add('ok'); var c='hsl('+(ok*57%360)+',55%,88%)'; sel.style.background=c; b.style.background=c; ok++; sel=null; upd(); if(ok===P.length) done(Math.max(0,P.length-mist), P.length); }
    else { mist++; shake(b); shake(sel); sel.classList.remove('sel'); sel=null; upd(); }
  }; });
}

/* ---- ذاكرة ---- */
function memory(B, d, hud, done){
  var P = d.pairs.slice(0,6), cards = K.shuffle([].concat(P.map(function(p,i){return {i:i,t:p[0]};}), P.map(function(p,i){return {i:i,t:p[1]};}))), open = [], found = 0, moves = 0, lock = false;
  B.innerHTML = '<div class="gm-mem'+(d.im?' hi':'')+'">'+cards.map(function(c,k){ var im=gimg(d,c.t); return '<button class="gm-mc" data-k="'+k+'"><span class="f"></span><span class="b'+(im?' hi':'')+'">'+im+'<span class="t">'+c.t+'</span></span></button>'; }).join('')+'</div>';
  function upd(){ hudSet(hud, '<span>أزواج <b class="num">'+found+' / '+P.length+'</b></span><span>محاولات <b class="num">'+moves+'</b></span>'); }
  upd();
  [].forEach.call(B.querySelectorAll('.gm-mc'), function(b){ b.onclick = function(){
    if(lock || b.classList.contains('flip')) return;
    b.classList.add('flip'); open.push(b);
    if(open.length===2){ moves++; lock = true;
      var x = cards[+open[0].getAttribute('data-k')], y = cards[+open[1].getAttribute('data-k')];
      if(x.i===y.i){ open.forEach(function(o){ o.classList.add('ok'); }); open=[]; found++; lock=false; upd(); if(found===P.length) done(Math.max(0, P.length - Math.max(0, moves-P.length-2)), P.length); }
      else setTimeout(function(){ open.forEach(function(o){ o.classList.remove('flip'); }); open=[]; lock=false; upd(); }, 950);
    }
  }; });
}

/* ---- تصنيف ---- */
function sort(B, d, hud, done){
  var items = K.shuffle(d.items), left = items.length, mist = 0;
  B.innerHTML = '<div class="gm-sort"><div class="gm-pool">'+items.map(function(it,k){ var im=gimg(d,it[0]); return '<button class="gm-chip'+(im?' hi':'')+'" data-b="'+K.esc(it[1])+'">'+im+'<span>'+it[0]+'</span></button>'; }).join('')+'</div>'+
    '<div class="gm-bins" style="--n:'+d.bins.length+'">'+K.shuffle(d.bins).map(function(b){ return '<div class="gm-bin" data-b="'+K.esc(b)+'"><h4>'+b+'</h4><div class="gm-in"></div></div>'; }).join('')+'</div></div><p class="gm-hint">اسحب كل بطاقة إلى مجموعتها، أو انقر البطاقة ثم انقر المجموعة.</p>';
  function upd(){ hudSet(hud, '<span>متبقٍ <b class="num">'+left+'</b></span><span>أخطاء <b class="num">'+mist+'</b></span>'); }
  upd();
  K.dnd(B, {chip:'.gm-chip', target:'.gm-bin', drop:function(c, bin){
    if(c.getAttribute('data-b')===bin.getAttribute('data-b')){ c.classList.add('placed'); bin.querySelector('.gm-in').appendChild(c); c.classList.add('used'); left--; upd(); if(!left) done(Math.max(0, items.length-mist), items.length); }
    else { mist++; upd(); shake(bin); shake(c); K.say('ليست هذه مجموعتها الصحيحة'); }
  }});
}

/* ---- ترتيب ---- */
function order(B, d, hud, done){
  var items = d.items, mixed = K.mix(items, items[0]), pick = [];
  while(mixed.join('|')===items.join('|')) mixed = K.shuffle(items);
  function draw(){
    B.innerHTML = '<div class="gm-order"><h4>'+d.h+'</h4>'+mixed.map(function(t,i){ var k=pick.indexOf(t); return '<button class="gm-oi'+(k>-1?' set':'')+'" data-i="'+i+'"><b class="num">'+(k>-1?k+1:'')+'</b><span>'+t+'</span></button>'; }).join('')+'</div><p class="gm-hint">انقر العناصر بالترتيب الصحيح؛ الأول ثم الذي يليه…</p>';
    hudSet(hud, '<span>اخترت <b class="num">'+pick.length+' / '+items.length+'</b></span>');
    [].forEach.call(B.querySelectorAll('.gm-oi'), function(b){ b.onclick = function(){ var t = mixed[+b.getAttribute('data-i')]; if(pick.indexOf(t)>-1) return; pick.push(t); draw(); if(pick.length===items.length) check(); }; });
  }
  function check(){
    var good = 0;
    [].forEach.call(B.querySelectorAll('.gm-oi'), function(b){ var t = mixed[+b.getAttribute('data-i')], ok = pick.indexOf(t)===items.indexOf(t); if(ok) good++; b.classList.add(ok?'good':'bad'); if(!ok) b.insertAdjacentHTML('beforeend','<em>الصحيح: <b class="num">'+(items.indexOf(t)+1)+'</b></em>'); });
    done(good, items.length);
  }
  draw();
}

/* ---- صح أم خطأ ---- */
function tf(B, d, hud, done){
  var qs = K.shuffle(d.qs).slice(0, 8).map(function(q){ var t = Math.random()<.5, wrong = K.shuffle(q.o.slice(1))[0];
    return {s: q.q.replace(/[:：]\s*$/,'')+': <span class="hl">'+(t?q.o[0]:wrong)+'</span>', t:t, a:q.o[0]}; });
  var k = 0, sc = 0;
  function show(){
    if(k>=qs.length){ B.innerHTML=''; return done(sc, qs.length); }
    var q = qs[k];
    hudSet(hud, '<span>العبارة <b class="num">'+(k+1)+' / '+qs.length+'</b></span><span>صحيح <b class="num">'+sc+'</b></span>');
    B.innerHTML = '<div class="gm-tf"><div class="gm-tf-s">'+q.s+'</div><div class="gm-tf-b"><button class="gm-yes" data-v="1">✓ صح</button><button class="gm-no" data-v="0">✗ خطأ</button></div><div class="gm-tf-f" id="tfF"></div></div>';
    [].forEach.call(B.querySelectorAll('.gm-tf-b button'), function(b){ b.onclick = function(){
      var v = b.getAttribute('data-v')==='1', ok = v===q.t; if(ok) sc++;
      [].forEach.call(B.querySelectorAll('.gm-tf-b button'), function(x){ x.disabled = true; });
      b.classList.add(ok?'good':'bad');
      document.getElementById('tfF').innerHTML = (ok?'<b class="g">إجابة صحيحة</b>':'<b class="r">إجابة غير صحيحة</b>')+(q.t?'':' — الصحيح: <span class="hl">'+q.a+'</span>')+'<button class="btn" id="tfN">التالي ←</button>';
      document.getElementById('tfN').onclick = function(){ k++; show(); };
    }; });
  }
  show();
}

/* ---- سباق مع الزمن ---- */
function race(B, d, hud, done){
  var qs = K.shuffle(d.qs).slice(0, 8), k = 0, sc = 0, T = 90, t0 = Date.now(), timer, over = false;
  function tick(){ var left = Math.max(0, T - Math.floor((Date.now()-t0)/1000)), bar = document.getElementById('rcT'); if(bar) bar.style.width = (left/T*100)+'%';
    var n = document.getElementById('rcN'); if(n) n.textContent = left; if(!left){ finish(); } }
  function finish(){ if(over) return; over = true; clearInterval(timer); B.innerHTML = ''; done(sc, qs.length); }
  function show(){
    if(k>=qs.length) return finish();
    var q = qs[k], mixed = K.mix(q.o, q.o[0]);
    hudSet(hud, '<span>⏳ <b class="num" id="rcN">'+T+'</b> ث</span><span>صحيح <b class="num">'+sc+' / '+qs.length+'</b></span>');
    B.innerHTML = '<div class="gm-race"><div class="gm-timer"><i id="rcT"></i></div><div class="k-q">'+q.q+'</div><div class="k-opts">'+mixed.map(function(o,i){ return '<button class="k-opt" data-i="'+i+'">'+o+'</button>'; }).join('')+'</div></div>';
    tick();
    [].forEach.call(B.querySelectorAll('.k-opt'), function(b){ b.onclick = function(){
      var ok = mixed[+b.getAttribute('data-i')]===q.o[0]; if(ok) sc++;
      [].forEach.call(B.querySelectorAll('.k-opt'), function(x){ x.disabled=true; if(mixed[+x.getAttribute('data-i')]===q.o[0]) x.classList.add('good'); });
      if(!ok) b.classList.add('bad');
      setTimeout(function(){ k++; if(!over) show(); }, ok?500:1100);
    }; });
  }
  timer = setInterval(function(){ if(!document.getElementById('rcT')){ clearInterval(timer); return; } tick(); }, 500);
  show();
}
})();
