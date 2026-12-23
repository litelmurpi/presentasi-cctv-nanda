import {launch,url} from "./browser.mjs";
const browser=await launch();
try{
  const page=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'});
  await page.goto(url);
  await page.emulateMedia({media:'print'});
  await page.evaluate(async()=>{
    await document.fonts.ready;
    await Promise.all([...document.images].map(e=>e.decode()));
  });
  console.log('Print overflows',await page.locator('.slide').evaluateAll(list=>list.map(s=>s.scrollHeight-s.clientHeight)));
  await page.pdf({path:'presentasi_cctv.pdf',printBackground:true,preferCSSPageSize:true,tagged:true});
}finally{await browser.close()}
