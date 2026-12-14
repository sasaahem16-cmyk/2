(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch=matchMedia('(hover: none)').matches;
  var COLORS=['255,107,87','139,123,255','255,200,87','167,139,250'];
  var body=document.body, root=document.documentElement;
  function r(a,b){return a+Math.random()*(b-a)}
  function pick(){return COLORS[Math.floor(Math.random()*COLORS.length)]}
  function el(tag,cls){var e=document.createElement(tag);if(cls)e.className=cls;return e}

  /* 1) فيديو الخلفية: ضع ملف files/background.mp4 وهيشتغل تلقائي */
  var vid=el('video');vid.id='bgVideo';vid.muted=true;vid.loop=true;vid.autoplay=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.preload='auto';
  vid.addEventListener('canplay',function(){vid.classList.add('ready');root.classList.add('has-video');var p=vid.play();if(p&&p.catch)p.catch(function(){})});
  vid.addEventListener('error',function(){vid.remove()});
  vid.src='files/background.mp4';
  body.prepend(el('div','fx-shade'));body.prepend(vid);
  body.insertBefore(vid,body.firstChild);

  /* 2) شبكة نقاط متحركة بتتفاعل مع الماوس */
  var cv=el('canvas');cv.id='fxCanvas';body.prepend(cv);
  var ctx=cv.getContext('2d'),W=0,H=0,pts=[],m={x:-999,y:-999};
  function size(){
    W=cv.width=innerWidth;H=cv.height=innerHeight;
    var n=Math.min(70,Math.floor(W*H/24000));pts=[];
    for(var i=0;i<n;i++)pts.push({x:r(0,W),y:r(0,H),vx:r(-.35,.35),vy:r(-.35,.35),c:COLORS[i%4]});
  }
  function frame(){
    if(root.classList.contains('fx-off')){requestAnimationFrame(frame);return}
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<pts.length;i++){
      var p=pts[i];p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      var dx=p.x-m.x,dy=p.y-m.y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<140&&d>0){p.x+=dx/d*1.6;p.y+=dy/d*1.6}
      ctx.beginPath();ctx.arc(p.x,p.y,2,0,6.283);ctx.fillStyle='rgba('+p.c+',.8)';ctx.fill();
      for(var j=i+1;j<pts.length;j++){
        var q=pts[j],ex=p.x-q.x,ey=p.y-q.y,e=ex*ex+ey*ey;
        if(e<15000){ctx.strokeStyle='rgba('+p.c+','+(.22*(1-e/15000))+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}
      }
    }
    requestAnimationFrame(frame);
  }
  size();addEventListener('resize',size);
  if(!reduce)requestAnimationFrame(frame);

  /* 3) مكعبات بتنزل من فوق */
  var layer=el('div','fx-cubes');body.prepend(layer);
  var N=innerWidth<650?9:20;
  for(var i=0;i<N;i++){
    var c=el('i','fcube'),s=r(14,46);
    c.style.cssText='width:'+s+'px;height:'+s+'px;left:'+r(0,100)+'vw;--c:'+pick()+';--dx:'+r(-90,90)+'px;animation-duration:'+r(9,20)+'s;animation-delay:-'+r(0,20)+'s';
    layer.appendChild(c);
  }

  /* 4) كليك في أي مكان = دفعة مكعبات بتنزل */
  addEventListener('click',function(e){
    if(reduce||root.classList.contains('fx-off'))return;
    if(e.target.closest('a,button,input,textarea,select'))return;
    for(var i=0;i<7;i++){
      var c=el('i','fcube burst'),s=r(10,24);
      c.style.cssText='width:'+s+'px;height:'+s+'px;left:'+e.clientX+'px;top:'+e.clientY+'px;--c:'+pick()+';--dx:'+r(-160,160)+'px;--r:'+r(-300,300)+'deg;animation-duration:'+r(1.6,2.8)+'s';
      c.addEventListener('animationend',function(){this.remove()});
      body.appendChild(c);
    }
  });

  /* 5) توهج المؤشر + ميلان الكروت */
  var glow=el('div','fx-glow');body.appendChild(glow);
  addEventListener('mousemove',function(e){
    m.x=e.clientX;m.y=e.clientY;
    glow.style.opacity=1;glow.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
  });
  document.addEventListener('mouseleave',function(){m.x=m.y=-999;glow.style.opacity=0});
  function bindCards(){
    document.querySelectorAll('.feature-card,.file-card').forEach(function(card){
      if(card._fx)return;card._fx=1;
      var art=card.querySelector('.feature-art');
      card.addEventListener('mousemove',function(e){
        var b=card.getBoundingClientRect(),px=(e.clientX-b.left)/b.width,py=(e.clientY-b.top)/b.height;
        card.style.setProperty('--mx',px*100+'%');card.style.setProperty('--my',py*100+'%');
        if(art&&!touch){art.style.setProperty('--ry',(px-.5)*18+'deg');art.style.setProperty('--rx',(.5-py)*18+'deg')}
      });
      card.addEventListener('mouseleave',function(){if(art){art.style.setProperty('--ry','0deg');art.style.setProperty('--rx','0deg')}});
    });
  }
  bindCards();
  new MutationObserver(bindCards).observe(body,{childList:true,subtree:true});

  /* 6) شريط تقدم السكرول */
  var bar=el('div','fx-progress');body.appendChild(bar);
  function prog(){var h=root.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')'}
  addEventListener('scroll',prog,{passive:true});prog();

  /* 7) زرار إيقاف/تشغيل التأثيرات */
  var t=el('button','fx-toggle');t.type='button';t.textContent='✨';t.title='تشغيل / إيقاف التأثيرات';t.setAttribute('aria-label','Toggle effects');
  t.addEventListener('click',function(){root.classList.toggle('fx-off')});
  body.appendChild(t);
})();

/* ===== مشهد المدينة والعربيات ===== */
(function(){
  var sc=document.createElement('div');sc.className='fx-scene';
  var h='<svg class="sky" viewBox="0 0 1200 160" preserveAspectRatio="none">',x=0;
  while(x<1200){
    var w=34+Math.random()*50|0,ht=40+Math.random()*105|0;
    h+='<rect x="'+x+'" y="'+(160-ht)+'" width="'+w+'" height="'+ht+'" fill="#1b1136"/>';
    for(var wy=160-ht+8;wy<148;wy+=14)for(var wx=x+6;wx<x+w-8;wx+=12)
      if(Math.random()<.32)h+='<rect class="win" x="'+wx+'" y="'+wy+'" width="5" height="7" fill="#ffc857" style="animation-delay:-'+(Math.random()*4).toFixed(1)+'s"/>';
    x+=w+4;
  }
  h+='</svg><div class="road"></div>';
  var amb='<svg viewBox="0 0 120 56"><rect x="4" y="10" width="80" height="34" rx="6" fill="#fff"/><path d="M84 18h18l14 14v12H84z" fill="#eee"/><path d="M90 22h11l8 9H90z" fill="#8fd3ff"/><rect x="44" y="16" width="8" height="22" fill="#e8384f"/><rect x="37" y="23" width="22" height="8" fill="#e8384f"/><rect class="siren" x="38" y="3" width="22" height="7" rx="3"/><circle cx="26" cy="46" r="8" fill="#222"/><circle cx="96" cy="46" r="8" fill="#222"/><circle cx="26" cy="46" r="3" fill="#999"/><circle cx="96" cy="46" r="3" fill="#999"/></svg>';
  var fire='<svg viewBox="0 0 140 60"><rect x="4" y="14" width="96" height="30" rx="5" fill="#d6322a"/><rect x="100" y="10" width="30" height="34" rx="6" fill="#e8483c"/><path d="M106 16h16l6 12h-22z" fill="#8fd3ff"/><rect x="12" y="8" width="70" height="5" rx="2" fill="#ffd23f"/><rect x="12" y="24" width="80" height="4" fill="#ffd23f"/><rect class="siren" x="104" y="3" width="20" height="7" rx="3"/><circle cx="28" cy="48" r="9" fill="#222"/><circle cx="112" cy="48" r="9" fill="#222"/><circle cx="28" cy="48" r="3" fill="#999"/><circle cx="112" cy="48" r="3" fill="#999"/></svg>';
  sc.innerHTML=h+'<div class="veh amb">'+amb+'</div><div class="veh fire">'+fire+'</div>';
  document.body.prepend(sc);
})();

/* ===== شخصيات بتمشي على الطريق ===== */
(function(){
  var L=document.createElement('div');L.className='fx-walkers';
  function wk(body,hat,skin,cls){
    return '<div class="wk '+cls+'"><svg viewBox="0 0 40 70"><g class="arm a1"><rect x="6" y="26" width="6" height="18" rx="3" fill="'+body+'"/></g><rect class="leg l1" x="14" y="42" width="6" height="22" rx="3" fill="#2a1d44"/><rect class="leg l2" x="21" y="42" width="6" height="22" rx="3" fill="#2a1d44"/><rect x="10" y="24" width="20" height="24" rx="8" fill="'+body+'"/><rect x="10" y="38" width="20" height="3" fill="#ffd23f"/><g class="arm a2"><rect x="28" y="26" width="6" height="18" rx="3" fill="'+body+'"/></g><circle cx="20" cy="15" r="9" fill="'+skin+'"/><path d="M10 13Q20 0 30 13Z" fill="'+hat+'"/><rect x="8" y="12" width="24" height="4" rx="2" fill="'+hat+'"/></svg></div>';
  }
  L.innerHTML=wk('#e04a3a','#d6322a','#f2c29b','w1')+wk('#f4f6fb','#e8384f','#e8b88e','w2')+wk('#2f4fa3','#1c3374','#f2c29b','w3');
  document.body.prepend(L);
})();
