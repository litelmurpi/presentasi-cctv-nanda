import {launch,url} from './browser.mjs';
import fs from 'node:fs';
const browser=await launch();
const root='.test-results';fs.mkdirSync(root,{recursive:true});
try{
const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
page.on('pageerror',e=>console.log(e));page.on('console',m=>{if(m.type()==='error')console.log(m.text())});
await page.goto(url);await page.evaluate(()=>document.fonts.ready);
for(const [width,height] of [[1440,900],[390,844],[1280,720],[1366,768],[1920,1080],[1024,768],[360,740],[844,390]]){
 await page.setViewportSize({width,height});await page.keyboard.press('Home');
 const spills=[];
 for(let n=1;n<=12;n++){
   if(n!==1)await page.keyboard.press('ArrowRight');
   if(n===6)await page.waitForFunction(()=>document.querySelector('.models').getAttribute('aria-busy')!=='true');
   const dims=await page.locator('.slide:not([inert])').evaluate(s=>[s.scrollWidth-s.clientWidth,s.scrollHeight-s.clientHeight]);
   if(Math.max(...dims)>1)spills.push([n,dims]);
   if(width===1440||width===390||n===1||width===1280)await page.screenshot({path:root+'/'+width+'-'+String(n).padStart(2,'0')+'.png'});
 }
 console.log(width,JSON.stringify(spills))
}
}finally{await browser.close()}
