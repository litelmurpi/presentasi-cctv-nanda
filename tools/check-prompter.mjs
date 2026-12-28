import {launch} from './browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const url=process.argv[2]||pathToFileURL(path.resolve('dist/teleprompter.html')).href;
const offline=url.startsWith('file:');
const browser=await launch();
const errors=[];
fs.mkdirSync('.test-results',{recursive:true});
try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,offline,reducedMotion:'reduce'});
  p.setDefaultTimeout(5500);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  p.on('request',r=>{if(!r.isNavigationRequest()&&!r.url().startsWith('data:'))errors.push(r.url())});
  const get=s=>p.locator(s),tap=s=>get(s).tap(),text=s=>get(s).textContent();
  const shot=async n=>p.screenshot({path:'.test-results/teleprompter-'+n+'.png'});
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  const versions=JSON.parse(await text('#notes'));
  const notes=versions.pptx;
  assert.equal(notes.slides.length,19);assert.equal(versions.web.slides.length,14);assert.equal(notes.questions.length,12);
  assert.equal(await get('#version').inputValue(),'pptx');
  assert.equal(await text('#duration'),'00:25');assert.equal(await text('#number'),'01');
  assert.ok(await get('#back').isDisabled());assert.ok(await get('.line.now').isVisible());
  await shot('naskah');
  await tap('#toggle');await p.waitForFunction(()=>document.querySelector('#reader').scrollTop>5);
  await tap('#toggle');const paused=await get('#seek').inputValue();
  await p.waitForTimeout(250);assert.equal(await get('#seek').inputValue(),paused);
  assert.equal(await text('#toggle span'),'Lanjutkan');
  await tap('#tempo');await get('#speed').fill('1.6');await get('#size').fill('30');
  await tap('#directions');await tap('#done');assert.equal(await get('.cue').count(),0);
  assert.equal(await text('#tempo span'),'1,6×');
  await tap('#theme');await p.reload();await p.waitForFunction(()=>document.fonts.status==='loaded');
  assert.equal(await get('html').getAttribute('data-theme'),'light');
  assert.equal(await get('#seek').inputValue(),paused);
  assert.equal(await get('#size').inputValue(),'30');assert.equal(await get('#speed').inputValue(),'1.6');
  await tap('#type');await tap('#defaults');await tap('#settings .close');assert.equal(await get('.cue').count(),1);
  await get('#seek').fill('24.6');await tap('#toggle');
  await p.waitForFunction(()=>document.querySelector('#toggle span').textContent==='Ulangi');
  assert.equal(await text('#number'),'01');assert.equal(await text('#elapsed'),'00:25');
  await tap('#toggle');await p.waitForTimeout(160);
  assert.ok(Number(await get('#seek').inputValue())<2);
  await p.touchscreen.tap(160,315);assert.equal(await text('#toggle span'),'Lanjutkan');
  await tap('#forward');assert.equal(await text('#number'),'02');
  await tap('#back');await tap('#open-list');await tap('#picker .close');
  for(let i=0;i<19;i++){
    await tap('#open-list');await tap('#picker [data-index="'+i+'"]');
    assert.equal(await text('#number'),String(i+1).padStart(2,'0'));
    assert.equal(await text('#title'),notes.slides[i].title);
    assert.equal(await get('.line').count(),notes.slides[i].lines.length);
    assert.equal(await get('#seek').inputValue(),'0');
    await get('#seek').fill(String(notes.slides[i].seconds));
    const last=await get('.line').last().boundingBox(),box=await get('#reader').boundingBox();
    assert.ok(last.y+last.height<=box.y+box.height+1,'ending '+i);
    await tap('[data-mode="points"]');assert.equal(await get('.point').count(),notes.slides[i].points.length);
    if(i===10)await shot('poin');
    await tap('#toggle');assert.equal(await get('[data-mode="script"]').getAttribute('aria-pressed'),'true');
  }
  assert.ok(await get('#forward').isDisabled());
  await tap('[data-mode="qa"]');assert.equal(await get('details').count(),12);
  await get('#filter').fill('2,42');assert.equal(await get('details:visible').count(),1);
  await tap('details:visible summary');assert.ok((await text('details[open] p')).includes('2,42 TB'));
  await shot('jawaban');
  await get('#filter').fill('kosongsekali');assert.ok(await get('#empty').isVisible());
  await get('#filter').fill('');await tap('#toggle');await p.goto(url+'#19');await p.waitForFunction(()=>document.querySelector('#number').textContent==='19');
  await get('#version').selectOption('web');await p.waitForFunction(()=>document.querySelector('.muted').textContent==='/ 14');
  await p.goto(url+'?versi=web#14');await p.waitForFunction(()=>document.querySelector('#number').textContent==='14');
  await get('#version').selectOption('pptx');await p.waitForFunction(()=>document.querySelector('.muted').textContent==='/ 19');
  await p.goto(url+'#11');await p.waitForFunction(()=>document.querySelector('#number').textContent==='11');
  await tap('#toggle');await p.waitForTimeout(350);
  const cdp=await p.context().newCDPSession(p);
  const touch=(type,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:y?[{x:185,y}]:[]});
  await touch('touchStart',532);await touch('touchMove',402);await touch('touchMove',310);await touch('touchEnd',0);await p.waitForTimeout(550);
  assert.equal(await text('#toggle span'),'Lanjutkan');
  assert.ok(Number(await get('#seek').inputValue())>1);
  await tap('#type');await get('#size').fill('40');await tap('#done');
  for(const [width,height] of [[320,568],[360,740],[390,844],[430,932],[568,320],[844,390],[768,1024],[1280,720]]){
    await p.setViewportSize({width,height});
    for(const mode of ['script','qa','points']){
      await tap('[data-mode="'+mode+'"]');
      const overflow=await p.evaluate(()=>{
        const problems=[];
        for(const el of document.querySelectorAll('html,body,header,.top,.controls,footer,main,#reader,.modes,#questions,#answers,.line,.point')){
          if(el.offsetWidth&&el.scrollWidth-el.clientWidth>2)problems.push(el.tagName+' '+el.className);
        }
        if(document.querySelector('footer').getBoundingClientRect().bottom>innerHeight+2)problems.push('footer height');
        return problems;
      });
      assert.deepEqual(overflow,[],width+'px '+mode+': '+overflow);
    }
  }
  await tap('aside [data-index="8"]');assert.equal(await text('#number'),'09');
  await tap('#type');await tap('#defaults');await tap('#done');await tap('[data-mode="script"]');
  await shot('desktop');
  assert.deepEqual(errors,[]);
  console.log('OK',url,'19 scripts and points, 12 answers, search, manual & auto scroll, stage directions, stop at end, jump, theme, refresh, controls, eight viewport sizes at 40px. No external assets or console errors.');
}finally{await browser.close()}
