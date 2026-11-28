const services=[['Подарочный сертификат','Дизайн для электронной отправки и печати.','990 ₽'],['Праздничное меню','Индивидуальный дизайн до двух страниц.','1 490 ₽'],['Рекламный баннер','Один макет акции или специального предложения.','590 ₽'],['Оформление соцсетей','5 историй, 3 публикации и аватарка.','2 490 ₽'],['Рекламный видеоролик','Праздничная анимация на 10–30 секунд.','от 1 490 ₽'],['Комплексное оформление','Единый стиль для нескольких рекламных форматов.','от 3 990 ₽'],['Календари 2027','Индивидуальный дизайн корпоративных и персональных фотокалендарей. Печать не входит в стоимость.','Персональный календарь — от 990 ₽\nКорпоративный календарь — от 1 490 ₽']];
const list=document.querySelector('#service-list'),order=document.querySelector('#order'),gallery=document.querySelector('#gallery');services.forEach(([name,desc,price],i)=>{const el=document.createElement('article');el.className='service'+(i===5?' service-complex':i===6?' service-calendar':'');el.innerHTML=`<img class="service-image" src="${i===6?'assets/campaign/calendar-2027.jpg':'assets/campaign/service-'+[1,2,6,3,4,5][i]+'.jpg'}" width="${i===6?750:[557,558,557,557,557,558][i]}" height="${i===6?1000:[471,471,470,471,470,470][i]}" alt="" aria-hidden="true" loading="lazy" decoding="async"><div class="service-copy"><small>0${i+1} / УСЛУГА</small><h3>${name}</h3><p>${desc}</p><strong>${price}</strong><button type="button">Обсудить заказ ↗</button></div>`;el.querySelector('button').addEventListener('click',()=>{document.querySelector('#order-title').textContent=name;document.querySelector('#message').value=`Здравствуйте! Интересует услуга HISMA: ${name} (${price}).\nМой бизнес: \nЧто нужно оформить: `;document.querySelector('#status').textContent='';syncTelegramDraft();order.showModal()});list.append(el)});document.querySelectorAll('.preview').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#gallery-title').textContent=b.dataset.title;const img=document.querySelector('#gallery-image');img.src=b.dataset.image;img.alt=b.dataset.title+' — демонстрационная концепция';gallery.showModal()}));document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});document.querySelector('#copy').onclick=async()=>{const m=document.querySelector('#message'),s=document.querySelector('#status');try{await navigator.clipboard.writeText(m.value);s.textContent='Заявка скопирована.'}catch{m.focus();m.select();s.textContent='Текст выделен. Нажмите Ctrl+C или скопируйте вручную.'}};

// Keep the Telegram draft in sync with the selected service and user edits.
function syncTelegramDraft() {
  const draft = document.querySelector('#message').value;
  document.querySelector('#order-telegram').href = 'https://t.me/h1sma?text=' + encodeURIComponent(draft);
}
document.querySelector('#message').addEventListener('input', syncTelegramDraft);

// Native dialogs retain Escape support, focus trapping and return focus to the opener.
document.querySelectorAll('dialog').forEach(dialog => {
  const syncScroll = () => document.body.classList.toggle('modal-open', !!document.querySelector('dialog[open]'));
  new MutationObserver(syncScroll).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  dialog.addEventListener('close', syncScroll);
});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-pending');
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
  document.querySelectorAll('.hero h1, .hero .lead, .hero-art, section:not(.hero) > .kicker, section h2, .manifest > p:not(.kicker), .intro, .works article, .service, .steps article, .final > .btn, .ornament').forEach(element => {
    element.classList.add('reveal', 'is-pending');
    observer.observe(element);
  });
  const revealAll = () => {
    if (!motion.matches) return;
    observer.disconnect();
    document.querySelectorAll('.is-pending').forEach(element => element.classList.remove('is-pending'));
  };
  motion.addEventListener('change', revealAll);
  // Anchor and keyboard navigation must never land on hidden content.
  const revealTarget = element => {
    if (!(element instanceof Element)) return;
    const parent = element.closest('.is-pending');
    if (parent) parent.classList.remove('is-pending');
    element.querySelectorAll('.is-pending').forEach(child => child.classList.remove('is-pending'));
  };
  document.addEventListener('focusin', event => revealTarget(event.target));
  const revealHash = () => { if (location.hash) revealTarget(document.getElementById(location.hash.slice(1))); };
  window.addEventListener('hashchange', revealHash);
  revealHash();
}
