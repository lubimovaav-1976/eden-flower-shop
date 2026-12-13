(async()=>{
const get=async name=>{const r=await fetch('content/'+name+'.json');if(!r.ok)throw Error(name);return r.json()};
const safeImage=s=>typeof s==='string' && !/^(?:[a-z]+:|\/\/)/i.test(s) && !s.includes('..') ? s : null;
const page=location.pathname.endsWith('price.html')?'price':'index';
const [bd,c,t,s]=await Promise.all(['bouquets','contacts',page,'style'].map(get));
const cards=[...document.querySelectorAll('.bouquet-card,.price-card')];
if(!Array.isArray(bd.bouquets)||bd.bouquets.length!==7)throw Error('Expected seven bouquets');
cards.forEach((card,i)=>{const b=bd.bouquets[i];card.querySelector('h3').textContent=b.name;const img=card.querySelector('img');if(safeImage(b.image))img.src=b.image;img.alt=b.name;const p=card.querySelector('.bouquet-info p,.price-card-description');p.textContent=page==='price'?b.description:b.summary;card.querySelector('.bouquet-info > span,.price-card-price').textContent='от '+Number(b.price).toLocaleString('ru-RU')+' ₽';if(page==='price')card.dataset.category=b.category;else card.querySelector('.bouquet-image').setAttribute('aria-label','Посмотреть букет «'+b.name+'»');});
document.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href='tel:'+c.phone.replace(/[^+0-9]/g,'');if(a.classList.contains('header-phone')||a.closest('.footer-contact'))a.textContent=c.phone});
document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href='mailto:'+c.email;a.textContent=c.email});
const ps=document.querySelectorAll('.footer-contact p');if(ps.length===2){ps[0].replaceChildren(document.createTextNode(c.hours),document.createElement('br'),document.createTextNode(c.time));ps[1].textContent=c.address;}
document.querySelectorAll('[data-text]').forEach(e=>{if(typeof t[e.dataset.text]==='string')e.textContent=t[e.dataset.text]});
if(safeImage(s.background)&&s.background!=='фон для сайта.jpg')document.querySelectorAll('.hero,.price-hero,.order-banner').forEach(e=>{const url='url('+JSON.stringify(s.background)+')';e.style.backgroundImage=e.classList.contains('order-banner')?'linear-gradient(90deg,rgba(28,34,26,.75),rgba(28,34,26,.2)), '+url:url});
if(s.font==='classic'){document.documentElement.style.setProperty('--serif','Georgia, serif');document.documentElement.style.setProperty('--sans','Arial, sans-serif');}
if(s.font==='modern'){document.documentElement.style.setProperty('--serif','Arial, sans-serif');document.documentElement.style.setProperty('--sans','Arial, sans-serif');}
document.querySelectorAll('.bouquet-image,.price-card-image').forEach(e=>{if(['1 / 1','4 / 5','3 / 2'].includes(s.ratio))e.style.aspectRatio=s.ratio;if(Number(s.size)>=50&&Number(s.size)<=100){e.style.width=s.size+'%';e.style.marginInline='auto';}});
if(['left','center','right'].includes(s.align))document.querySelectorAll('.bouquet-info,.price-card-body').forEach(e=>{e.style.textAlign=s.align;if(e.classList.contains('bouquet-info'))e.style.display='block';});
const active=document.querySelector('.filter-button.active');if(active)active.click();
})().catch(e=>console.warn('Эдем: сохранено исходное оформление',e));