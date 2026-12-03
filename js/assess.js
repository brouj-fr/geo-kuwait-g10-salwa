/* تقويم الوحدات التفاعلي: بعناوين أسئلة الكتاب نفسها (ص 32، 60، 87، 111) مع خلط الإجابات في كل مرة.
   الأسئلة الموضوعية تُصحَّح على الشاشة، والمقالية لها إجابة نموذجية أو إحالة إلى صفحة الكتاب. */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};
function H(){ return window.GEO_H; }
function T(id, name){ var r=null; H().L.forEach(function(l){ (l.terms||[]).forEach(function(t){ if(t.t===name) r=t.d; }); }); return r; }

var AS = {
 1:{pages:[32,33], obj:[
   {t:'fill', h:'أولًا: أكمل العبارات التالية بما يناسبها:', items:[
     {s:'مؤرخ كويتي من مؤلفاته كتاب «تاريخ الكويت» اسمه ____', a:'عبدالعزيز الرشيد'},
     {s:'حاكم دولة الكويت الذي وقّع اتفاقية الحماية مع المملكة المتحدة عام 1899م الشيخ ____', a:'مبارك الصباح'},
     {s:'العام الذي هدّد فيه عبدالكريم قاسم دولة الكويت ____ م', a:'1961'},
     {s:'العام الذي وقعت فيه معركة الجهراء ____ م', a:'1920'}], extra:['1899','عبدالله السالم']},
   {t:'term', h:'ثانيًا: اكتب المصطلح التاريخي الدال على كل عبارة مما يأتي:', items:[
     {s:'علم يهتم بدراسة أحداث الماضي وتحليلها وتفسيرها.', a:'علم التاريخ'},
     {s:'الأدلة والوثائق والشواهد التي يعتمد عليها المؤرخ في دراسة الماضي.', a:'مصادر دراسة التاريخ'}], extra:['الهوية الوطنية','التحليل التاريخي']},
   {t:'arrow', h:'ثالثًا: أكمل المخططات السهمية التالية بما يناسبها:', title:'عناصر الحدث التاريخي الرئيسية', given:'الزمان', blanks:['المكان','الشخصيات والأطراف'], extra:['النتائج','المصادر']}],
  essay:[
   {h:'أولًا: علّل لكل مما يلي:', items:[{q:'للتاريخ دور مهم في بناء الهوية الوطنية.', p:25},{q:'حذّر الدين الإسلامي الحنيف من تداول الأخبار دون التثبت من صحتها.', p:29}]},
   {h:'ثانيًا: عدّد اثنين لكل مما يأتي:', items:[{q:'وسائل المحافظة على الحقيقة التاريخية وحمايتها من التزييف.', p:30},{q:'القيم والمبادئ التي تشكّل شخصية المجتمع عبر الزمن.', p:25}]},
   {h:'ثالثًا: عرّف المفاهيم والمصطلحات الآتية:', items:[{q:'التحليل التاريخي', d:'التحليل التاريخي'},{q:'الهوية الوطنية', d:'الهوية الوطنية'},{q:'الوعي المجتمعي', d:'الوعي المجتمعي'},{q:'تزييف التاريخ', d:'تزييف التاريخ'}]},
   {h:'رابعًا: قارن بين المصادر الأولية والمصادر الثانوية من حيث المفهوم والأمثلة.', items:[{q:'المصادر الأولية / المصادر الثانوية', p:19}]}]},
 2:{pages:[60,62], obj:[
   {t:'fill', h:'أولًا: أكمل العبارات التالية بما يناسبها:', items:[
     {s:'يبلغ عدد مواد الدستور الكويتي ____ مادة.', a:'183'},
     {s:'حاكم كويتي صاحب فكرة إنشاء مجلس التعاون الخليجي اسمه الشيخ ____', a:'جابر الأحمد'},
     {s:'يُطلق على جزيرة فيلكا في العصر الهلنستي اسم ____', a:'إيكاروس'}], extra:['150','دلمون']},
   {t:'mcq', h:'ثانيًا: ظلّل الخيار الصحيح من بين الخيارات التي تلي كل عبارة:', items:[
     {q:'العام الذي تم فيه إعلان استقلال دولة الكويت:', o:['1961م','1960م','1962م','1963م']},
     {q:'معركة وقعت عام 12هـ بقيادة الصحابي خالد بن الوليد ضد جيش الدولة الساسانية:', o:['ذات السلاسل','الصريف','جو لبن','وارة']},
     {q:'أول بئر نفطي تم حفره في دولة الكويت عام 1936م:', o:['بحرة','برقان','بوبيان','الأحمدي']}]},
   {t:'term', h:'ثالثًا: اكتب المصطلح الدال على كل عبارة مما يلي:', items:[
     {s:'حلف أسري ضم عددًا من الأسر العربية من أبرزها آل صباح وآل خليفة وآل الجلاهمة.', a:'العتوب'},
     {s:'السلطة التشريعية في دولة الكويت، تتكون من 50 عضوًا ينتخبهم الشعب.', a:'مجلس الأمة'}], extra:['الكوت','مجلس الوزراء']},
   {t:'order', h:'رابعًا: رتّب الأحداث التالية من الأقدم إلى الأحدث:', items:['إقامة العتوب في قرية الفريحة','انتقال العتوب إلى الكويت','اختيار الشيخ صباح الأول حاكمًا للكويت','بناء السور الأول']}],
  essay:[
   {h:'أولًا: علّل لكل مما يأتي:', items:[{q:'الحاجة إلى اختيار حاكم لإمارة الكويت عام 1718م.', p:44},{q:'هجرة العتوب من الهدار نحو سواحل الخليج العربي.', p:42, a:'بسبب الجفاف والقحط وما صاحبهما من نزاعات داخلية، بحثًا عن الأمن والاستقرار ومصادر الرزق.'}]},
   {h:'ثانيًا: عدّد اثنين لكل مما يلي:', items:[{q:'أهم إنجازات الشيخ صباح الأحمد الصباح.', p:54},{q:'أهم عوامل استقرار سكان دولة الكويت.', p:43, a:'الموقع البحري المميز ووجود جون الكويت - توفر مياه الآبار العذبة - توفر الأمن.'}]},
   {h:'ثالثًا: عرّف المفاهيم التالية:', items:[{q:'القرين', a:'تصغير «قرن» التي تعني التل أو الأرض المرتفعة، وهو الاسم الذي عُرفت به المنطقة التي استقر بها العتوب.'},{q:'الكوت', d:'الكوت'}]},
   {h:'رابعًا: فرّق بين الأدلة الأثرية في جزيرة فيلكا والأدلة الأثرية في منطقة الصبية.', items:[{q:'فيلكا / الصبية', p:39, a:'فيلكا: معابد ذات طابع معماري يوناني ونقوش وكتابات أثرية وتماثيل. — الصبية: منازل مستطيلة وأفران وأوانٍ فخارية.'}]}]},
 3:{pages:[87,88], obj:[
   {t:'fill', h:'أولًا: أكمل العبارات التالية بما يناسبها:', items:[
     {s:'علم يدرس سطح الأرض وما يوجد عليها من مظاهر طبيعية وبشرية يسمى ____', a:'علم الجغرافيا'},
     {s:'المنطقة التي استقر بها العتوب في الكويت أوائل القرن الثامن عشر اسمها ____', a:'القرين'},
     {s:'المنفذ الحدودي بين دولة الكويت وجمهورية العراق اسمه ____', a:'منفذ العبدلي'}], extra:['منفذ السالمي','الفريحة']},
   {t:'classify', h:'ثالثًا: صنّف عوامل اختلاف توزيع الكثافة السكانية في الجدول التالي:', bins:['العوامل الطبيعية','العوامل البشرية'], items:[['التضاريس','العوامل الطبيعية'],['الأرض الخصبة','العوامل الطبيعية'],['المواصلات','العوامل البشرية'],['فرص العمل','العوامل البشرية'],['النشاط الاقتصادي','العوامل البشرية']]}],
  essay:[
   {h:'أولًا: علّل لكل مما يلي:', items:[{q:'أهمية علم الجغرافيا.', p:69},{q:'للموقع الجغرافي أهمية استراتيجية.', p:73},{q:'تُعد السهول من أكثر البيئات ملاءمة للاستقرار البشري.', p:76}]},
   {h:'ثانيًا: عدّد اثنين لكل مما يلي:', items:[{q:'خطوات الجغرافي لدراسة الظواهر الطبيعية والبشرية.', p:70},{q:'العوامل الجغرافية والتاريخية لنشأة الحدود السياسية.', p:80}]},
   {h:'ثالثًا: عرّف المفاهيم والمصطلحات التالية:', items:[{q:'الموقع النسبي', d:'الموقع النسبي'},{q:'المُناخ', d:'المناخ'},{q:'السكان', d:'السكان'}]}]},
 4:{pages:[111,113], obj:[
   {t:'fill', h:'أولًا: أكمل العبارات التالية بما يناسبها:', items:[
     {s:'يبلغ طول حدود دولة الكويت البرية والبحرية نحو ____ كم.', a:'685'},
     {s:'حرب تحرير دولة الكويت من غزو النظام العراقي الغاشم عام 1991م اسمها ____', a:'عاصفة الصحراء'},
     {s:'الجزيرة الأصغر مساحة في دولة الكويت اسمها ____', a:'قاروه'},
     {s:'العام الذي أُجري فيه أول تعداد رسمي للسكان في دولة الكويت ____ م', a:'1957'}], extra:['490','بوبيان','1961']},
   {t:'pair', h:'ثانيًا: اختر من المجموعة (أ) ما يناسبها من المجموعة (ب):', items:[['الخلجان','الصليبخات'],['الأخوار','العمي'],['الرؤوس','عشيرج']]}],
  essay:[
   {h:'أولًا: علّل لكل مما يلي:', items:[{q:'أهمية الموقع الجغرافي لدولة الكويت.', p:93},{q:'هبوب الرياح الشمالية الغربية المثيرة للأتربة والرمال في دولة الكويت.', p:100, a:'بسبب ازدياد فرق الضغط بين منخفض الهند الموسمي صيفًا والمرتفعات الجوية الواقعة غرب الكويت وحوض البحر المتوسط.'}]},
   {h:'ثانيًا: ما النتائج المترتبة على:', items:[{q:'زيادة معدلات التبخر في دولة الكويت صيفًا.', p:100, a:'جفاف التربة وتفككها، فتصبح أكثر قابلية للتطاير بفعل الرياح وتزداد فرص حدوث العواصف الترابية.'},{q:'هبوب الرياح الجنوبية الشرقية (رياح الكوس).', p:101, a:'ترتفع نسبة الرطوبة ودرجات الحرارة صيفًا، وتتكاثر السحب وتتساقط الأمطار شتاءً.'}]},
   {h:'ثالثًا: عرّف المصطلحات والمفاهيم التالية:', items:[{q:'التلال', d:'التلال'},{q:'التركيبة السكانية', d:'التركيبة السكانية'},{q:'الكثبان الرملية', d:'الكثبان الرملية'},{q:'الخباري', d:'الخباري'}]},
   {h:'رابعًا: فرّق بين الزيادة الطبيعية للسكان والزيادة غير الطبيعية للسكان.', items:[{q:'الزيادة الطبيعية / الزيادة غير الطبيعية', a:'الزيادة الطبيعية: الفرق بين عدد المواليد وعدد الوفيات. — الزيادة غير الطبيعية: الزيادة الناتجة عن الهجرة الوافدة إلى الدولة.'}]}]}
};
K.ASSESS = AS;

K.assess = function(view, u){
  var h = H();
  u = parseInt(u,10);
  if(!AS[u]) return list(view);
  var A = AS[u], U = h.unit(u), qn = 0, sel = function(opts, a, cls){ qn++; return '<select class="as-sel '+(cls||'')+'" data-a="'+K.esc(a)+'"><option value="">اختر…</option>'+K.shuffle(opts).map(function(o){ return '<option>'+o+'</option>'; }).join('')+'</select>'; };
  var html = '<div class="as" style="--uc:'+U.color+'"><div class="as-head"><div><span class="as-tag">'+U.name+' • '+U.title+'</span><h1>تقويم <span class="acc">'+U.name+'</span></h1><p>بأسئلة الكتاب وعناوينه (من ص <span class="num">'+A.pages[0]+'</span> إلى <span class="num">'+A.pages[1]+'</span>). الخيارات تتبدّل في كل مرة.</p></div>'+
    '<div class="as-head-b"><button class="btn" id="asBk">📖 صفحات التقويم في الكتاب</button><button class="btn ghost" id="asNew">↻ ترتيب جديد</button></div></div>';
  html += '<section class="as-part"><h2>الأسئلة الموضوعية:</h2>';
  A.obj.forEach(function(s){
    html += '<div class="as-q"><h3>'+s.h+'</h3>';
    if(s.t==='fill'){ var bank = s.items.map(function(i){return i.a;}).concat(s.extra||[]);
      html += '<div class="as-bank">'+K.shuffle(bank).map(function(b){return '<span>'+b+'</span>';}).join('')+'</div><ol>'+s.items.map(function(i){ return '<li>'+i.s.replace('____', sel(bank, i.a))+'</li>'; }).join('')+'</ol>'; }
    else if(s.t==='term'){ var tb = s.items.map(function(i){return i.a;}).concat(s.extra||[]);
      html += '<table class="as-tbl"><tr><th>م</th><th>العبارة</th><th>المصطلح / المفهوم</th></tr>'+s.items.map(function(i,k){ return '<tr><td class="num">'+(k+1)+'</td><td>'+i.s+'</td><td>'+sel(tb, i.a)+'</td></tr>'; }).join('')+'</table>'; }
    else if(s.t==='mcq'){ html += '<ol>'+s.items.map(function(i){ qn++; var m = K.mix(i.o, i.o[0]); return '<li>'+i.q+'<div class="as-opts" data-a="'+K.esc(i.o[0])+'">'+m.map(function(o){ return '<button class="as-o">'+o+'</button>'; }).join('')+'</div></li>'; }).join('')+'</ol>'; }
    else if(s.t==='order'){ var n = s.items.map(function(x,k){return String(k+1);}); var mixed = K.mix(s.items, s.items[0]);
      html += '<ul class="as-order">'+mixed.map(function(it){ return '<li>( '+sel(n, String(s.items.indexOf(it)+1), 'sm')+' ) '+it+'</li>'; }).join('')+'</ul>'; }
    else if(s.t==='arrow'){ var ab = s.blanks.concat(s.extra||[]);
      html += '<div class="as-arrow"><div class="as-ar-t">'+s.title+'</div><div class="as-ar-row"><span class="as-ar-b given">'+s.given+'</span>'+s.blanks.map(function(b){ return '<span class="as-ar-b">'+sel(ab, b)+'</span>'; }).join('')+'</div></div>'; }
    else if(s.t==='classify'){ html += '<div class="as-bank">'+K.shuffle(s.items).map(function(i){return '<span>'+i[0]+'</span>';}).join('')+'</div><table class="as-tbl"><tr><th>العنصر</th><th>التصنيف</th></tr>'+K.shuffle(s.items).map(function(i){ return '<tr><td>'+i[0]+'</td><td>'+sel(s.bins, i[1])+'</td></tr>'; }).join('')+'</table>'; }
    else if(s.t==='pair'){ var bs = s.items.map(function(i){return i[1];});
      html += '<table class="as-tbl"><tr><th>الرقم</th><th>المجموعة (أ)</th><th>المجموعة (ب)</th></tr>'+s.items.map(function(i,k){ return '<tr><td class="num">'+(k+1)+'</td><td>'+i[0]+'</td><td>'+sel(bs, i[1])+'</td></tr>'; }).join('')+'</table>'; }
    html += '</div>';
  });
  html += '<div class="as-check"><button class="btn teal" id="asChk">✓ صحّح الأسئلة الموضوعية</button><span id="asRes"></span></div></section>';
  html += '<section class="as-part"><h2>الأسئلة المقالية:</h2><p class="as-note">اكتب إجابتك، ثم اضغط «الإجابة النموذجية» أو افتح صفحة الكتاب للتحقق.</p>';
  A.essay.forEach(function(s){
    html += '<div class="as-q"><h3>'+s.h+'</h3><ol>'+s.items.map(function(i){
      var ans = i.a || (i.d ? T(null, i.d) : null);
      return '<li><b>'+i.q+'</b><textarea class="as-ta" rows="2" placeholder="اكتب إجابتك هنا…"></textarea><div class="as-eb">'+(ans?'<button class="chip as-rev">الإجابة النموذجية</button>':'')+(i.p?'<button class="chip as-pg" data-p="'+i.p+'">📖 الكتاب ص <span class="num">'+i.p+'</span></button>':'')+'</div>'+(ans?'<div class="as-model" hidden>'+ans+'</div>':'')+'</li>';
    }).join('')+'</ol></div>';
  });
  html += '</section><div class="as-foot"><a class="btn ghost" href="#lessons">الدروس</a>'+(AS[u+1]?'<a class="btn" href="#assess/'+(u+1)+'">تقويم '+h.unit(u+1).name+' ←</a>':'')+'</div></div>';
  view.innerHTML = html;
  var $ = function(id){ return document.getElementById(id); };
  $('asBk').onclick = function(){ window.openBookPage(A.pages[0]); };
  $('asNew').onclick = function(){ K.assess(view, u); };
  [].forEach.call(view.querySelectorAll('.as-opts'), function(g){ g.onclick = function(e){ var b = e.target.closest('.as-o'); if(!b) return; [].forEach.call(g.children, function(x){ x.classList.remove('on','good','bad'); }); b.classList.add('on'); }; });
  [].forEach.call(view.querySelectorAll('.as-rev'), function(b){ b.onclick = function(){ var m = b.closest('li').querySelector('.as-model'); m.hidden = !m.hidden; }; });
  [].forEach.call(view.querySelectorAll('.as-pg'), function(b){ b.onclick = function(){ window.openBookPage(+b.getAttribute('data-p')); }; });
  [].forEach.call(view.querySelectorAll('.as-sel'), function(s){ s.onchange = function(){ s.classList.remove('good','bad'); }; });
  $('asChk').onclick = function(){
    var ok = 0, tot = 0;
    [].forEach.call(view.querySelectorAll('.as-sel'), function(s){ tot++; var g = s.value===s.getAttribute('data-a'); if(g) ok++; s.classList.remove('good','bad'); s.classList.add(g?'good':'bad'); });
    [].forEach.call(view.querySelectorAll('.as-opts'), function(g){ tot++; var on = g.querySelector('.on'), a = g.getAttribute('data-a');
      [].forEach.call(g.children, function(x){ x.classList.remove('good','bad'); if(x.textContent===a) x.classList.add('good'); });
      if(on && on.textContent===a) ok++; else if(on) on.classList.add('bad'); });
    $('asRes').innerHTML = 'النتيجة: <b class="num">'+ok+' / '+tot+'</b> '+K.stars(ok===tot?3:(ok>=tot*.7?2:1));
    h.S.quiz['A'+u] = {s:ok, t:tot}; h.save();
  };
};

function list(view){
  var h = H();
  var html = K.banner({img:'assets/img/home_hero.jpg', kicker:'بعناوين أسئلة الكتاب • تصحيح فوري', t1:'تقويم', acc:'الوحدات', sub:'لكل وحدة تقويم تفاعلي: أسئلة موضوعية تُصحَّح على الشاشة، وأسئلة مقالية مع إجابات نموذجية وإحالات إلى صفحات الكتاب.', stats:[[4,'وحدات'],[h.L.length,'درسًا']]});
  html += '<div class="as-list">'+h.U.map(function(u){ var r = h.S.quiz['A'+u.id];
    return '<a class="as-card rv" href="#assess/'+u.id+'" style="--uc:'+u.color+'"><span class="as-num num">'+u.id+'</span><div><span class="as-tag">'+u.name+'</span><h3>'+u.title+'</h3><p>تقويم الكتاب ص <span class="num">'+u.evalPages[0]+'</span>'+(r?' • آخر نتيجة: <b class="num">'+r.s+' / '+r.t+'</b>':'')+'</p></div><span class="as-go">ابدأ ←</span></a>'; }).join('')+'</div>';
  view.innerHTML = html; K.countUp(view); K.reveal(view);
}
})();
