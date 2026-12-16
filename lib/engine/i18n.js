/* Переклади (UA / EN) і перемикання мови. Весь текст сайту живе тільки тут. */
(function(){
'use strict';

var STORAGE_KEY = 'portfolio-lang';

var DICT = {
  uk: {
    title: 'Аліна // dev — фулстак-розробниця',
    description: 'Портфоліо Аліни: фронтенд, бекенд і фулстак-проєкти на React, Vue, Next.js, Node.js та NestJS.',
    logo: 'Аліна<span>//</span>dev',
    skip: 'Перейти до змісту',
    loader: 'Завантаження сцени',
    nav: { about: 'Про мене', stack: 'Стек', projects: 'Проєкти', navigator: 'Асистент', contact: 'Контакти' },
    hud: {
      unit: 'м', start: 'Вхід', about: 'Про мене', stack: 'Стек', navigator: 'Асистент', contact: 'Контакти',
      fxOn: 'FX вкл', fxOff: 'FX викл', sections: 'Розділи', lang: 'Мова',
      menuOpen: 'Відкрити меню', menuClose: 'Закрити меню'
    },
    tags: { about: '// ПРО МЕНЕ', stack: '// СТЕК', navigator: '// АСИСТЕНТ', contact: '// ВИХІД' },
    hero: {
      eyebrow: 'Frontend · Backend · Full-stack',
      title: 'Створюю вебзастосунки <em>від інтерфейсу до сервера</em>',
      lead: 'Я Аліна, фулстак-розробниця з Одеси. Роблю адаптивні інтерфейси на React, Vue та Next.js і серверну частину на Node.js та NestJS з базами PostgreSQL і MongoDB. Гортайте вниз: камера летить сіткою до кожного проєкту.',
      ctaProjects: 'Дивитись проєкти',
      ctaCv: 'Завантажити резюме', ctaContact: 'Написати мені',
      hint: 'Гортайте вниз, щоб полетіти далі'
    },
    about: {
      label: 'Про мене',
      photoAlt: 'Моє робоче місце',
      title: 'Код, дизайн і деталі',
      subtitle: 'Фулстак-розробниця · UI/UX',
      text: 'Я створюю сучасні та інтуїтивні вебсайти й застосунки з акцентом на дизайн і користувацький досвід. Мені подобається працювати з анімаціями, деталями та логікою інтерфейсів, а також будувати серверну частину й бази даних. Окрім сайтів, роблю інтерактивні проєкти та браузерні ігри.',
      exp1title: 'Розробка вебзастосунків',
      exp1text: 'Адаптивні сайти, інтерактивні інтерфейси й анімації, браузерні ігри на JavaScript, серверна частина на Node.js і NestJS.',
      exp2title: 'UI/UX дизайн',
      exp2text: 'Продумана структура, зручна навігація та сучасний вигляд сайтів. Макети в Figma.'
    },
    stack: {
      label: 'Стек',
      title: 'Інтерфейс, сервер і бази даних в одній зв’язці',
      frontend: 'Фронтенд', backend: 'Бекенд', db: 'Бази даних', tools: 'Інструменти та дизайн'
    },
    projects: {
      label: 'Проєкт',
      open: 'Відкрити сайт',
      p1: 'AI-сервіс, що пише ділові листи за кілька секунд: обираєте тему, тон і довжину.',
      p2: 'Інтерактивний інтерфейс із плавним рухом і чистим дизайном.',
      p3: 'Застосунок погоди з картою та прогнозом.',
      p4: 'Fullstack-застосунок для обліку часу: авторизація користувачів, керування задачами, таймер і детальні звіти з експортом у CSV.',
      p5: 'Застосунок для пошуку фільмів.',
      p6: 'Лендінг для агенції з performance-медіабаїнгу: вертикалі трафіку, джерела реклами, партнери та зрозумілі заклики до дії.'
    },
    navigator: {
      label: 'Асистент', pill: 'Демо',
      title: 'Запитайте, і камера перелетить',
      inputLabel: 'Команда асистенту',
      placeholder: 'наприклад: покажи Time Tracker',
      send: 'Надіслати',
      who: 'асистент',
      note: 'Це простий помічник за правилами: він розпізнає ключові слова й переносить камеру до потрібного розділу.',
      intro: 'Привіт! Я керую камерою. Запитайте про проєкти, стек або контакти.',
      chips: { p1: 'MailCraft', p4: 'Time Tracker', p3: 'Погода', stack: 'Стек', contact: 'Контакти' },
      replies: {
        p1: 'Лечу до MailCraft AI. Це сервіс на Next.js із авторизацією через Supabase, листи пише Claude.',
        p2: 'Показую UI Experience: інтерактивний інтерфейс на JavaScript і GSAP.',
        p3: 'Лечу до Weather App: React, Leaflet і прогноз погоди на карті.',
        p4: 'Показую Time Tracker: NestJS, React і PostgreSQL, з таймером і звітами в CSV.',
        p5: 'Лечу до Movie App: пошук фільмів на Vue та Vite.',
        p6: 'Показую MediaBuy Landing: лендінг для агенції з медіабаїнгу.',
        stack: 'Повертаюсь до стеку: фронтенд, бекенд і бази даних.',
        contact: 'Лечу до виходу. Там усі контакти.',
        hello: 'Спробуйте: «покажи Time Tracker», «який стек», «контакти» або «проєкт 3».',
        unknown: 'Не зрозуміла. Запитайте про проєкти, стек або контакти.'
      }
    },
    contact: {
      label: 'Контакти', pill: 'Відкрита до роботи',
      title: 'Давайте працювати разом',
      text: 'Готова до фрилансу, стажування або повної зайнятості. Якщо вам потрібен сайт, вебзастосунок або просто хочете співпрацювати, напишіть мені.',
      name: 'Ваше ім’я', email: 'Ваш email', message: 'Розкажіть про проєкт', send: 'Написати листа',
      formNote: 'Кнопка відкриє вашу поштову програму з готовим листом.',
      location: 'Локація', city: 'Одеса, Україна'
    },
    footer: { rights: '© 2026 Alina Dev. Усі права захищені.', built: 'Сцена: Three.js · Анімація: GSAP' }
  },

  en: {
    title: 'Alina // dev — full-stack developer',
    description: 'Alina’s portfolio: front-end, back-end and full-stack projects built with React, Vue, Next.js, Node.js and NestJS.',
    logo: 'Alina<span>//</span>dev',
    skip: 'Skip to content',
    loader: 'Loading scene',
    nav: { about: 'About', stack: 'Stack', projects: 'Projects', navigator: 'assistant', contact: 'Contact' },
    hud: {
      unit: 'm', start: 'Start', about: 'About', stack: 'Stack', navigator: 'assistant', contact: 'Contact',
      fxOn: 'FX on', fxOff: 'FX off', sections: 'Sections', lang: 'Language',
      menuOpen: 'Open menu', menuClose: 'Close menu'
    },
    tags: { about: '// ABOUT', stack: '// STACK', navigator: '// ASSISTANT', contact: '// EXIT' },
    hero: {
      eyebrow: 'Frontend · Backend · Full-stack',
      title: 'I build web apps <em>from interface to server</em>',
      lead: 'I’m Alina, a full-stack developer from Odesa. I make responsive interfaces with React, Vue and Next.js, and the server side with Node.js and NestJS on top of PostgreSQL and MongoDB. Scroll down: the camera flies through the grid to every project.',
      ctaProjects: 'View projects',
      ctaCv: 'Download CV (Ukrainian)', ctaContact: 'Contact me',
      hint: 'Scroll down to keep flying'
    },
    about: {
      label: 'About',
      photoAlt: 'My workspace',
      title: 'Code, design and details',
      subtitle: 'Full-stack developer · UI/UX',
      text: 'I build modern, intuitive websites and web apps with a focus on design and user experience. I enjoy animations, small details and interface logic, as well as building the server side and databases. Besides websites, I make interactive projects and browser games.',
      exp1title: 'Web application development',
      exp1text: 'Responsive websites, interactive interfaces and animations, browser games in JavaScript, and a server side built with Node.js and NestJS.',
      exp2title: 'UI/UX design',
      exp2text: 'Well-structured layouts, intuitive navigation and a modern look. Mockups in Figma.'
    },
    stack: {
      label: 'Stack',
      title: 'Interface, server and databases in one pipeline',
      frontend: 'Frontend', backend: 'Backend', db: 'Databases', tools: 'Tools & design'
    },
    projects: {
      label: 'Project',
      open: 'Open site',
      p1: 'An AI service that writes business emails in seconds: pick the topic, tone and length.',
      p2: 'An interactive interface with smooth motion and clean design.',
      p3: 'A weather app with a map and a forecast.',
      p4: 'A full-stack time tracking app with user authentication, task management, a timer and detailed reports with CSV export.',
      p5: 'A movie search app.',
      p6: 'A landing page for a performance media buying agency: traffic verticals, ad sources, partners and clear calls to action.'
    },
    navigator: {
      label: 'ASSISTANT', pill: 'Demo',
      title: 'Ask, and the camera will fly there',
      inputLabel: 'Command for the navigator',
      placeholder: 'for example: show Time Tracker',
      send: 'Send',
      who: 'assistant',
      note: 'A simple rule-based helper: it recognises keywords and moves the camera to the right section.',
      intro: 'Hi! I control the camera. Ask about projects, the stack or contacts.',
      chips: { p1: 'MailCraft', p4: 'Time Tracker', p3: 'Weather', stack: 'Stack', contact: 'Contact' },
      replies: {
        p1: 'Flying to MailCraft AI. It’s a Next.js service with Supabase auth, and Claude writes the emails.',
        p2: 'Showing UI Experience: an interactive interface built with JavaScript and GSAP.',
        p3: 'Flying to Weather App: React, Leaflet and a forecast on a map.',
        p4: 'Showing Time Tracker: NestJS, React and PostgreSQL, with a timer and CSV reports.',
        p5: 'Flying to Movie App: movie search built with Vue and Vite.',
        p6: 'Showing MediaBuy Landing: a landing page for a media buying agency.',
        stack: 'Going back to the stack: front-end, back-end and databases.',
        contact: 'Flying to the exit. All contacts are there.',
        hello: 'Try: “show Time Tracker”, “what’s the stack”, “contacts” or “project 3”.',
        unknown: 'I didn’t get that. Ask about projects, the stack or contacts.'
      }
    },
    contact: {
      label: 'Contact', pill: 'Open to work',
      title: 'Let’s work together',
      text: 'Open to freelance projects, internships and full-time roles. If you need a website, a web app, or just want to collaborate, drop me a message.',
      name: 'Your name', email: 'Your email', message: 'Tell me about your project', send: 'Write an email',
      formNote: 'The button opens your email app with a ready-made message.',
      location: 'Location', city: 'Odesa, Ukraine'
    },
    footer: { rights: '© 2026 Alina Dev. All rights reserved.', built: 'Scene: Three.js · Animation: GSAP' }
  }
};

var lang = 'uk';
try {
  var saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'uk' || saved === 'en') lang = saved;
} catch (e) { /* сховище недоступне, лишаємо українську */ }

/* get('hero.title') -> рядок поточною мовою */
function get(path, l){
  var node = DICT[l || lang], parts = path.split('.');
  for (var i = 0; i < parts.length; i++){ if (node == null) return ''; node = node[parts[i]]; }
  return node == null ? '' : node;
}

/* Проходить по елементах з data-i18n* і підставляє текст */
function apply(scope){
  scope = scope || document;
  document.documentElement.lang = lang;
  document.title = get('title');
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', get('description'));

  scope.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = get(el.getAttribute('data-i18n')); });
  scope.querySelectorAll('[data-i18n-html]').forEach(function(el){ el.innerHTML = get(el.getAttribute('data-i18n-html')); });
  scope.querySelectorAll('[data-i18n-name]').forEach(function(el){ el.setAttribute('data-name', get(el.getAttribute('data-i18n-name'))); });
  scope.querySelectorAll('[data-i18n-tag]').forEach(function(el){ el.setAttribute('data-tag', get(el.getAttribute('data-i18n-tag'))); });
  /* формат: data-i18n-attr="placeholder:navigator.placeholder;aria-label:hud.lang" */
  scope.querySelectorAll('[data-i18n-attr]').forEach(function(el){
    el.getAttribute('data-i18n-attr').split(';').forEach(function(pair){
      var p = pair.split(':'); if (p.length === 2) el.setAttribute(p[0].trim(), get(p[1].trim()));
    });
  });
  document.querySelectorAll('[data-lang]').forEach(function(b){
    b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
  });
}

function setLang(l){
  if (!DICT[l] || l === lang) return false;
  lang = l;
  try { localStorage.setItem(STORAGE_KEY, l); } catch (e) {}
  apply();
  return true;
}

window.I18N = { get: get, apply: apply, setLang: setLang, getLang: function(){ return lang; } };
})();
export {};
