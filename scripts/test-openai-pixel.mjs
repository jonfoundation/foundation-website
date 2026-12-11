import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const code = fs.readFileSync(new URL('../js/openai-pixel.js', import.meta.url), 'utf8');
function setup({origin='https://foundationrenovationcoaching.com', consent=null, gpc=false, search='?utm_source=chatgpt&utm_medium=paid'}={}) {
 const tags=[], elements=[], footer=[], listeners={}; let saved=consent;
 const node=()=>({children:[],style:{},hidden:false,setAttribute(){},appendChild(n){this.children.push(n);},addEventListener(n,cb){this[n]=cb;},focus(){},querySelector(){return this.children.find(n=>n.type==='button');}});
 const document={readyState:'complete',createElement:node,head:{appendChild:n=>tags.push(n)},body:{appendChild:n=>elements.push(n)},querySelector:()=>({appendChild:n=>footer.push(n)}),addEventListener:(n,cb)=>listeners[n]=cb};
 const window={location:{origin,search,reload(){}},addEventListener(){}};
 const ctx=vm.createContext({window,document,navigator:{globalPrivacyControl:gpc},URLSearchParams,localStorage:{getItem:()=>saved,setItem:(k,v)=>saved=v}});
 vm.runInContext(code,ctx); vm.runInContext(code,ctx);
 return {window,tags,elements,footer,listeners};
}
const call={href:'https://calendar.app.google/AaKjGPcvFGHM815i9'};
const sample={href:'/assets/downloads/foundation-sample-bid-review-alex-morgan.pdf',getAttribute:()=> 'bid-review'};
const other={href:'/other.pdf',getAttribute:()=> 'plan-review'};
const click=(s,link)=>s.listeners.click({target:{closest:()=>link}});
for(const consent of [null,'rejected']){
 const s=setup({consent}); assert.equal(s.tags.length,0);
 click(s,call); assert.equal(s.window.oaiq,undefined);
 const panel=s.elements[0]; s.footer[0].click(); panel.children[3].click();
 assert.equal(s.tags.length,1); assert.equal(s.tags[0].src,'https://bzrcdn.openai.com/sdk/oaiq.min.js');
 assert.equal(s.window.oaiq.q.filter(a=>a[0]==='init').length,1);
 click(s,call);click(s,sample);click(s,other);click(s,null);
 const events=s.window.oaiq.q.filter(a=>a[0]==='measure');
 assert.equal(events.length,2);
 assert.equal(events[0][3].custom_event_name,'discovery_call_click');
 assert.equal(events[1][3].custom_event_name,'bid_review_sample_download');
 assert.equal(events[0][3].opt_out,true);
 panel.children[2].click(); const count=s.window.oaiq.q.length;
 click(s,call); assert.equal(s.window.oaiq.q.length,count);
 panel.children[3].click();assert.equal(s.tags.length,1);
}
assert.equal(setup({consent:'accepted'}).tags.length,1);
assert.equal(setup({consent:'accepted',gpc:true}).tags.length,0);
assert.equal(setup({search:''}).elements[0].hidden,true);
assert.equal(setup({search:'?oppref=test'}).elements[0].hidden,false);
assert.equal(setup({origin:'https://preview.pages.dev',consent:'accepted'}).tags.length,0);
console.log('OpenAI consent, GPC, production-only, duplicate prevention, and both custom events passed (no network requests).');
