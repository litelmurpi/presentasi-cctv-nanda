const $=(s,root=document)=>root.querySelector(s), all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const slides=all('.slide'),next=$('#next'),prev=$('#prev'),toc=$('#toc'),full=$('#full');
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let index=0,animations=[],startTouch,lastScroll=-1000,loading=false;
const pageIndex=()=>Math.max(0,Math.min(slides.length-1,(Number(location.hash.slice(1))||1)-1)|0);
function loadModel(){
  if(loading)return;
  loading=true;
  const area=$('.models');area.setAttribute('aria-busy','true');
  const script=document.createElement('script');
  script.src='assets/3d/penampil.js';
  script.onerror=()=>area.removeAttribute('aria-busy');
  document.body.append(script);
}
function enter(i,init=false){
  if(!init&&(i===index||i<0||i>=slides.length))return;
  const from=slides[index], to=slides[i], dir=i-index>0?1:-1;
  const interrupted=animations.some(a=>a.playState==='running');
  animations.forEach(a=>a.cancel());animations=[];
  for(const page of slides){
    page.inert=page!==to;page.hidden=page!==to&&page!==from;
  }
  index=i;
  if(!init){
    const h='#'+(i+1);
    if(location.hash!==h)history.replaceState(null,'',h);
    $('#announce').textContent=to.getAttribute('aria-label');
    to.scrollTop=0;
  }
  if(i===5)loadModel();
  closeHotspot();
  next.setAttribute('aria-label',i===slides.length-1?'Kembali ke awal':'Slide berikutnya');
  next.classList.toggle('restart',i===slides.length-1);
  prev.disabled=i===0;
  document.body.classList.toggle('night',i===slides.length-1);
  $('.counter b').textContent=String(i+1).padStart(2,'0');
  $('.compact-progress').value=i+1;
  $('.compact-progress').style.setProperty('--pos',i/(slides.length-1)*100+'%');
  $('.compact-progress').setAttribute('aria-valuetext',to.getAttribute('aria-label'));
  all('[data-index]').forEach(el=>{
    el.setAttribute('aria-current',Number(el.dataset.index)===i?'step':'false');
    el.classList.toggle('seen',Number(el.dataset.index)<i);
  });
  document.dispatchEvent(new CustomEvent('slide-change',{detail:i}));
  if(init||reduce()){if(from!==to)from.hidden=true;return}
  const easing='cubic-bezier(.2,.76,.18,1)';
  if(interrupted)from.hidden=true;
  const out=from.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(-dir*3)+'%)'}],{duration:200,easing:'ease-out',fill:'both'});
  const inc=to.animate([{opacity:0,transform:'translateX('+(dir*4)+'%)'},{opacity:1,transform:'translateX(0)'}],{duration:interrupted?280:440,delay:interrupted?0:60,easing,fill:'both'});
  animations.push(out,inc);
  const layer=$('.product,.viewer,.map,.figure,.timeline,.pair,.models,.closing figure',to);
  if(layer)animations.push(layer.animate([{transform:'translateX('+(dir*3)+'%)'},{transform:'translateX(0)'}],{duration:520,easing}));
  out.onfinish=()=>{if(slides[index]!==from)from.hidden=true};
  inc.onfinish=()=>{if(slides[index]===to)inc.cancel()};
}
function selectTab(parent,i){
  all('[data-tab]',parent).forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.tab)===i));
}
function pulse(el){
  if(!reduce())el.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:270,easing:'ease-out'});
}
function stepForward(){enter(index+1)}
function stepBack(){enter(index-1)}
next.onclick=()=>index===slides.length-1?enter(0):stepForward();
prev.onclick=stepBack;
addEventListener('hashchange',()=>enter(pageIndex()));
$('.compact-progress').oninput=e=>enter(Number(e.target.value)-1);
$('#menu').onclick=()=>{toc.showModal();$('#toc [aria-current=step]').scrollIntoView({block:'nearest'})};
all('dialog').forEach(modal=>{
  $('.close',modal).onclick=()=>modal.close();
  modal.onclick=e=>{
    if(e.target!==modal)return;
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
  }
});
all('[data-index]').forEach(btn=>btn.onclick=()=>{
  if(toc.open)toc.close();
  enter(Number(btn.dataset.index))
});
function syncFull(){
  const on=!!document.fullscreenElement||document.body.classList.contains('focused');
  full.classList.toggle('active',on);
  full.setAttribute('aria-label',on?'Keluar layar penuh':'Layar penuh');
  full.title=full.getAttribute('aria-label')+' (F)';
}
full.onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(document.body.classList.contains('focused'))document.body.classList.remove('focused');
    else await document.documentElement.requestFullscreen();
  }catch{document.body.classList.toggle('focused')}
  syncFull();
};
document.addEventListener('fullscreenchange',syncFull);
const tip=$('.tip'),spots=all('.hotspot');
function closeHotspot(){
  spots.forEach(b=>b.setAttribute('aria-expanded',false));tip.hidden=true;
}
spots.forEach((btn,i)=>btn.onclick=()=>{
  const active=btn.getAttribute('aria-expanded')==='true';
  closeHotspot();if(active)return;
  btn.setAttribute('aria-expanded',true);
  tip.hidden=false;tip.dataset.which=i;
  $('strong',tip).textContent=btn.dataset.title;
  $('span',tip).textContent=btn.dataset.tip;
  pulse(tip);
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.tip,.hotspot'))closeHotspot()});
const feed=$('.what figure');
const chronology=[
  ['Internet sekolah terputus, listrik tetap menyala.', 'Apakah kamera masih bisa merekam?'],
  ['Petugas ingin memeriksa laporan di parkiran.', 'Apakah kejadian ini masih bisa dilihat?'],
  ['Laporan datang 25 menit setelah kejadian.', 'Pilih tayangan langsung atau putar ulang?']
];
const instants=all('.timeline button');
instants.forEach((b,i)=>b.onclick=()=>{
  instants.forEach(item=>{
    item.classList.toggle('moment',b===item);
    item.setAttribute('aria-pressed',b===item);
  });
  const note=$('.case-intro p'),question=document.createElement('strong');
  question.textContent=chronology[i][1];note.replaceChildren(chronology[i][0]+' ',question);pulse(note);
});
const cut=$('.cut-link'),consequence=$('.tradeoffs .row-note');
const originalTrade=consequence?consequence.cloneNode(true):null;
cut.onclick=()=>{
  const off=$('.tradeoffs').classList.toggle('disrupted');
  cut.setAttribute('aria-pressed',off);
  $('span',cut).textContent=off?'Sambungkan kembali':'Putuskan satu jalur';
  if(!consequence)return;
  consequence.setAttribute('aria-live','polite');
  if(off)consequence.textContent='Satu kabel analog putus, satu kamera terdampak. Jalur bersama IP putus, kedua kamera terputus dari pusat.';
  else if(originalTrade)consequence.replaceChildren(...originalTrade.cloneNode(true).childNodes);
  pulse(consequence);
};
all('.what [data-tab]').forEach((b,i)=>b.onclick=()=>{
  selectTab($('.what'),i);
  feed.classList.toggle('replay',i===1);
  $('.video-time span',feed).textContent=i?'PUTAR ULANG':'LANGSUNG';
  $('time',feed).textContent=i?'09:50:00':'10:15:00';pulse(feed);
});
const models=$('.models');
function angle(i){
  selectTab($('.hardware'),i);
  models.dataset.side=String(!!i);
  models.setAttribute('aria-label','BNC, jack DC dan RJ45 dari '+(i?'samping':'depan'));
  $('.reset-angle').disabled=!i;
  document.dispatchEvent(new CustomEvent('connector-angle',{detail:i}));
}
all('.hardware [data-tab]').forEach((b,i)=>b.onclick=()=>angle(i));
$('.reset-angle').onclick=()=>angle(0);
angle(0);
all('.tech').forEach(section=>{
  const steps=all('[data-step]',section),showAll=$('[data-show-all]',section);
  let last=0;
  function display(i){
    if(i>=0)last=i;
    steps.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    showAll.setAttribute('aria-pressed',i<0);
    $('span',showAll).textContent=i<0?'Per tahap':'Semua jalur';
    all('path[data-path]',section).forEach(p=>p.classList.toggle('lit',i<0||p.dataset.path.split(' ').includes(String(i))));
  }
  steps.forEach((b,i)=>b.onclick=()=>display(i));
  showAll.onclick=()=>display(showAll.getAttribute('aria-pressed')==='true'?last:-1);
  display(0);
});
const rows=all('tbody tr');
rows.forEach(row=>row.onclick=()=>{
  rows.forEach(r=>$('button',r).setAttribute('aria-pressed',row===r));
  const note=$('.comparison .row-note');note.textContent=$('button',row).dataset.info;pulse(note);
});
const scenarios=[
  'Semua kamera merekam. Video dari Gedung B melewati serat optik menuju Gedung A.',
  'Rekaman pukul 09.50 tetap tersimpan. Jaringan lokal sehat, tetapi akses dari luar sekolah terganggu.',
  'Hanya kamera di A yang sampai ke NVR. Kamera di B masih mendapat daya, tetapi rekaman parkiran terputus.'
];
all('.scenario [data-tab]').forEach((b,i)=>b.onclick=()=>{
  selectTab($('.scenario'),i);
  $('.readings strong').textContent=i===2?'8':'16';
  $('.diagnosis').textContent=scenarios[i];$('.map').classList.toggle('broken',i===2);
  pulse($('.diagnosis'));pulse($('.readings strong'));
});
const math=$('#capacity'),rate=$('#bitrate'),days=$('#days');
$('.math-button').onclick=()=>math.showModal();
function calculate(){
  const b=Number(rate.value),d=Number(days.value),v=b*16/8;
  $('#speed').value=b+' Mb/s';$('#retention').value=d+' hari';
  $('#fiber').textContent=b*8+' Mb/s';$('#nvr').textContent=b*16+' Mb/s';
  $('#disk').textContent=(v*d*86400/1000000).toLocaleString('id-ID',{minimumFractionDigits:2,maximumFractionDigits:2})+' TB';
  $('#formula').textContent=v+' MB/s × 86.400 detik × '+d+' hari. Sisakan ruang cadangan.';
  rate.setAttribute('aria-valuetext',$('#speed').value);days.setAttribute('aria-valuetext',$('#retention').value);
}
rate.oninput=days.oninput=calculate;
$('#reset-math').onclick=()=>{rate.value=2;days.value=7;calculate()};
calculate();
const seek=$('.scrub input');
seek.oninput=()=>{
  const s=Number(seek.value), pad=n=>String(n).padStart(2,'0');
  const stamp='09:'+pad(45+Math.floor(s/60))+':'+pad(s%60);
  $('.closing time').textContent=stamp;
  seek.setAttribute('aria-valuetext',stamp);
  seek.style.setProperty('--pos',s/6+'%');
  $('.closing img[src$="parkiran.webp"]').style.transform='scale('+(1+Math.max(0,1-Math.abs(300-s)/125)*.17)+')';
};
seek.oninput();
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||$('dialog[open]')||e.target.matches('input'))return;
  if(e.key==='Escape'){closeHotspot();document.body.classList.remove('focused');syncFull();return}
  if(e.key===' '&&e.target.closest('button,a,input'))return;
  const actions={ArrowLeft:stepBack,ArrowUp:stepBack,PageUp:stepBack,ArrowDown:stepForward,
    ArrowRight:stepForward,PageDown:stepForward,' ':stepForward,Home:()=>enter(0),
    End:()=>enter(slides.length-1),f:()=>full.click(),F:()=>full.click(),m:()=>$('#menu').click()};
  if(Object.hasOwn(actions,e.key)){e.preventDefault();if(!e.repeat)actions[e.key]()}
});
let acc=0,lastWheel=0;
addEventListener('wheel',e=>{
  if($('dialog[open]')||e.ctrlKey||e.metaKey)return;
  const s=slides[index],dy=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  if(s.scrollHeight>s.clientHeight+2&&((dy>0&&s.scrollTop+s.clientHeight<s.scrollHeight-2)||(dy<0&&s.scrollTop>2)))return;
  const t=performance.now();if(t-lastWheel>160)acc=0;
  lastWheel=t;
  if(t-lastScroll<700||Math.abs(dy)<2)return;
  acc+=dy*(e.deltaMode===1?22:1);
  if(Math.abs(acc)>48){enter(index+Math.sign(acc));lastScroll=t;acc=0}
},{passive:true});
$('#deck').addEventListener('touchstart',e=>{
  startTouch=e.touches.length===1&&!e.target.closest('input')?e.touches[0]:null;
},{passive:true});
$('#deck').addEventListener('touchend',e=>{
  if(!startTouch||e.touches.length)return;
  const dx=e.changedTouches[0].clientX-startTouch.clientX,dy=e.changedTouches[0].clientY-startTouch.clientY;
  if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(dy))enter(index-Math.sign(dx));
  startTouch=null;
},{passive:true});
enter(pageIndex(),true);
