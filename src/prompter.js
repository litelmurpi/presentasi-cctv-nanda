(() => {
  'use strict';
  const $ = query=>document.querySelector(query);
  const $$ = query=>Array.from(document.querySelectorAll(query));
  const versions=JSON.parse($('#notes').textContent);
  const version=new URLSearchParams(location.search).get('versi')==='web'?'web':'pptx';
  const {slides,questions}=versions[version];
  const root=document.documentElement, reader=$('#reader'), lines=$('#lines'), seek=$('#seek');
  const play=$('#toggle'), picker=$('#picker'), settings=$('#settings');
  const pad=n=>String(n).padStart(2,'0');
  const clock=seconds=>pad(Math.floor(seconds/60))+':'+pad(Math.floor(seconds%60));
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const svg=name=>`<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  const key='nanda-cctv:teleprompter:'+version+':1';
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
  const defaults={size:25,speed:1,theme:'dark',directions:true};
  const prefs={...defaults,...saved.prefs};
  const hashIndex=()=>{const n=Number(location.hash.slice(1));return /^#[1-9][0-9]*$/.test(location.hash)&&n<=slides.length?n-1:null};
  let index=hashIndex()??clamp(Number(saved.index)||0,0,slides.length-1);
  let mode=saved.mode==='points'?'points':'script';
  let seconds=index===saved.index?clamp(Number(saved.seconds)||0,0,slides[index].seconds):0;
  let running=false,frame=0,previous=0,wakeLock=null,lastSaved=0;
  let sections=[],knots=[],active=-1,manual=false,scrollTimer,layoutFrame=0;
  function persist(){
    try{localStorage.setItem(key,JSON.stringify({index,seconds,mode,prefs}))}catch{}
  }
  function range(input,value){
    input.value=value;
    input.style.setProperty('--pct',(100*(input.value-input.min)/(input.max-input.min))+'%');
  }
  function setPrefs(){
    root.dataset.theme=prefs.theme;
    root.style.setProperty('--size',prefs.size+'px');
    const dark=prefs.theme==='dark';
    $('meta[name="theme-color"]').content=dark?'#111721':'#ffffff';
    $('#theme use').setAttribute('href',dark?'#sun':'#moon');
    $('#theme').setAttribute('aria-label',dark?'Gunakan tema terang':'Gunakan tema gelap');
    $('#directions').checked=prefs.directions;
    range($('#size'),prefs.size);range($('#speed'),prefs.speed);
    $('#size-out').textContent=prefs.size+' px';
    $('#tempo span').textContent=$('#speed-out').textContent=String(prefs.speed).replace('.',',')+'×';
    $('#speed').setAttribute('aria-valuetext',$('#speed-out').textContent);
    $('#size').setAttribute('aria-valuetext',$('#size-out').textContent);
    persist();
  }
  function updatePlay(){
    const end=seconds>=slides[index].seconds;
    const [icon,label]=mode!=='script'?['script','Baca naskah']:running?['pause','Jeda']:end?['again','Ulangi']:seconds>0?['play','Lanjutkan']:['play','Mulai'];
    play.querySelector('use').setAttribute('href','#'+icon);
    play.querySelector('span').textContent=label;
  }
  // Map reading time to paragraph offsets. A stage direction takes only a short pause.
  function layout(){
    if(mode!=='script')return;
    const h=reader.clientHeight;
    lines.style.paddingBottom=Math.round(h*.47)+'px';
    const max=Math.max(0,reader.scrollHeight-h);
    const weights=sections.map(el=>{
      const words=el.textContent.split(/\s+/).length;
      return el.classList.contains('cue')?clamp(words*.42,5,12):words;
    });
    const total=weights.reduce((a,b)=>a+b,0);
    let sum=0;
    knots=sections.map((el,n)=>{
      const t=sum/total;
      sum+=weights[n];
      return {t,y:clamp(el.offsetTop-h*.14,0,max)};
    });
    knots.push({t:1,y:max});
    paint();
  }
  function relayout(){
    cancelAnimationFrame(layoutFrame);
    layoutFrame=requestAnimationFrame(layout);
  }
  function paint(){
    const duration=slides[index].seconds,fraction=seconds/duration;
    const stamp=clock(seconds);
    if($('#elapsed').textContent!==stamp||!seek.hasAttribute('aria-valuetext')){
      $('#elapsed').textContent=stamp;
      seek.setAttribute('aria-valuetext',stamp+' dari '+clock(duration));
    }
    range(seek,seconds);
    if(mode!=='script'||!knots.length)return;
    let n=0;
    while(n+1<sections.length&&knots[n+1].t<=fraction)n++;
    const a=knots[n],b=knots[n+1];
    if(!manual)reader.scrollTop=a.y+(b.y-a.y)*clamp((fraction-a.t)/(b.t-a.t),0,1);
    if(active!==n){
      sections[active]?.classList.remove('now');sections[n].classList.add('now');active=n;
    }
  }
  function controls(){
    $('#number').textContent=pad(index+1);
    $('#open-list').setAttribute('aria-label','Pilih slide, sekarang '+(index+1)+' dari '+slides.length);
    $('#title').textContent=slides[index].title;
    $('#back').disabled=index===0;$('#forward').disabled=index===slides.length-1;
    $('#duration').textContent=clock(slides[index].seconds);
    seek.max=slides[index].seconds;
    seek.removeAttribute('aria-valuetext');
    $$('.choices button').forEach(b=>b.setAttribute('aria-current',Number(b.dataset.index)===index?'step':'false'));
    $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
    $('#questions').hidden=mode!=='qa';reader.hidden=mode==='qa';
    $('#transport').hidden=mode!=='script';
    updatePlay();
  }
  function render(){
    const slide=slides[index];
    manual=false;clearTimeout(scrollTimer);
    controls();
    lines.replaceChildren();knots=[];sections=[];active=-1;
    lines.style.paddingBottom='';lines.className=mode;
    if(mode==='script'){
      for(const item of slide.lines){
        if(item.cue&&!prefs.directions)continue;
        const el=document.createElement('p');
        el.className=item.cue?'line cue':'line';
        if(item.cue){
          el.innerHTML=svg('eye');el.setAttribute('aria-label','Arahan. '+item.text);
        }
        el.append(document.createTextNode(item.text));lines.append(el);sections.push(el);
      }
      layout();
    }else if(mode==='points'){
      slide.points.forEach((text,n)=>{
        const el=document.createElement('p');el.className='point';
        const count=document.createElement('b');count.textContent=pad(n+1);
        const copy=document.createElement('span');copy.textContent=text;
        el.append(count,copy);lines.append(el);
      });
      reader.scrollTop=0;
    }
    persist();
  }
  function stop(){
    running=false;cancelAnimationFrame(frame);
    if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null}
    updatePlay();persist();
  }
  async function keepAwake(){
    if(!navigator.wakeLock||!running||document.hidden)return;
    try{
      const session=await navigator.wakeLock.request('screen');
      if(!running)await session.release();else wakeLock=session;
    }catch{} // Reading also works on devices that decline a screen wake lock.
  }
  function tick(now){
    if(!running)return;
    const duration=slides[index].seconds;
    seconds=clamp(seconds+Math.max(0,now-previous)/1000*prefs.speed,0,duration);
    previous=now;paint();
    if(seconds>=duration){stop();return}
    if(now-lastSaved>1000){lastSaved=now;persist()}
    frame=requestAnimationFrame(tick);
  }
  function toggle(){
    if(mode!=='script'){changeMode('script');return}
    if(running){stop();return}
    manual=false;
    if(seconds>=slides[index].seconds)seconds=0;
    running=true;previous=performance.now();paint();updatePlay();keepAwake();
    frame=requestAnimationFrame(tick);
  }
  function go(n){
    if(n<0||n>=slides.length)return;
    stop();
    if(picker.open)picker.close();
    if(n!==index){index=n;seconds=0}
    if(mode==='qa')mode='script';
    if(location.hash!=='#'+(n+1))history.replaceState(null,'','#'+(n+1));
    render();
    if(window.innerWidth>=1030)$('aside [aria-current="step"]').scrollIntoView({block:'nearest'});
  }
  function changeMode(next){
    if(next===mode)return;
    stop();mode=next;render();
  }
  $$('.choices').forEach(nav=>{
    slides.forEach((slide,n)=>{
      const b=document.createElement('button');b.dataset.index=n;
      b.innerHTML=`<span>${pad(n+1)}</span><bdi></bdi><time>${clock(slide.seconds)}</time>`;
      b.querySelector('bdi').textContent=slide.title;
      b.onclick=()=>go(n);nav.append(b);
    });
  });
  questions.forEach(({question,answer})=>{
    const el=document.createElement('details');
    el.innerHTML='<summary><span></span>'+svg('down')+'</summary><p></p>';
    el.querySelector('span').textContent=question;el.querySelector('p').textContent=answer;
    $('#answers').append(el);
  });
  $('#filter').oninput=e=>{
    const query=e.target.value.trim().toLocaleLowerCase('id');
    const results=$$('#answers details');
    results.forEach(el=>el.hidden=!el.textContent.toLocaleLowerCase('id').includes(query));
    $('#empty').hidden=results.some(el=>!el.hidden);
    $('#questions').scrollTop=0;
  };
  $('#open-list').onclick=()=>{
    stop();picker.showModal();
    $('#picker [aria-current=step]').focus({preventScroll:true});
    $('#picker [aria-current=step]').scrollIntoView({block:'nearest'});
  };
  $$('#picker .close,#settings .close,#done').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  $$('dialog').forEach(d=>d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  }));
  $('#tempo').onclick=$('#type').onclick=e=>{
    const fromSpeed=e.currentTarget.id==='tempo';
    stop();settings.showModal();
    $(fromSpeed?'#speed':'#size').focus({preventScroll:true});
  };
  $('#size').oninput=e=>{prefs.size=Number(e.target.value);setPrefs();relayout()};
  $('#speed').oninput=e=>{prefs.speed=Number(e.target.value);setPrefs()};
  $('#theme').onclick=()=>{prefs.theme=prefs.theme==='dark'?'light':'dark';setPrefs()};
  $('#directions').onchange=e=>{prefs.directions=e.target.checked;setPrefs();render()};
  $('#defaults').onclick=()=>{Object.assign(prefs,defaults);setPrefs();render()};
  $$('.modes button').forEach(b=>b.onclick=()=>changeMode(b.dataset.mode));
  $('#back').onclick=()=>go(index-1);$('#forward').onclick=()=>go(index+1);
  play.onclick=toggle;
  seek.oninput=()=>{
    stop();manual=false;seconds=Number(seek.value);paint();updatePlay();persist();
  };
  function manualRead(){
    if(mode!=='script')return;
    stop();manual=true;
    clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>manual=false,320);
  }
  reader.addEventListener('pointerdown',manualRead);
  reader.addEventListener('touchmove',manualRead,{passive:true});
  reader.addEventListener('wheel',manualRead,{passive:true});
  reader.addEventListener('scroll',()=>{
    if(!manual||!knots.length||running)return;
    const y=reader.scrollTop;
    let n=0;while(n<sections.length-1&&knots[n+1].y<y)n++;
    const a=knots[n],b=knots[n+1];
    const f=y<=0?0:y>=reader.scrollHeight-reader.clientHeight-1?1:a.t+(b.t-a.t)*(y-a.y)/Math.max(1,b.y-a.y);
    seconds=clamp(f,0,1)*slides[index].seconds;
    paint();updatePlay();persist();
    clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>manual=false,220);
  },{passive:true});
  document.addEventListener('keydown',e=>{
    if($('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,summary'))return;
    if(e.key===' '&&!e.target.closest('button')){e.preventDefault();toggle()}
    if(e.key==='ArrowLeft')go(index-1);
    if(e.key==='ArrowRight')go(index+1);
    if(['ArrowDown','ArrowUp','PageDown','PageUp','End','Home'].includes(e.key)&&e.target===reader)manualRead();
  });
  addEventListener('hashchange',()=>go(hashIndex()??0));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  addEventListener('pagehide',stop);
  $('#version').value=version;
  $('#version').onchange=e=>{const target=new URL(location.href);target.searchParams.set('versi',e.target.value);target.hash='';location.href=target.href};
  $('.muted').textContent='/ '+slides.length;
  setPrefs();render();
  document.fonts.ready.then(relayout);
  new ResizeObserver(relayout).observe(reader);
})();
