/* مجسّم الخريطة ثلاثي الأبعاد (CSS 3D فقط): قطعة أرض عائمة تدور ببطء، طبقات بيانات شفافة ترتفع عن الخريطة،
   نقاط رادار نابضة تفتح بطاقات معلومات بيضاء بخطوط دليلية رفيعة، وبطاقات رسوم بيانية تقفز بنابض.
   الخريطة الأساسية من الكتاب (خريطة مظاهر السطح الصمّاء)، والإحداثيات نسب مئوية منها. */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};

var LAYERS = {
 gov:{name:'المحافظات', color:'#7b3fa0', icon:'🏛', note:'المحافظات الست (معلومة عامة، ليست من خرائط الكتاب).', pts:[
   {x:61.5,y:46.5,t:'محافظة العاصمة',d:'فيها مدينة الكويت على الساحل الجنوبي لجون الكويت، ويتركز فيها أغلب السكان والخدمات.'},
   {x:65.5,y:50.5,t:'محافظة حولي',d:'منطقة سكنية وتجارية ساحلية مرتفعة الكثافة السكانية.'},
   {x:58.5,y:54,t:'محافظة الفروانية',d:'من أكثر المحافظات سكانًا، وفيها مطار الكويت الدولي.'},
   {x:65.5,y:56.5,t:'محافظة مبارك الكبير',d:'أحدث المحافظات الست إنشاءً، وتقع على الساحل جنوب حولي.'},
   {x:66,y:66,t:'محافظة الأحمدي',d:'فيها هضبة الأحمدي وتل برقان، وتمتد على الساحل الجنوبي.'},
   {x:44,y:40,t:'محافظة الجهراء',d:'أكبر المحافظات مساحة، تمتد غربًا وشمالًا، وفيها القصر الأحمر (معركة الجهراء 1920م).'}]},
 surface:{name:'السطح', color:'#2f5fb3', icon:'⛰', note:'من خريطة مظاهر السطح في الكتاب ص 97.', pts:[
   {x:62.2,y:61.6,t:'هضبة الأحمدي',d:'أرض مرتفعة منبسطة، ارتفاعها 125 - 137 مترًا تقريبًا.'},
   {x:57.8,y:37.9,t:'تلال جال الزور',d:'من التلال الشمالية، تمتد بمحاذاة الساحل الشمالي لجون الكويت.'},
   {x:36.7,y:55.7,t:'سهل الدبدبة',d:'سهل واسع في الجزء الغربي والجنوبي من دولة الكويت.'},
   {x:23.9,y:35.7,t:'وادي الباطن',d:'مجرى مائي قديم جاف يمتد بمحاذاة الحدود الغربية.'},
   {x:57.8,y:26,t:'خبرة أم العيش',d:'منخفض صحراوي تتجمع فيه مياه الأمطار مؤقتًا.'},
   {x:71,y:27.1,t:'جزيرة بوبيان',d:'أكبر الجزر الكويتية التسع (نحو 5% من المساحة).'}]},
 climate:{name:'المناخ', color:'#e0702b', icon:'☀', note:'من درس مناخ دولة الكويت ص 100 - 102.', arrows:true, pts:[
   {x:40,y:50,t:'درجة الحرارة',d:'صيف طويل حار جاف وشتاء قصير معتدل إلى بارد نسبيًا.',chart:{u:'°م',bars:[['يوليو - أغسطس',50,'45 - 50'],['يناير (الصغرى)',8,'أقل من 8']]}},
   {x:22,y:24,t:'الرياح الشمالية الغربية',d:'الرياح السائدة: جافة، شديدة الحرارة صيفًا وباردة شتاءً، وتثير الأتربة والرمال.'},
   {x:78,y:80,t:'رياح الكوس',d:'جنوبية شرقية رطبة ودافئة؛ ترتفع معها الرطوبة وتتكاثر السحب.'},
   {x:70,y:56,t:'الأمطار',d:'قليلة وغير منتظمة: إعصارية في ديسمبر ويناير وفبراير، ورعدية (السرايات) في مارس وأبريل ومايو.'}]},
 pop:{name:'السكان', color:'#d7263d', icon:'👥', note:'من درس سكان دولة الكويت ص 107 - 110.', blobs:true, pts:[
   {x:61,y:50,t:'نمو السكان',d:'أعداد السكان كما وردت في الكتاب (ص 108–109):',chart:{u:'نسمة',bars:[['1990م',2141465,'2,141,465'],['1995م',1577598,'1,577,598'],['2025م',5237375,'5,237,375']]}},
   {x:66,y:62,t:'التركيبة السكانية 2025م',d:'غير الكويتيين نحو 2.35 ضعف الكويتيين، مما يدل على اختلال في التركيبة السكانية.',chart:{u:'نسمة',bars:[['الكويتيون',1562943,'1,562,943'],['غير الكويتيين',3674432,'3,674,432']]}},
   {x:35,y:45,t:'كثافة منخفضة',d:'تقل الكثافة في المناطق الصحراوية البعيدة عن الخدمات وفرص العمل.'}]}
};
K.DIO_LAYERS = LAYERS;

/* opts: {img, ratio, layers:[keys], on:[keys], hero:bool, spots:[{x,y,t,d}] (نقاط للطبقة الأساسية)} */
K.diorama = function(host, o){
  var ratio = o.ratio || 1400/1042, keys = o.layers || [], on = {};
  (o.on||[]).forEach(function(k){ on[k]=1; });
  var h = '<div class="dio'+(o.hero?' dio-hero':'')+'" style="--r:'+ratio+'"><div class="dio-scene"><div class="dio-rig">'+
    '<div class="dio-slab"><img alt="خريطة دولة الكويت من الكتاب" src="'+K.a(o.img)+'"><i class="dio-e dio-e1"></i><i class="dio-e dio-e2"></i></div>';
  if(o.spots) h += '<div class="dio-layer base on" style="--z:2px">'+spots(o.spots,'#f2811d','base')+'</div>';
  keys.forEach(function(k, i){ var L = LAYERS[k];
    h += '<div class="dio-layer'+(on[k]?' on':'')+'" data-k="'+k+'" style="--z:'+(46+i*34)+'px;--lc:'+L.color+'"><div class="dio-glass"></div>'+
      (L.arrows?arrows():'')+(L.blobs?blobs():'')+spots(L.pts, L.color, k)+'</div>'; });
  h += '</div></div><svg class="dio-lead" aria-hidden="true"></svg><div class="dio-card" hidden></div>';
  if(keys.length) h += '<div class="dio-ctl">'+keys.map(function(k){ var L=LAYERS[k]; return '<button class="dio-tg'+(on[k]?' on':'')+'" data-k="'+k+'" style="--lc:'+L.color+'"><span>'+L.icon+'</span>'+L.name+'</button>'; }).join('')+'<button class="dio-tg dio-spin on" data-spin="1">⟳ دوران</button></div>';
  host.innerHTML = h + '</div>';
  var D = host.querySelector('.dio'), card = D.querySelector('.dio-card'), lead = D.querySelector('.dio-lead'), cur = null;
  function close(){ card.hidden = true; lead.innerHTML = ''; D.classList.remove('hold'); if(cur) cur.classList.remove('act'); cur = null; }
  function open(b){
    var k = b.getAttribute('data-l'), i = +b.getAttribute('data-i'), P = (k==='base'?o.spots:LAYERS[k].pts)[i], L = LAYERS[k];
    if(cur) cur.classList.remove('act'); cur = b; b.classList.add('act');
    D.classList.add('hold');
    var c = '<button class="dio-x" aria-label="إغلاق">×</button><div class="dio-ct" style="--lc:'+(L?L.color:'#f2811d')+'">'+(L?L.icon+' '+L.name:'')+'</div><h4>'+P.t+'</h4><p>'+P.d+'</p>';
    if(P.chart){ var mx = Math.max.apply(null, P.chart.bars.map(function(x){return x[1];}));
      c += '<div class="dio-chart">'+P.chart.bars.map(function(x,j){ return '<div class="dio-bar"><span>'+x[0]+'</span><div><i style="--w:'+Math.max(6,x[1]/mx*100)+'%;--d:'+(j*.12)+'s;background:'+(L?L.color:'#f2811d')+'"></i></div><b class="num">'+x[2]+'</b></div>'; }).join('')+'<small>'+P.chart.u+'</small></div>'; }
    if(L) c += '<div class="dio-src">'+L.note+'</div>';
    card.innerHTML = c; card.hidden = false; card.classList.remove('spring'); void card.offsetWidth; card.classList.add('spring');
    card.querySelector('.dio-x').onclick = close;
    requestAnimationFrame(function(){ requestAnimationFrame(line); });
  }
  function line(){
    if(!cur || card.hidden) return;
    var r = D.getBoundingClientRect(), a = cur.getBoundingClientRect(), c = card.getBoundingClientRect();
    var ax = a.left + a.width/2 - r.left, ay = a.top + a.height/2 - r.top;
    var cx = (c.left + c.width/2 < ax + r.left ? c.right : c.left) - r.left, cy = Math.min(Math.max(ay, c.top - r.top + 20), c.bottom - r.top - 20);
    lead.setAttribute('viewBox', '0 0 '+r.width+' '+r.height);
    lead.innerHTML = '<line x1="'+ax+'" y1="'+ay+'" x2="'+cx+'" y2="'+cy+'"/><circle cx="'+ax+'" cy="'+ay+'" r="4"/><circle cx="'+cx+'" cy="'+cy+'" r="3"/>';
  }
  D.addEventListener('click', function(e){
    var s = e.target.closest('.dio-spot'); if(s){ open(s); return; }
    var t = e.target.closest('.dio-tg');
    if(t){ if(t.getAttribute('data-spin')){ t.classList.toggle('on'); D.classList.toggle('still', !t.classList.contains('on')); return; }
      var k = t.getAttribute('data-k'), ly = D.querySelector('.dio-layer[data-k="'+k+'"]'); t.classList.toggle('on'); ly.classList.toggle('on');
      if(cur && cur.getAttribute('data-l')===k) close(); return; }
    if(!e.target.closest('.dio-card')) close();
  });
  var onRz=function(){ if(document.body.contains(D)) line(); else window.removeEventListener('resize', onRz); }; window.addEventListener('resize', onRz); setTimeout(function chk(){ if(document.body.contains(D)) setTimeout(chk,3000); else window.removeEventListener('resize', onRz); },3000);
  return D;
};
function spots(pts, color, k){
  return pts.map(function(p,i){ return '<button class="dio-spot" data-l="'+k+'" data-i="'+i+'" style="left:'+p.x+'%;top:'+p.y+'%;--sc:'+color+'" aria-label="'+p.t+'"><i></i><i></i><b></b></button>'; }).join('');
}
function arrows(){
  /* أسهم الرياح السائدة فوق طبقة المناخ: شمالية غربية، وجنوبية شرقية (الكوس) */
  return '<svg class="dio-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><marker id="dioAh" markerWidth="3" markerHeight="3" refX="1.5" refY="1.5" orient="auto" viewBox="0 0 6 6"><path d="M0,0 L6,3 L0,6 z" fill="#e0702b"/></marker><marker id="dioAh2" markerWidth="3" markerHeight="3" refX="1.5" refY="1.5" orient="auto" viewBox="0 0 6 6"><path d="M0,0 L6,3 L0,6 z" fill="#1f8fb3"/></marker></defs>'+
    '<g class="dio-wind"><path d="M8,12 L30,30"/><path d="M14,8 L36,26"/><path d="M4,20 L24,36"/></g>'+
    '<g class="dio-wind kus"><path d="M96,90 L78,78"/><path d="M98,82 L80,70"/></g></svg>';
}
function blobs(){
  return '<div class="dio-blob" style="left:61%;top:50%;--s:22%"></div><div class="dio-blob" style="left:66%;top:60%;--s:14%"></div><div class="dio-blob" style="left:48%;top:45%;--s:9%"></div><div class="dio-blob" style="left:68%;top:68%;--s:8%"></div>';
}
})();
