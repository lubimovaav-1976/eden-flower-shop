(async()=>{
const get=async name=>{const r=await fetch('content/'+name+'.json',{cache:'no-cache'});if(!r.ok)throw Error(name);return r.json()};
const safeImage=s=>typeof s==='string' && !/^(?:[a-z]+:|\/\/)/i.test(s) && !s.includes('..') ? s : null;
const page=document.querySelector('.price-grid') !== null?'price':'index';
const [bd,c,t,s]=await Promise.all(['bouquets','contacts',page,'style'].map(get));
const grid=document.querySelector(page==='price'?'.price-grid':'.bouquet-grid');
if(!grid||!Array.isArray(bd.bouquets))throw Error('Invalid bouquet data');
const template=grid.querySelector('article').cloneNode(true);
const fragment=document.createDocumentFragment();
bd.bouquets.forEach((b,i)=>{
 const card=template.cloneNode(true);
 if(page==='index'){
  card.className='bouquet-card';
  if(i===0)card.classList.add('bouquet-large');
  else if(i===bd.bouquets.length-1 && i%2===0)card.classList.add('bouquet-last');
  else if(i%2===1)card.classList.add(i%4===3?'bouquet-offset-small':'bouquet-offset');
 }
 card.querySelector('h3').textContent=b.name;
 const img=card.querySelector('img');
 if(safeImage(b.image))img.src=b.image;else img.removeAttribute('src');
 img.alt=b.name;
 card.querySelector(page==='price'?'.price-card-image > span':'.image-number').textContent=String(i+1).padStart(2,'0');
 card.querySelector('.bouquet-info p,.price-card-description').textContent=page==='price'?b.description:b.summary;
 card.querySelector('.bouquet-info > span,.price-card-price').textContent='от '+Number(b.price).toLocaleString('ru-RU')+' ₽';
 if(page==='price')card.dataset.category=b.category;
 else card.querySelector('.bouquet-image').setAttribute('aria-label','Посмотреть букет «'+b.name+'»');
 fragment.append(card);
});
if(!bd.bouquets.length){const p=document.createElement('p');p.textContent='Ассортимент обновляется. Свяжитесь с нами для индивидуального заказа.';fragment.append(p);}
grid.replaceChildren(fragment);
if(page==='price'){
 const buttons=document.querySelectorAll('.filter-button');
 const count=document.querySelector('.catalog-count');
 if(count) count.textContent='КОМПОЗИЦИЙ: '+bd.bouquets.length;
 const apply=button=>{buttons.forEach(b=>b.classList.toggle('active',b===button));grid.querySelectorAll('.price-card').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;});};
 buttons.forEach(button=>button.addEventListener('click',()=>apply(button)));
 const selected=document.querySelector('.filter-button.active');if(selected)apply(selected);
}
document.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href='tel:'+c.phone.replace(/[^+0-9]/g,'');if(a.classList.contains('header-phone')||a.closest('.footer-contact'))a.textContent=c.phone});
document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href='mailto:'+c.email;a.textContent=c.email});
const ps=document.querySelectorAll('.footer-contact p');if(ps.length===2){ps[0].replaceChildren(document.createTextNode(c.hours),document.createElement('br'),document.createTextNode(c.time));ps[1].textContent=c.address;}
document.querySelectorAll('[data-text]').forEach(e=>{if(typeof t[e.dataset.text]==='string')e.textContent=t[e.dataset.text]});
if(safeImage(s.background)&&s.background!=='фон для сайта.jpg')document.querySelectorAll('.hero,.price-hero,.order-banner').forEach(e=>{const url='url('+JSON.stringify(s.background)+')';e.style.backgroundImage=e.classList.contains('order-banner')?'linear-gradient(90deg,rgba(28,34,26,.75),rgba(28,34,26,.2)), '+url:url});
if(s.font==='classic'){document.documentElement.style.setProperty('--serif','Georgia, serif');document.documentElement.style.setProperty('--sans','Arial, sans-serif');}
if(s.font==='modern'){document.documentElement.style.setProperty('--serif','Arial, sans-serif');document.documentElement.style.setProperty('--sans','Arial, sans-serif');}
document.querySelectorAll('.bouquet-image,.price-card-image').forEach(e=>{if(['1 / 1','4 / 5','3 / 2'].includes(s.ratio))e.style.aspectRatio=s.ratio;if(Number(s.size)>=50&&Number(s.size)<=100){e.style.width=s.size+'%';e.style.marginInline='auto';}});
if(['left','center','right'].includes(s.align))document.querySelectorAll('.bouquet-info,.price-card-body').forEach(e=>{e.style.textAlign=s.align;if(e.classList.contains('bouquet-info'))e.style.display='block';});

})().catch(e=>console.warn('Эдем: сохранено исходное оформление',e));