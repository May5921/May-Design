// Browser smoke check; use only a safe local test page, from its project root.
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
const [target,...tags]=process.argv.slice(2);
if(!target||!tags.length||tags.some(t=>!/^md-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t))){
  console.error('Usage: node audit-material-web.mjs http://localhost:5173/ md-filled-button [md-text-button ...]');process.exit(2);
}
let url;
try{url=new URL(target);if(!['http:','https:'].includes(url.protocol)||!['localhost','127.0.0.1','[::1]'].includes(url.hostname)||url.username||url.password)throw Error('Only local test URLs supported');}catch(e){console.error(e.message);process.exit(2);}
const require=createRequire(resolve('package.json'));
let pw;try{pw=require('playwright')}catch{try{pw=require('@playwright/test')}catch{console.error('BLOCKED: project Playwright missing');process.exit(2)}}
let browser;
try{
  browser=await pw.chromium.launch({headless:true});
  const results=[];
  for(const width of [360,390,430]){
    const page=await browser.newPage({viewport:{width,height:844}});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:15000});
    await page.waitForFunction(ts=>ts.every(t=>customElements.get(t)),tags,{timeout:5000}).catch(()=>{});
    const report=await page.evaluate(ts=>({components:ts.map(tag=>{
      const ctor=customElements.get(tag),elements=[...document.querySelectorAll(tag)];
      const rendered=elements.filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden'});
      return {tag,registered:!!ctor,instances:elements.length,upgraded:!!ctor&&elements.length>0&&elements.every(el=>el instanceof ctor),rendered:rendered.length};
    }),horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1}),tags);
    results.push({width,...report,pageErrors:errors});await page.close();
  }
  console.log(JSON.stringify({scope:'registration/render smoke check, not provenance or interaction certification',results},null,2));
  if(results.some(r=>r.horizontalOverflow||r.pageErrors.length||r.components.some(c=>!c.registered||!c.upgraded||!c.rendered)))process.exitCode=1;
}catch(e){console.error('BLOCKED:',e.message);process.exitCode=2;}finally{if(browser)await browser.close();}
