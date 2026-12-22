/* the page's own address and history, kept in memory, so the demo runs from a file */
(()=>{
const B='https://demo.local';let u=new URL(B+'/'+(window.__START||''));let st=null;const stack=[[u.href,null]];let at=0;
const L={get href(){return u.href},set href(v){go(v)},get search(){return u.search},set search(v){const n=new URL(u);n.search=v;go(n.href)},get pathname(){return u.pathname},get hash(){return u.hash},set hash(v){u.hash=v},get origin(){return B},get host(){return u.host},get hostname(){return u.hostname},get protocol(){return u.protocol},get port(){return''},assign:v=>go(v),replace:v=>go(v),reload(){},toString(){return u.href}};
function go(v){const n=new URL(v,u);if(n.origin!==B){window.__note&&window.__note('This link is not in the demo.');return;}H.pushState(null,'',n.href);window.dispatchEvent(new PopStateEvent('popstate',{state:null}));}
const H={get state(){return st},get length(){return stack.length},scrollRestoration:'auto',
 pushState(s,_,v){if(v!=null)u=new URL(String(v),u);st=s;stack.length=at+1;stack.push([u.href,s]);at++;window.__nav&&window.__nav(u);},
 replaceState(s,_,v){if(v!=null)u=new URL(String(v),u);st=s;stack[at]=[u.href,s];window.__nav&&window.__nav(u);},
 go(n){const k=at+n;if(k<0||k>=stack.length)return;at=k;u=new URL(stack[k][0]);st=stack[k][1];setTimeout(()=>{window.dispatchEvent(new PopStateEvent('popstate',{state:st}));window.__nav&&window.__nav(u);},0);},back(){H.go(-1)},forward(){H.go(1)}};
window.__LOC=L;window.__HIST=H;
const mem=()=>{const m=new Map();return{getItem:k=>m.has(String(k))?m.get(String(k)):null,setItem:(k,v)=>{m.set(String(k),String(v))},removeItem:k=>{m.delete(String(k))},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}}};
window.__LS=mem();window.__SS=mem();window.__LS.setItem('pn_consent',JSON.stringify({version:1,analytics:false,marketing:false,ts:Date.now()}));
/* full screen is pretended, and pressing the demo's own bar is not a tab switch */
const full=()=>document.documentElement;
Object.defineProperty(document,'fullscreenElement',{configurable:true,get:()=>window.__fs===false?null:full()});
Element.prototype.requestFullscreen=()=>Promise.resolve();document.exitFullscreen=()=>Promise.resolve();
document.hasFocus=()=>true;Object.defineProperty(document,'hidden',{get:()=>false});Object.defineProperty(document,'visibilityState',{get:()=>'visible'});
const skip=new Set(['blur','visibilitychange','pagehide','beforeunload','fullscreenchange','webkitfullscreenchange']);
for(const t of [window,document]){const a=t.addEventListener.bind(t);t.addEventListener=(k,...r)=>{if(!skip.has(k))a(k,...r);};}
window.open=()=>{window.__note&&window.__note('This link is not in the demo.');return null;};
})();
