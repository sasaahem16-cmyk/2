(function(){
  var SK='#f2c29b';
  function en(){return document.documentElement.lang==='en'}
  function T(o){return en()?o.en:o.ar}
  var SVG=window.E360_SVG;
  var CH={
    fire:{n:{ar:'الكابتن لهب',en:'Captain Blaze'},r:{ar:'رجل الإطفاء',en:'Firefighter'},tips:[
      {ar:'عند اندلاع حريق: ابتعد فورًا واتصل بالمطافئ على 180.',en:'In a fire: get out immediately and call 180.'},
      {ar:'إذا كثر الدخان فازحف قرب الأرض، فالهواء هناك أنقى.',en:'If there is heavy smoke, crawl low where the air is cleaner.'},
      {ar:'لا تستخدم المصعد أثناء الحريق، استخدم السلم دائمًا.',en:'Never use the elevator in a fire. Take the stairs.'},
      {ar:'لا تطفئ حريق الكهرباء أو الزيت بالماء أبدًا.',en:'Never put out an electrical or oil fire with water.'}]},
    med:{n:{ar:'سلمى المسعفة',en:'Medic Salma'},r:{ar:'المسعفة',en:'Paramedic'},tips:[
      {ar:'اتصل بالإسعاف على 123 وحدد مكانك بوضوح.',en:'Call 123 and state your location clearly.'},
      {ar:'لا تحرّك مصابًا يشتبه في إصابة رقبته أو ظهره.',en:'Do not move someone with a suspected neck or back injury.'},
      {ar:'اضغط على الجرح النازف بقطعة قماش نظيفة.',en:'Press a clean cloth firmly on a bleeding wound.'},
      {ar:'ابقَ هادئًا؛ تنفّس بعمق وطمئن المصاب.',en:'Stay calm, breathe deeply and reassure the injured person.'}]},
    police:{n:{ar:'الملازم نور',en:'Officer Nour'},r:{ar:'الشرطة',en:'Police'},tips:[
      {ar:'في الخطر الفوري اتصل بالنجدة على 122.',en:'In immediate danger, call 122.'},
      {ar:'أفسح الطريق لسيارات الإسعاف والمطافئ ولا تتجمهر.',en:'Make way for ambulances and fire trucks and do not crowd.'},
      {ar:'احتفظ ببياناتك الأساسية وأرقام ذويك في هاتفك.',en:'Keep your basic details and family numbers on your phone.'},
      {ar:'أبلغ عن أي شيء مريب بدلًا من تجاهله.',en:'Report anything suspicious instead of ignoring it.'}]},
    dog:{n:{ar:'ركس',en:'Rex'},r:{ar:'كلب الإنقاذ',en:'Rescue dog'},tips:[
      {ar:'لا تنسَ حيوانك الأليف في خطة الإخلاء.',en:'Do not forget your pet in your evacuation plan.'},
      {ar:'جهّز طعامًا وماءً لحيوانك ضمن حقيبة الطوارئ.',en:'Pack food and water for your pet in the emergency kit.'},
      {ar:'ضع رقم هاتفك على طوق حيوانك.',en:'Put your phone number on your pet collar.'},
      {ar:'فرق الإنقاذ تستعين بكلاب مدربة للبحث عن المفقودين.',en:'Rescue teams use trained dogs to find missing people.'}]},
    drone:{n:{ar:'سكاوت',en:'Scout'},r:{ar:'درون الاستطلاع',en:'Scout drone'},tips:[
      {ar:'الطائرات المسيّرة تساعد فرق الإنقاذ في مسح المناطق الخطرة.',en:'Drones help rescue teams scan dangerous areas.'},
      {ar:'تابع الأخبار الرسمية وقت الطوارئ ولا تنشر الشائعات.',en:'Follow official news in emergencies and do not spread rumors.'},
      {ar:'اشحن هاتفك دائمًا وجهّز شاحنًا متنقلًا.',en:'Keep your phone charged and carry a power bank.'},
      {ar:'حدّد موقعك بدقة عند الاتصال بالطوارئ.',en:'Give your exact location when calling emergency services.'}]},
    guard:{n:{ar:'درع',en:'Shield'},r:{ar:'حارس الاستعداد',en:'Preparedness guard'},tips:[
      {ar:'حدد مخرجين للطوارئ في كل مكان تتواجد فيه.',en:'Find two emergency exits wherever you are.'},
      {ar:'جهّز حقيبة طوارئ: ماء، كشاف، إسعافات أولية، وأرقام مهمة.',en:'Pack an emergency kit: water, flashlight, first aid and key numbers.'},
      {ar:'اتفق مع أسرتك على مكان تجمع آمن.',en:'Agree on a safe meeting point with your family.'},
      {ar:'احفظ أرقام الطوارئ: 122 و123 و180.',en:'Memorize the emergency numbers: 122, 123, 180.'}]}
  };
  var stage=document.getElementById('heroesStage'),bubble=document.getElementById('tipBubble'),cur='fire',idx={fire:0,med:0,guard:0};
  function renderStage(){
    if(!stage)return;
    stage.innerHTML=Object.keys(CH).map(function(k){var c=CH[k];
      return '<button class="hero-char'+(k===cur?' on':'')+'" data-k="'+k+'">'+SVG[k]+'<strong>'+T(c.n)+'</strong><small>'+T(c.r)+'</small></button>'}).join('');
    stage.querySelectorAll('.hero-char').forEach(function(b){b.addEventListener('click',function(){
      var k=b.dataset.k;if(k===cur)idx[k]=(idx[k]+1)%CH[k].tips.length;cur=k;
      b.classList.remove('jump');void b.offsetWidth;b.classList.add('jump');renderStage2();showTip(true)})});
  }
  function renderStage2(){stage.querySelectorAll('.hero-char').forEach(function(b){b.classList.toggle('on',b.dataset.k===cur)})}
  function showTip(pop){
    if(!bubble)return;var c=CH[cur];
    bubble.innerHTML=T(c.tips[idx[cur]])+'<small>'+T(c.n)+' · '+(idx[cur]+1)+'/'+c.tips.length+'</small>';
    if(pop){bubble.classList.remove('pop');void bubble.offsetWidth;bubble.classList.add('pop')}
  }
  setInterval(function(){idx[cur]=(idx[cur]+1)%CH[cur].tips.length;showTip(true)},9000);

  /* العيون بتتبع الماوس */
  addEventListener('mousemove',function(e){
    var x=(e.clientX/innerWidth-.5)*7,y=(e.clientY/innerHeight-.5)*5;
    document.querySelectorAll('.pupil').forEach(function(p){p.style.transform='translate('+x+'px,'+y+'px)'});
  });

  /* عدّاد الأرقام */
  var counted=false;
  function count(){
    if(counted)return;counted=true;
    document.querySelectorAll('.count').forEach(function(el){
      var to=+el.dataset.to,t0=performance.now();
      (function step(t){var p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(t0);
    });
  }
  var ng=document.querySelector('.num-grid');
  if(ng)new IntersectionObserver(function(en,o){if(en[0].isIntersecting){count();o.disconnect()}},{threshold:.3}).observe(ng);

  /* مطر مكعبات للاحتفال */
  function rain(){
    var cols=['255,107,87','139,123,255','255,200,87'];
    for(var i=0;i<46;i++){var c=document.createElement('i'),s=10+Math.random()*18;
      c.className='fcube burst';
      c.style.cssText='width:'+s+'px;height:'+s+'px;left:'+Math.random()*100+'vw;top:-30px;--c:'+cols[i%3]+';--dx:'+(Math.random()*200-100)+'px;--r:'+(Math.random()*600-300)+'deg;animation-duration:'+(2+Math.random()*2.5)+'s;animation-delay:'+(Math.random()*.8)+'s';
      c.addEventListener('animationend',function(){this.remove()});document.body.appendChild(c)}
  }

  /* الاختبار */
  var Q=[
    {q:{ar:'ما رقم الإسعاف في مصر؟',en:'What is the ambulance number in Egypt?'},o:[{ar:'122',en:'122'},{ar:'123',en:'123'},{ar:'180',en:'180'}],a:1},
    {q:{ar:'أي شيء لا يجب استخدامه لإطفاء حريق الزيت في المطبخ؟',en:'What should you never use on a kitchen oil fire?'},o:[{ar:'الماء',en:'Water'},{ar:'غطاء القدر',en:'A pot lid'},{ar:'بطانية الإطفاء',en:'A fire blanket'}],a:0},
    {q:{ar:'عند سماع إنذار الحريق، ماذا تفعل؟',en:'When the fire alarm sounds, what do you do?'},o:[{ar:'أجمع أغراضي أولًا',en:'Collect my belongings first'},{ar:'أخرج بهدوء عبر السلم',en:'Leave calmly by the stairs'},{ar:'أستخدم المصعد',en:'Take the elevator'}],a:1},
    {q:{ar:'ماذا يجب أن تحتوي حقيبة الطوارئ؟',en:'What belongs in an emergency kit?'},o:[{ar:'ماء وكشاف وإسعافات أولية',en:'Water, flashlight and first aid'},{ar:'ألعاب وحلويات فقط',en:'Only toys and sweets'},{ar:'شاحن فقط',en:'Just a charger'}],a:0}
  ];
  var box=document.getElementById('quizBox'),qi=0,score=0,done=false;
  function renderQuiz(){
    if(!box)return;
    if(qi>=Q.length){
      box.innerHTML='<div class="q-score"><b>'+score+'/'+Q.length+'</b><p>'+(score===Q.length?(en()?'Perfect! You are a safety hero.':'ممتاز! أنت بطل السلامة.'):(en()?'Good try. Review the tips and try again.':'محاولة جيدة. راجع النصائح وحاول مرة أخرى.'))+'</p><button class="q-next" id="qAgain">'+(en()?'Try again':'أعد الاختبار')+'</button></div>';
      document.getElementById('qAgain').onclick=function(){qi=0;score=0;renderQuiz()};
      if(score===Q.length)rain();return;
    }
    var q=Q[qi];done=false;
    box.innerHTML='<div class="q-meta"><span>'+(en()?'QUESTION ':'السؤال ')+(qi+1)+' / '+Q.length+'</span><span>★ '+score+'</span></div><div class="q-bar"><i style="width:'+(qi/Q.length*100)+'%"></i></div><h3 class="q-title">'+T(q.q)+'</h3>'+
      q.o.map(function(o,i){return '<button class="q-opt" data-i="'+i+'">'+T(o)+'</button>'}).join('')+'<div id="qNext"></div>';
    box.querySelectorAll('.q-opt').forEach(function(b){b.onclick=function(){
      if(done)return;done=true;var i=+b.dataset.i;
      box.querySelectorAll('.q-opt').forEach(function(x){x.disabled=true});
      box.querySelectorAll('.q-opt')[q.a].classList.add('ok');
      if(i===q.a)score++;else b.classList.add('bad');
      document.getElementById('qNext').innerHTML='<button class="q-next">'+(qi===Q.length-1?(en()?'See result':'عرض النتيجة'):(en()?'Next':'التالي'))+'</button>';
      document.querySelector('#qNext .q-next').onclick=function(){qi++;renderQuiz()};
    }});
  }
  var sv=document.getElementById('showVid'),sb=document.getElementById('showPlay');
  if(sv){
    sv.addEventListener('error',function(){var s=document.getElementById('video');if(s)s.remove()});
    var tg=function(){if(sv.paused){sv.play();sb.classList.add('hide')}else{sv.pause();sb.classList.remove('hide')}};
    sv.addEventListener('click',tg);sb.addEventListener('click',tg);
  }
  /* معرض الصور + لايت بوكس */
  var lb=document.createElement('div');lb.className='lightbox';lb.innerHTML='<img alt=""><p></p>';document.body.appendChild(lb);
  document.querySelectorAll('.gal-item').forEach(function(f){f.addEventListener('click',function(){
    lb.querySelector('img').src=f.querySelector('img').src;lb.querySelector('p').innerHTML=f.querySelector('figcaption').innerHTML;lb.classList.add('on')})});
  lb.addEventListener('click',function(){lb.classList.remove('on')});
  addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
  /* كتابة متحركة في الهيرو */
  var ty=document.getElementById('typed'),W2=[{ar:'الإسعافات الأولية',en:'first aid'},{ar:'السلامة من الحريق',en:'fire safety'},{ar:'خطة الإخلاء',en:'evacuation plans'},{ar:'حقيبة الطوارئ',en:'emergency kits'},{ar:'الاستجابة السريعة',en:'quick response'}],wi=0,ci=0,del=false;
  (function tick(){
    if(!ty)return;var w=T(W2[wi]);
    ci+=del?-1:1;ty.textContent=w.slice(0,ci);var d=del?45:90;
    if(!del&&ci>=w.length){del=true;d=1400}else if(del&&ci<=0){del=false;wi=(wi+1)%W2.length;d=350}
    setTimeout(tick,d);
  })();
  /* شريط متحرك */
  var mq=document.querySelector('.mq-track');if(mq)mq.innerHTML+=mq.innerHTML;
  renderStage();showTip();renderQuiz();
  new MutationObserver(function(){renderStage();showTip();if(!done||qi>=Q.length)renderQuiz()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
