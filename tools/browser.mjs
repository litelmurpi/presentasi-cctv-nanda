import {chromium} from "playwright-core";
import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
export const url=pathToFileURL('presentasi_cctv.html').href;
export const launch=(extra=[])=>chromium.launch({
  executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',
  args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader',...extra]
});
export const capture=async()=>{
  const browser=await launch();
  try{
    const page=await browser.newPage({viewport:{width:1680,height:1050},reducedMotion:'reduce'});
    page.on('pageerror',e=>console.log(e.message));
    page.on('console',m=>{if(m.type()!=='error')console.log(m.text().slice(0,200))});
    await page.goto(url+'#6');await page.waitForFunction(()=>!!document.querySelector('.models[data-ready]'),null,{timeout:12000});
    for (const [i,f] of ['depan','samping'].entries()){
      await page.locator('.hardware [data-tab]').nth(i).click();await page.waitForTimeout(150);
      const png=await page.locator('canvas').evaluate(c=>c.toDataURL());fs.writeFileSync('assets/3d/'+f+'.png',Buffer.from(png.split(',')[1],'base64'));
    }
  }finally{await browser.close()}
};
if(process.argv.includes('--capture'))await capture();
