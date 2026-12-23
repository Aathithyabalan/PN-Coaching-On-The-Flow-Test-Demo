'use strict';
const $=s=>document.querySelector(s),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const STEPS=[['Start',''],
['Website: package card','This is your website. Find the On the Go Tests card and press Buy Now, or press its name to see details.'],
['Package page','Tick the full package, or as many folders as you want. The total changes. Then press Buy Now.'],
['Checkout and payment','Try the code NEW10. Tick the box and press Complete Payment. It counts as paid at once. No real money is taken.'],
['My packages (main list)','The list of all packages the student has. Try each student type above. Press Open to go inside a package.'],
['Inside a package','Open the folders. See open, free, locked, live and not-yet-open tests, notes and videos.'],
['Syllabus','Press a topic to mark it revised. Press again for "Revise again".'],
['Instructions','The same two pages as today. Press Continue, tick the box, then begin. The tutorial comes next.'],
['The test','The same test screen as today. For question 5, choose 20. Then press Submit.'],
['Result','The same result page as today. Press Solutions to see the answers.'],
['Answers and report','The answer of question 5 is wrong on purpose. Go down to question 5 and report it.'],
['Corrected marks','The admin corrected question 5. The marks and rank changed by themselves.']];
const LAST=STEPS.length,KEY='pn-demo-student-2';let S={step:0,no:false},F={fb:{},gen:''};try{F=Object.assign(F,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(F));}catch(e){}};
const fr=$('#app');let W=null,busy=0;
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600);};
fr.addEventListener('load',()=>{const w=fr.contentWindow;if(!w.__go)return;W=w;w.__note=toast;open(S.step);});
// Brings a part of the page into view once, again only if the page above it grows, and never after the person touches the page
let stop=()=>{};
function settle(w,s){stop();let n=0;const ev=['wheel','touchstart','pointerdown','keydown'],at=()=>{const m=parseFloat(w.getComputedStyle(s).scrollMarginTop)||0;return Math.abs(s.getBoundingClientRect().top-m)>3;};
 const put=()=>{if(!s.isConnected)return stop();if(at())s.scrollIntoView({behavior:'instant'});if(++n>20)stop();},t=setInterval(put,100);
 stop=()=>{clearInterval(t);ev.forEach(k=>w.removeEventListener(k,stop,true));};const me=stop;ev.forEach(k=>w.addEventListener(k,me,{capture:true,passive:true}));put();}
// The next page is shown only when it is really there: until then a loading screen covers the app, so the website never flashes in between
const WANT=[0,'#pricing .pc-card','.sdp-buy','.cko-main-box','.otg .msc,.otg .sc-empty,.otg .msc-tile','.otg .dk-card,.otg .otg-syl','.otg .otg-unit','.exi-page','.ev-options-list-box-2,.evm-foot-btn--next','.exr-hero-title','.exr-options','.exr-hero-title'];
let turn=0,cov=0;
const cover=on=>{$('#wait').hidden=!on;};
setInterval(()=>{if(!W||S.step<1||S.step>=LAST)return;const now=Date.now(),d=W.document;let off=false;if(cov){const e=d.querySelector(WANT[S.step]);off=now-cov<8000&&!(e&&(e!==old||now-cov>3000)&&(S.step!==1||settled));if(!off)cov=0;}
 cover(off);},40);
let settled=true,old=null;
function open(i){const me=++turn;stop();cov=Date.now();settled=i!==1;if(W){cover(true);old=W.document.querySelector(WANT[i]||'none');}if(!W||i<1||i>=LAST)return;busy=Date.now()+2500;const w=W,{D,sampleAttempt}=w.__demo;D.signedIn=true;if(late)scene(late);if(i!==11)D.fixed=false;
 if(i>=4&&!S.scene&&!D.owned.length)scene('one');if(i>=7&&(!w.__demo.isOpen('rea1')||(i<9&&S.scene==='done')))scene('one');
 const ex=`page=exam&configId=rea1&series=OTG&day=1`;
 if(i===1)w.__go('',()=>w.__until('#pricing .pc-card',e=>{if(me===turn){settle(w,w.document.querySelector('#pricing'));setTimeout(()=>{if(me===turn)settled=true;},700);}}));
 if(i===2)w.__go('/test-series/otg-full');
 if(i===3){w.__scene('new');S.scene=null;w.__go('/test-series/otg-full',()=>w.__until('.sdp-buy',()=>setTimeout(()=>{const b=w.document.querySelector('.sdp-buy');if(me===turn&&b)b.click();},350)));}
 if(i===4)w.__go('page=dashboard&tab=otg');
 if(i===5)w.__go('page=dashboard&tab=otg&otgf='+(S.scene==='new'||S.scene==='full'?'full':S.scene==='free'?'year':S.scene?'rea':D.owned[0].id));
 if(i===6)w.__go('page=dashboard&tab=otg&otgf=rea&otgs=1');
 if(i===7)w.__go(ex);
 if(i===8){const r=Object.values(D.res).find(x=>!x.end&&Date.now()-x.start<290000);if(r)w.__go(ex.replace('rea1',r.paper)+'&attempt='+r.id);else w.__demo.start('rea1').then(a=>me===turn&&w.__go(ex+'&attempt='+a));}
 if(i>=9){const a=sampleAttempt();D.fixed=i===11;if(i===11){S.chg=w.__change(a);chrome();}w.__go('page=dashboard&tab=results&attempt='+a.id+(i===10?'&rtab=solutions':''));if(i===11)w.__until('.exr-hero',e=>setTimeout(()=>me===turn&&e.scrollIntoView({behavior:'instant',block:'center'}),300));if(a.example)toast('Example answers are shown, because the test was not taken yet.');}}
const SC=[['new','New student'],['free','Free folder only'],['one','One folder bought'],['half','Halfway'],['full','Full package'],['done','All finished'],['ended','Access ended']];
let late=null;const scene=k=>{S.scene=k;if(W&&W.__scene){late=null;W.__scene(k);}else late=k;};
function where(){if(W.document.querySelector('.psv-page')){S.scene=null;return 3;}const L=W.__LOC,q=new URLSearchParams(L.search),p=q.get('page'),t=q.get('tab');if(L.pathname.startsWith('/test-series'))return 2;if(p==='checkout')return 3;if(p==='exam')return q.get('attempt')?8:7;if(p==='dashboard'){if(t==='otg')return q.get('otgs')==='1'?6:q.get('otgf')?5:4;if(t==='results'&&q.get('attempt'))return W.__D.fixed?11:q.get('rtab')==='solutions'?10:9;return 0;}if(L.pathname==='/'&&!p)return 1;return 0;}
setInterval(()=>{if(!W||Date.now()<busy||S.step<1||S.step>=LAST)return;const n=where();if(!n){$('#ttl').textContent='Another page of the app';$('#hint').textContent='You can look around. Press All pages to come back.';}else if(!/^\d/.test($('#ttl').textContent))chrome();if(n&&n!==S.step){S.step=n;S.no=false;chrome();}},300);
function go(i){S.step=Math.max(0,Math.min(LAST,i));S.no=false;$('#menu').hidden=true;chrome();open(S.step);}
function chrome(){const i=S.step,s=STEPS[i],mid=i>0&&i<LAST;$('#bar').hidden=i===0;$('#foot').hidden=!mid;$('#stage').hidden=!mid;$('#page').hidden=mid;$('#vw').hidden=!mid;const sc=[2,4,5,6].includes(i);$('#sc').hidden=!sc;if(sc)$('#sc').innerHTML='<b>Show as:</b>'+SC.map(([k,t])=>`<button data-a="scene:${k}" aria-pressed="${S.scene===k}" class="${S.scene===k?'on':''}">${t}</button>`).join('');if(sc){const b=$('#sc .on');if(b)$('#sc').scrollLeft=b.offsetLeft-90;}
 $('#ttl').textContent=i===LAST?'Your answers':mid?`${i} of ${LAST-1}. ${s[0]}`:'';$('#prog').style.width=100*Math.min(i,LAST-1)/(LAST-1)+'%';
 if(!mid){$('#page').innerHTML=i?review():start();return;}
 const f=F.fb[i]||{};$('#hint').textContent=s[1]+(i===11&&S.chg?' '+S.chg:'');$('#bok').classList.toggle('on',f.s==='ok');$('#bno').classList.toggle('on',f.s==='no');$('#nobox').hidden=!S.no;if(S.no)$('#note').value=f.t||'';}
const start=()=>`<div class="box"><h1>On the Go Tests: student demo</h1><p>These are the real pages of your PN Coaching app, with example data. You are the student: from the website to the result.</p><ol><li><b>Use the page</b>Press the buttons as a student would.</li><li><b>Tell us if it is right</b>Press OK, or press Needs correction and type what to change.</li><li><b>Send your answers</b>At the end, press Send on WhatsApp.</li></ol><button class="b solid" data-a="go:1">Start the demo</button><small>11 pages. New pages: My packages, folders and Syllabus. The other pages are the same as today. No real payment. Nothing is saved on your website.</small></div>`;
const msg=()=>['On the Go Tests, student demo: my answers','',...STEPS.slice(1).map((s,i)=>{const f=F.fb[i+1];return `${i+1}. ${s[0]}: ${!f?'Not checked':f.s==='ok'?'OK':'CORRECTION: '+f.t}`;}),...(F.gen.trim()?['','Other notes: '+F.gen.trim()]:[])].join('\n');
function review(){const v=Object.values(F.fb),ok=v.filter(f=>f.s==='ok').length,no=v.length-ok;return `<div class="box"><h1>Your answers</h1><p class="sum"><b class="g">${ok} OK</b><b class="r">${no} to correct</b><b>${LAST-1-v.length} not checked</b></p><div class="lst">${STEPS.slice(1).map((s,i)=>{const f=F.fb[i+1]||{};return `<button data-a="go:${i+1}"><b>${i+1}. ${s[0]}</b><span class="${f.s==='ok'?'g':f.s?'r':''}">${f.s==='ok'?'OK':f.s?'Correction':'Not checked'}</span>${f.t?`<small>${esc(f.t)}</small>`:''}</button>`;}).join('')}</div><label for="gen">Anything else to add or change?</label><textarea id="gen" rows="3" placeholder="Type here">${esc(F.gen)}</textarea><div class="row"><a class="b solid" id="wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(msg())}">Send on WhatsApp</a><button class="b" data-a="copy">Copy</button><button class="b" data-a="file">Save as file</button></div></div>`;}
const A={scene(k){scene(k);chrome();open(S.step);},go:a=>go(+a),ok(){F.fb[S.step]={s:'ok'};save();toast('Marked OK');go(S.step+1);},no(){S.no=!S.no;chrome();if(S.no)$('#note').focus();},nosave(){const t=$('#note').value.trim();if(!t){toast('Type what to change.');$('#note').focus();return;}F.fb[S.step]={s:'no',t};save();toast('Correction saved');go(S.step+1);},
 view(){const p=$('#stage').classList.toggle('phone');$('#vw').textContent=p?'Computer view':'Phone view';},
 full(){const on=document.body.classList.toggle('full'),d=document;try{if(on)d.documentElement.requestFullscreen?.().catch(()=>{});else if(d.fullscreenElement)d.exitFullscreen().catch(()=>{});}catch(e){}if(on)toast('Full screen. Press "Show bars" on the right to go back.');},
 menu(){const m=$('#menu');m.hidden=!m.hidden;m.innerHTML=STEPS.slice(1).map((s,i)=>`<button data-a="go:${i+1}" class="${i+1===S.step?'cur':''}"><b>${i+1}. ${s[0]}</b><span>${(F.fb[i+1]||{}).s==='ok'?'OK':F.fb[i+1]?'Correction':''}</span></button>`).join('')+`<button data-a="go:${LAST}"><b>See and send my answers</b></button>`;},
 copy(){const t=msg(),d=()=>toast('Copied. Paste it in WhatsApp or email.'),f=()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();let k=false;try{k=document.execCommand('copy');}catch(e){}a.remove();k?d():toast('Could not copy. Use Save as file.');};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).then(d,f):f();},
 file(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([msg().replace(/\n/g,'\r\n')],{type:'text/plain;charset=utf-8'}));a.download='On-the-Go-Tests-student-corrections.txt';document.body.append(a);a.click();a.remove();}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||!/^menu/.test(t.dataset.a))$('#menu').hidden=true;if(!t)return;const[k,a]=t.dataset.a.split(':');A[k](a);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#menu').hidden=true;});
document.addEventListener('input',e=>{if(e.target.id==='gen'){F.gen=e.target.value;save();$('#wa').href='https://wa.me/?text='+encodeURIComponent(msg());}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('full');});
fr.src='app.html';chrome();
