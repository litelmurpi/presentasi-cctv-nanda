import fs from 'node:fs';
import {build} from 'esbuild';
import {deck} from '../src/deck.js';
import {parseNotes,pptxNotes} from '../src/prompter-content.js';
const css=['style','layout'].map(f=>fs.readFileSync('src/'+f+'.css','utf8')).join('\n');
const fonts=fs.readdirSync('assets/fonts').filter(f=>f.endsWith('.woff2')).map(f=>{
  const family=f.startsWith('poppins')?'Poppins':'IBM Plex Mono';
  return `@font-face{font-family:'${family}';font-weight:${f.match(/\d{3}/)[0]};src:url('assets/fonts/${f}') format('woff2');font-display:swap}`
}).join('\n');
await build({entryPoints:['src/connectors.js'],outfile:'assets/3d/penampil.js',bundle:true,format:'iife',minify:true,target:'es2020'});
const app=fs.readFileSync('src/app.js','utf8');
const page=`<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CCTV Analog dan IP Camera · Nanda</title>
<link rel="icon" href="assets/logos/smk.jpeg">
<link rel="preload" href="assets/3d/kamera.webp" as="image">
<style>
${fonts}
${css}
</style>
</head>
<body>
${deck()}
<script>${app}</script>
</body></html>`;
for(const f of ['index.html','presentasi_cctv.html'])fs.writeFileSync(f,page);

// One self-contained page, also usable when copied directly to the presenter's phone.
const notes={pptx:parseNotes(fs.readFileSync('catatan_presenter_pptx.md','utf8'),pptxNotes),web:parseNotes(fs.readFileSync('catatan_presenter.md','utf8'))};
const embeddedFonts=fonts
  .split('\n').filter(line=>line.includes('poppins-latin-')? !line.includes('-700-'):line.includes('-500-'))
  .join('\n').replace(/url\('(assets\/fonts\/[^']+)'\)/g,(_,file)=>
    "url('data:font/woff2;base64,"+fs.readFileSync(file).toString('base64')+"')");
const prompter=fs.readFileSync('src/prompter.html','utf8')
  .replace('/* STYLES */',()=>embeddedFonts+'\n'+fs.readFileSync('src/prompter.css','utf8'))
  .replace('/* NOTES */',()=>JSON.stringify(notes).replaceAll('<','\\u003c'))
  .replace('/* APP */',()=>fs.readFileSync('src/prompter.js','utf8'));
fs.writeFileSync('teleprompter.html',prompter);

// Publish the browser files only. The scripts, notes in Markdown and test output stay local.
fs.mkdirSync('dist',{recursive:true});
for(const file of ['index.html','presentasi_cctv.html','teleprompter.html','presentasi_cctv.pdf','presentasi_cctv_statis.pptx']){
  fs.copyFileSync(file,'dist/'+file);
}
fs.cpSync('assets','dist/assets',{recursive:true});

