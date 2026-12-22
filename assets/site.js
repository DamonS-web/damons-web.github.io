(function(){
var btn=document.querySelector('.menu-button'),header=document.querySelector('.site-header');
if(btn&&header){var drawer=null;btn.addEventListener('click',function(){var open=btn.getAttribute('aria-expanded')==='true';
if(open){if(drawer){drawer.remove();drawer=null}btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');}
else{drawer=document.createElement('div');drawer.className='mobile-drawer';drawer.setAttribute('role','dialog');drawer.setAttribute('aria-label','Mobile navigation');
var nav=document.createElement('nav');document.querySelectorAll('.desktop-nav a').forEach(function(a){var c=a.cloneNode(true);c.className='';nav.appendChild(c)});
drawer.appendChild(nav);header.appendChild(drawer);btn.setAttribute('aria-expanded','true');btn.setAttribute('aria-label','Close menu');}});}
document.querySelectorAll('form[data-ajax]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
var msg=f.querySelector('.form-msg');if(!msg){msg=document.createElement('p');msg.className='form-msg';msg.setAttribute('role','status');f.appendChild(msg)}
var kind=f.getAttribute('data-ajax');
var ok=kind==='newsletter'?'Thank you for subscribing!':kind==='involved'?'Thank you! We received your interest and will be in touch soon.':'Thank you! Your message was sent. We will reply soon.';
var hp=f.querySelector('input[name=website]');
if(hp&&hp.value){msg.textContent=ok;return;}
var b=f.querySelector('button');if(b)b.disabled=true;msg.textContent='Sending...';
fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}}).then(function(r){
if(r.ok){msg.textContent=ok;f.reset();}else{throw new Error('bad')}
}).catch(function(){msg.textContent='Sorry, that did not send. Please email hello@heavenlypresents.love.';}).then(function(){if(b)b.disabled=false;});
});});
})();
