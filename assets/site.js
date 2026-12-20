(function(){
var btn=document.querySelector('.menu-button'),header=document.querySelector('.site-header');
if(btn&&header){var drawer=null;btn.addEventListener('click',function(){var open=btn.getAttribute('aria-expanded')==='true';
if(open){if(drawer){drawer.remove();drawer=null}btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');}
else{drawer=document.createElement('div');drawer.className='mobile-drawer';drawer.setAttribute('role','dialog');drawer.setAttribute('aria-label','Mobile navigation');
var nav=document.createElement('nav');document.querySelectorAll('.desktop-nav a').forEach(function(a){var c=a.cloneNode(true);c.className='';nav.appendChild(c)});
drawer.appendChild(nav);header.appendChild(drawer);btn.setAttribute('aria-expanded','true');btn.setAttribute('aria-label','Close menu');}});}
document.querySelectorAll('form[data-ajax]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
var msg=f.querySelector('.form-msg');if(!msg){msg=document.createElement('p');msg.className='form-msg';msg.setAttribute('role','status');f.appendChild(msg)}
msg.textContent='Online sending is not turned on yet. Please email hello@heavenlypresents.love.';});});
})();
