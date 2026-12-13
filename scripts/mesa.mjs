// Combine the optional Three.js interface with the statically rendered Astro site.
import {build} from 'vite';
import {readFile,writeFile,readdir,unlink} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
await build({root:resolve('mesa'),configFile:false,base:'/mesa/',build:{outDir:resolve('dist/mesa'),emptyOutDir:true}});
await import('../mesa/catalog.mjs');
const shell=await readFile('dist/mesa/index.html','utf8');
const markup=shell.match(/<main id="desk"[\s\S]+<\/main>/)[0];
const css=shell.match(/href="(\/mesa\/assets\/[^"]+\.css)"/)[1];
const js=shell.match(/src="(\/mesa\/assets\/[^"]+\.js)"/)[1];
await unlink('dist/mesa/index.html');
const stamp=createHash('sha256').update(await readFile('dist/mesa/interior.js')).update(await readFile('dist/mesa/interior.css')).digest('hex').slice(0,10);
const view='('+chooseMode.toString()+')()';
function chooseMode(){
  const url=new URL(location.href);
  const selected=url.searchParams.get('modo');
  let mode='mesa';
  try{if(localStorage.getItem('vg:design')==='editorial')mode='editorial'}catch{}
  if(selected==='mesa'||selected==='editorial'){
    mode=selected;
    try{localStorage.setItem('vg:design',mode)}catch{}
    url.searchParams.delete('modo');
    history.replaceState(history.state,'',url);
  }
  document.documentElement.dataset.design=mode;
}
// Editorial HTML stays navigable for crawlers and when scripting is disabled.
function mount(css,js){
  if(document.documentElement.dataset.design!=='mesa')return;
  const loading=document.createElement('link');
  const editorial=()=>{location.replace('/?modo=editorial')};
  loading.rel='stylesheet';loading.href=css;loading.onerror=editorial;
  loading.onload=async()=>{
    try{
      const surface=document.querySelector('#desk-template').content;
      for(const link of document.querySelectorAll('link[rel="stylesheet"]')){
        if(link!==loading&&!link.href.includes('/assets/fonts/atlas.css'))link.disabled=true;
      }
      for(const el of [...document.body.children]){
        if(!['SCRIPT','NOSCRIPT','TEMPLATE'].includes(el.tagName))el.remove()
      }
      document.body.removeAttribute('class');
      document.body.append(surface);
      document.documentElement.classList.remove('preparing-desk');
      await import(js);
    }catch{editorial()}
  };
  document.head.append(loading);
}
const style='<link rel="stylesheet" href="/mesa/interior.css?v='+stamp+'">';
const switcher='<script defer src="/mesa/interior.js?v='+stamp+'"></script>';
const prep='<style>.preparing-desk body{visibility:hidden;background:#251509!important}</style><script>if(document.documentElement.dataset.design==="mesa"){document.documentElement.classList.add("preparing-desk");setTimeout(()=>document.documentElement.classList.remove("preparing-desk"),4500)}</script>';
const template='<template id="desk-template">'+markup+'</template><script type="module">('+mount.toString()+')('+JSON.stringify(css)+','+JSON.stringify(js)+')</script>';
for(const file of await readdir('dist',{recursive:true})){
  if(!file.endsWith('index.html'))continue;
  const home=file==='index.html',path=resolve('dist',file);
  let page=await readFile(path,'utf8');
  if(!page.includes('</head>')||!page.includes('</body>'))continue;
  page=page.replace('</head>','<script>'+view+'</script>'+style+switcher+(home?prep:'')+'</head>');
  if(home)page=page.replace('</body>',()=>template+'</body>');
  await writeFile(path,page);
}

