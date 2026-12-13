(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var KEY='elc-'+(location.pathname.replace(/\/+$/,'')||'home');
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
/* toast */
var toast=document.createElement('div');toast.className='toast';document.body.appendChild(toast);var tt;
function say(msg,btn,fn){toast.innerHTML='';var s=document.createElement('span');s.textContent=msg;toast.appendChild(s);
 if(btn){var b=document.createElement('button');b.textContent=btn;b.onclick=function(){fn();toast.classList.remove('show')};toast.appendChild(b)}
 toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},btn?7000:2000)}
/* text extraction for copy */
function txt(n,o){o=o||{};var out='';
 for(var c=n.firstChild;c;c=c.nextSibling){
  if(c.nodeType===3){out+=c.nodeValue.replace(/\s+/g,' ');continue}
  if(c.nodeType!==1)continue;var t=c.tagName;
  if(t==='BR'){out+='\n';continue}
  if(t==='UL'||t==='OL'){var i=0;out=out.replace(/[ ]+$/,'');if(out&&!/\n$/.test(out))out+='\n';
   for(var li=c.firstElementChild;li;li=li.nextElementSibling){i++;var d=(o.d||0);var pre=new Array(d+1).join('  ')+(t==='OL'?i+'. ':'- ');
    var sub=txt(li,{d:d+1});out+=pre+sub.replace(/^\s+/,'').replace(/\n+$/,'')+'\n'}
   out+='\n';continue}
  if(t==='TABLE'){out+='\n';$$('tr',c).forEach(function(r){out+=$$('th,td',r).map(function(x){return x.textContent.trim().replace(/\s+/g,' ')}).join(' | ')+'\n'});out+='\n';continue}
  if(t==='UL'||t==='OL')continue;
  var inner=txt(c,o);
  if(/^(P|DIV)$/.test(t)){out+=inner.trim()+'\n\n'}
  else if(/^H[2-6]$/.test(t)){out+=inner.trim()+'\n'}
  else out+=inner}
 return out}
function clean(s){return s.replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()+'\n'}
function copyText(s){
 if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(s);
 return new Promise(function(res,rej){var a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')?res():rej()}catch(e){rej(e)}document.body.removeChild(a)})}
var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>';
$$('.prompt').forEach(function(card){
 var pb=$('.pb',card),ph=$('.ph',card);if(!pb||!ph)return;
 function mk(){var b=document.createElement('button');b.type='button';b.className='cp';b.innerHTML=ICON+'<span>Copy prompt</span>';b.setAttribute('aria-label','Copy this prompt');
  b.onclick=function(){var s=clean(txt(pb));copyText(s).then(function(){
    $$('.cp',card).forEach(function(x){x.classList.add('ok');x.querySelector('span').textContent='Copied'});
    say('Prompt copied. Paste it into ChatGPT, Claude or Gemini.');
    setTimeout(function(){$$('.cp',card).forEach(function(x){x.classList.remove('ok');x.querySelector('span').textContent='Copy prompt'})},1800)
   },function(){say('Copy blocked by your browser. Select the text and copy it.')})};return b}
 ph.appendChild(mk());
 var f=document.createElement('div');f.className='cpb';f.appendChild(mk());card.appendChild(f)});
/* progress + back to top */
var bar=$('.bar'),up=$('.up');
function onScroll(){var h=document.documentElement,max=h.scrollHeight-h.clientHeight,p=max>0?h.scrollTop/max:0;if(bar)bar.style.transform='scaleX('+p+')';if(up)up.classList.toggle('show',h.scrollTop>900);
 if(window.__save)window.__save(p)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(up)up.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
/* rail */
var rail=$('.rail'),menu=$('#menu');
if(menu&&rail){menu.onclick=function(){rail.classList.toggle('open')};
 rail.addEventListener('click',function(e){if(e.target.closest('a'))rail.classList.remove('open')});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')rail.classList.remove('open')});
 document.addEventListener('click',function(e){if(rail.classList.contains('open')&&!e.target.closest('.rail')&&!e.target.closest('#menu'))rail.classList.remove('open')})}
var links=$$('.rail a[href^="#"]'),map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
if(links.length&&'IntersectionObserver' in window){var heads=Object.keys(map).map(function(i){return document.getElementById(i)}).filter(Boolean),cur=null;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(cur)cur.classList.remove('on');cur=map[e.target.id];cur.classList.add('on');
   if(rail.scrollHeight>rail.clientHeight&&getComputedStyle(rail).position==='sticky'){var r=cur.getBoundingClientRect(),q=rail.getBoundingClientRect();if(r.top<q.top+40||r.bottom>q.bottom-40)rail.scrollTop+=r.top-q.top-q.height/3}}})},{rootMargin:'-12% 0px -80% 0px'});
 heads.forEach(function(h){io.observe(h)})}
/* font size */
var fs=parseFloat(store('elc-fs'))||16;function setFs(v){fs=Math.max(14,Math.min(22,v));document.documentElement.style.fontSize=fs+'px';store('elc-fs',String(fs))}
setFs(fs);$$('[data-fs]').forEach(function(b){b.onclick=function(){setFs(fs+(+b.getAttribute('data-fs')))}});
/* resume */
if($('.read')){var last=parseFloat(store(KEY));var t0;window.__save=function(p){clearTimeout(t0);t0=setTimeout(function(){store(KEY,String(p))},400)};
 if(last>0.04&&last<0.97&&!location.hash){setTimeout(function(){say('Continue where you left off?','Resume',function(){var h=document.documentElement;window.scrollTo({top:last*(h.scrollHeight-h.clientHeight),behavior:'smooth'})})},700)}}
/* finder */
var fi=$('.finder input');if(fi){var cards=$$('.prompt'),st=$$('.pstage'),gh=$$('h4.gen'),cnt=$('.finder .cnt');
 var idx=cards.map(function(c){return c.textContent.toLowerCase()});
 function run(){var q=fi.value.trim().toLowerCase(),n=0;
  cards.forEach(function(c,i){var ok=!q||idx[i].indexOf(q)>-1;c.hidden=!ok;if(ok)n++});
  [st,gh].forEach(function(l){l.forEach(function(s){s.hidden=!!q})});
  cnt.textContent=q?(n+' of '+cards.length+' prompts match'):(cards.length+' prompts. Type to filter.');
  if(q){var f=cards.filter(function(c){return !c.hidden})[0];if(f&&!fi.__s){fi.__s=1}}}
 fi.addEventListener('input',run);run()}
/* library dots */
var dots=$$('.dots a');if(dots.length&&'IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){dots.forEach(function(d){d.classList.toggle('on',d.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -50% 0px'});$$('.lbook').forEach(function(s){io2.observe(s)})}
})();
