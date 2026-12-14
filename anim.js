(function(){
  var root=document.documentElement,body=document.body,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function en(){return root.lang==='en'}
  function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
  function off(){return root.classList.contains('fx-off')}

  /* 1) دخول العناصر عند السكرول بحركات مختلفة */
  var MAP=[['.page-hero .eyebrow','blur'],['.page-hero h1','blur'],['.content-panel','zoom'],['.panel-icon','rot'],['.placeholder-box','up'],['.tips-grid div','stag',1],['.file-card','stag',1],
    ['.section-heading h2','blur'],['.section-heading>p','left'],['.principles div','left',1],['.about-visual','zoom'],['.team-members div','up',1],['.team-lead','right'],['.group-name','zoom'],
    ['.about-tag','pop',1],['.closing-cta h2','zoom'],['.num-card','flip',1],['.hero-char','pop',1],['.gal-item','pop',1],['.quiz-card','zoom'],['.video-frame','zoom'],['.bubble','up'],['footer>*','up',1],['.marquee','blur']];
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);t.classList.add('in');
      setTimeout(function(){t.classList.remove('ax','in',t.dataset.ax);t.style.removeProperty('--d')},2200);
    })},{threshold:.1});
    MAP.forEach(function(m){document.querySelectorAll(m[0]).forEach(function(t,i){
      if(t.classList.contains('reveal')||t.closest('[hidden]'))return;
      var c='ax-'+m[1];t.dataset.ax=c;t.classList.add('ax',c);if(m[2])t.style.setProperty('--d',((i%6)*.09)+'s');io.observe(t);
    })});
  }

  /* 2) ريبل على الأزرار + حلقة عند الكليك */
  addEventListener('click',function(e){
    var b=e.target.closest('.file-btn,.lang-btn,.q-opt,.q-next,.menu-btn,.vplay');
    if(b){var r=b.getBoundingClientRect(),s=el('span','rip');s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';b.appendChild(s);setTimeout(function(){s.remove()},650)}
    if(!off()&&!reduce){var g=el('div','fx-ring');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';body.appendChild(g);setTimeout(function(){g.remove()},750)}
  });

  /* 3) أيقونات طايرة في الخلفية */
  if(!reduce){
    var E=['🚑','🚒','🛡️','🧯','🩹','📞','🔦','🧰','⛑️','🚨'];
    for(var i=0;i<(innerWidth<650?5:10);i++){
      var s=el('span','fx-emo');s.textContent=E[i%E.length];
      s.style.cssText='left:'+(5+Math.random()*90)+'vw;font-size:'+(20+Math.random()*22)+'px;--dur:'+(22+Math.random()*18)+'s;--dl:-'+(Math.random()*30)+'s';
      body.appendChild(s);
    }
  }

  /* 4) المسكوت درع */
  var SV=window.E360_SVG,TIPS=[
    {ar:'اعرف مخارج الطوارئ في أي مكان تدخله.',en:'Find the emergency exits wherever you go.'},
    {ar:'احفظ أرقام الطوارئ: 122 و123 و180.',en:'Memorize the emergency numbers: 122, 123, 180.'},
    {ar:'جهّز حقيبة طوارئ لأسرتك.',en:'Prepare an emergency kit for your family.'},
    {ar:'اشحن هاتفك دائمًا.',en:'Keep your phone charged.'},
    {ar:'لا تستخدم المصعد وقت الحريق.',en:'Never use the elevator during a fire.'},
    {ar:'اهدأ، فالهدوء أول خطوة للأمان.',en:'Stay calm. Calm is the first step to safety.'}],ti=0;
  if(SV){
    var m=el('div','mascot');m.tabIndex=0;m.setAttribute('role','button');m.innerHTML='<div class="mascot-b"></div>'+SV.guard;body.appendChild(m);
    var mb=m.querySelector('.mascot-b'),tm;
    function say(t,ms){mb.textContent=t;mb.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){mb.classList.remove('on')},ms||4500)}
    function next(){var t=TIPS[ti++%TIPS.length];say(en()?t.en:t.ar)}
    m.addEventListener('click',next);m.addEventListener('keydown',function(e){if(e.key==='Enter')next()});
    setTimeout(function(){say(en()?'Hi! I am Shield. Tap me for a tip.':'مرحبًا! أنا درع. اضغط عليّ لنصيحة.',4200)},2500);
    setInterval(function(){if(!document.hidden&&!mb.classList.contains('on'))next()},22000);
  }
  addEventListener('mousemove',function(e){
    var x=(e.clientX/innerWidth-.5)*7,y=(e.clientY/innerHeight-.5)*5;
    document.querySelectorAll('.pchar .pupil,.mascot .pupil').forEach(function(p){p.style.transform='translate('+x+'px,'+y+'px)'});
    var h=document.querySelector('.hero-visual');
    if(h&&!off()&&scrollY<innerHeight){
      var px=e.clientX/innerWidth-.5,py=e.clientY/innerHeight-.5;
      [['.card-risk',34],['.card-response',-30],['.card-status',20],['.main-shield',-14],['.crosshair',46]].forEach(function(a){
        var n=h.querySelector(a[0]);if(n)n.style.transform='translate3d('+(px*a[1])+'px,'+(py*a[1])+'px,0)';
      });
    }
  });

  /* 5) شخصية لكل صفحة داخلية */
  var PG={survey:'med',pdf:'fire',presentation:'police',project:'drone',rights:'dog'};
  var key=body.dataset.page||(location.pathname.split('/').pop()||'').replace('.html','');
  var pm=document.querySelector('.page-main');
  if(SV&&pm&&PG[key]){var c=el('div','pchar');c.innerHTML=SV[PG[key]];pm.appendChild(c)}

  /* 6) زرار الصعود لفوق */
  var up=el('button','fx-top');up.type='button';up.textContent='🚑';up.title='Top';up.setAttribute('aria-label','Back to top');body.appendChild(up);
  up.addEventListener('click',function(){up.classList.add('go');scrollTo({top:0,behavior:'smooth'});setTimeout(function(){up.classList.remove('go')},950)});
  addEventListener('scroll',function(){up.classList.toggle('show',scrollY>500)},{passive:true});
})();
