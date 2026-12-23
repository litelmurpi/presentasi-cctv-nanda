import {launch,url} from './browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root='.test-results';
fs.mkdirSync(root,{recursive:true});
const where=process.argv[2]||url;
const offline=where.startsWith('file:');
const browser=await launch(), errors=[];
const inspect=(p)=>{
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  p.on('requestfailed',r=>errors.push(r.url()));
  p.on('response',r=>{if(!r.ok()&&r.status()!==304)errors.push([r.status(),r.url()])});
  p.setDefaultTimeout(6000);
};
try{
  const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce',offline,acceptDownloads:true});
  inspect(page);
  await page.goto(where);await page.evaluate(()=>document.fonts.ready);
  const ids=await page.locator('[id]').evaluateAll(es=>es.map(e=>e.id));
  assert.equal(new Set(ids).size,ids.length,'Duplicate element ID');
  const click=s=>page.locator(s).click(), press=k=>page.keyboard.press(k);
  const stage=async expected=>{
    const shown=await page.locator('.slide:not([inert])').getAttribute('id');
    assert.equal(shown,'slide-'+expected);
    assert.equal(await page.locator('.counter b').textContent(),String(expected).padStart(2,'0'));
  };
  const goto=async n=>{await click('.progress [data-index="'+(n-1)+'"]');await stage(n)};
  await stage(1);
  assert.equal(await page.locator('.compact-progress:visible').count(),0);
  for(let i=0;i<3;i++){
    await click('.spot-'+i);
    assert.equal(await page.locator('.tip').isVisible(),true);
    if(i===0)await page.screenshot({path:root+'/detail.png'});
    await press('Escape');assert.equal(await page.locator('.tip').isVisible(),false);
  }
  await click('#next');await stage(2);await click('#prev');await stage(1);
  await click('#full');await page.waitForSelector('#full.active');await click('#full');
  await page.waitForSelector('#full:not(.active)');
  await click('#menu');await page.waitForSelector('#toc[open]');await press('Escape');
  assert.equal(await page.locator('#menu').evaluate(e=>e===document.activeElement),true);
  await click('#menu');await click('#toc .close');
  await click('#menu');const pdfTab=page.waitForEvent('popup');
  await click('#toc a');const pdf=await pdfTab;await pdf.waitForURL('**/presentasi_cctv.pdf',{waitUntil:'commit'});
  await pdf.close();await press('Escape');
  for (let i=0;i<12;i++){
    await click('#menu');await click('#toc [data-index="'+i+'"]');await stage(i+1);
  }
  await click('#next');await stage(1);
  await goto(2);await click('.what [data-tab="1"]');
  assert.equal(await page.locator('.what time').textContent(),'09:50:00');await click('.what [data-tab="0"]');
  await goto(3);for(let i of [0,2,1])await page.locator('.timeline button').nth(i).click();
  for(let i of [4,7,8]){
    await goto(i);
    for(let step=0;step<4;step++){
      await click('#slide-'+i+' [data-step="'+step+'"]');
      assert.ok(await page.locator('#slide-'+i+' .wire.lit').count()>0);
    }
    await click('#slide-'+i+' [data-show-all]');
    assert.equal(await page.locator('#slide-'+i+' .wire:not(.lit)').count(),0);
    await click('#slide-'+i+' [data-show-all]');await click('#slide-'+i+' [data-step="0"]');
  }
  await goto(5);await goto(6);
  await page.waitForSelector('.models[data-ready]');const canvas=page.locator('canvas');
  const bitmap=()=>canvas.evaluate(c=>c.toDataURL());
  const first=await bitmap();await click('.hardware [data-tab="1"]');assert.notEqual(first,await bitmap());
  await page.screenshot({path:root+'/side.png'});
  await click('.reset-angle');assert.equal(await page.locator('.models').getAttribute('data-side'),'false');
  await click('.hardware [data-tab="0"]');
  await goto(9);
  for(let i=0;i<5;i++){
    const btn=page.locator('tbody button').nth(i);await btn.click();
    assert.equal(await page.locator('.comparison .row-note').textContent(),await btn.getAttribute('data-info'))
  }
  await goto(10);await click('.cut-link');assert.ok(await page.locator('.cable-cut').first().isVisible());await click('.cut-link');
  await goto(11);
  for(const i of [1,2,0]){
    await click('.scenario [data-tab="'+i+'"]');assert.equal(await page.locator('.readings strong').textContent(),i===2?'8':'16');
    if(i===2)await page.screenshot({path:root+'/fiber.png'});
  }
  await click('.math-button');await page.screenshot({path:root+'/math.png'});
  assert.equal(await page.locator('#disk').textContent(),'2,42 TB');
  await page.locator('#bitrate').fill('4');await page.locator('#days').fill('14');
  assert.equal(await page.locator('#disk').textContent(),'9,68 TB');
  await click('#reset-math');assert.equal(await page.locator('#disk').textContent(),'2,42 TB');
  await click('#capacity .close');
  await goto(12);await page.locator('.scrub input').fill("450");assert.equal(await page.locator('.end time').textContent(),'09:52:30');
  await click('#next');await stage(1);
  await page.locator('button:focus').evaluateAll(els=>els.forEach(e=>e.blur()));
  for(const [key,n] of [['Space',2],['ArrowDown',3],['ArrowUp',2],['ArrowLeft',1],['ArrowRight',2],['End',12],['Home',1]]){
    await press(key);await stage(n);
  }
  await page.mouse.move(200,300);await page.mouse.wheel(0,130);await page.waitForTimeout(200);await stage(2);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await press('ArrowRight');await press('ArrowRight');await press('ArrowRight');await stage(5);
  await page.waitForFunction(()=>document.querySelectorAll('section:not([hidden])').length===1);
  assert.equal(await page.locator('section:visible').count(),1);
  await press('ArrowRight');await page.waitForTimeout(650);await click('.hardware [data-tab="1"]');await page.waitForTimeout(780);await press('ArrowRight');await page.waitForTimeout(650);await stage(7);
  console.log('OK',where,'interactions, dialogs, PDF, navigation, 3D, scenarios, table, calculator, transitions.');
  const phone=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,offline,reducedMotion:'reduce'});inspect(phone);
  await phone.goto(where);
  const cdp=await phone.context().newCDPSession(phone);
  const drag=async(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:370}]:[]});
  await drag('touchStart',316);await drag('touchMove',110);await drag('touchEnd',0);await phone.waitForTimeout(250);
  assert.equal(await phone.locator('.counter b').textContent(),'02');
  await phone.locator('.compact-progress').fill("11");
  await phone.locator('.scenario [data-tab="2"]').tap();
  assert.equal(await phone.locator('.readings strong').textContent(),'8');
  await phone.locator('.math-button').tap();await phone.locator('#capacity .close').tap();
  await phone.locator('#menu').tap();await phone.locator('#toc [data-index="0"]').tap();
  assert.equal(await phone.locator('.counter b').textContent(),'01');
  assert.deepEqual(errors,[]);
  console.log('OK mobile gestures, slider and menus. No console or page errors.');
}finally{await browser.close()}
const noGL=await launch(['--disable-webgl']);
try{
  const page=await noGL.newPage({offline, reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));
  await page.goto(where+'#6');
  const a=page.locator('.models');
  assert.equal(await a.getAttribute('data-ready'),null);
  await page.click('.hardware [data-tab="1"]');
  assert.equal(await page.locator('.models .side').evaluate(e=>getComputedStyle(e).opacity),'1');
  await page.click('.reset-angle');assert.equal(await a.getAttribute('data-side'),'false');
  assert.deepEqual(errors,[]);console.log('OK fallback with WebGL disabled.');
}finally{await noGL.close()}
