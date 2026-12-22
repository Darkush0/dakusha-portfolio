const langSwitch=document.getElementById('langSwitch');let lang='ru';
function setLanguage(next){lang=next;document.documentElement.lang=lang;document.querySelectorAll('[data-ru][data-en]').forEach(el=>{el.innerHTML=el.dataset[lang]});langSwitch.innerHTML=lang==='ru'?'EN <span>↗</span>':'RU <span>↗</span>';}
langSwitch.addEventListener('click',()=>setLanguage(lang==='ru'?'en':'ru'));
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.project-card').forEach(card=>card.classList.toggle('hidden',filter!=='all'&&card.dataset.category!==filter));}));
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('open')));
