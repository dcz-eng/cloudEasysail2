import { ChromeVisualBrowser,findChrome } from 'file:///C:/Users/Administrator/.codex/skills/archify/bin/visual-check.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root=path.resolve('specs/technical/assets/functional-design');
const browser=new ChromeVisualBrowser(findChrome());
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
try {
 for(const [name,type] of [['registration','sequence'],['history','sequence'],['core-er','architecture']]){
  const html=path.join(root,`${name}.${type}.html`);
  await browser.inspect({artifactPath:html,width:1600,height:1000,theme:'light'});
  const sid=await browser.sessionPromise;
  const r=await browser.cdp.send('Runtime.evaluate',{expression:`(async()=>{const old=URL.createObjectURL;URL.createObjectURL=function(b){window.__exportBlob=b;return old.call(URL,b)};HTMLAnchorElement.prototype.click=function(){};await Archify.exportMenu.run('svg');return await window.__exportBlob.text()})()`,awaitPromise:true,returnByValue:true},sid);
  if(r.exceptionDetails||!r.result.value?.includes('<svg'))throw Error(JSON.stringify(r));
  const svg=path.join(root,`${name}.svg`);fs.writeFileSync(svg,r.result.value);
  const record={sourceHtml:path.basename(html),sourceHtmlSha256:hash(fs.readFileSync(html)),svg:path.basename(svg),svgSha256:hash(fs.readFileSync(svg)),bytes:fs.statSync(svg).size,exportMethod:'Archify.exportMenu.run(svg)',standalone:[]};
  for(const theme of ['light','dark']){
   await browser.cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:theme}]},sid);
   const target=path.join(root,`${name}.standalone.${theme}.png`);
   const m=await browser.inspect({artifactPath:svg,width:1600,height:1000,theme,screenshotPath:target});
   record.standalone.push({theme,viewport:[1600,1000],screenshot:path.basename(target),metrics:m});
  }
  fs.writeFileSync(path.join(root,`${name}.export.json`),JSON.stringify(record,null,2));console.log(name,'exported');
 }
} finally {await browser.close();}

