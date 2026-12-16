/* Точка входу: порядок запуску модулів */
(function(){
'use strict';

/* 1. будуємо секції проєктів, 2. підставляємо тексти, 3. запускаємо сцену та інтерфейс */
I18N.apply();
Scene.init();
Helper.init();
Contact.init();

Menu.init(function onLangChange(){
  /* мова змінилась: оновлюємо тексти, підписи, помічника і розкладку сцени */
  Scene.refreshLang();
  Helper.refreshLang();
});

/* прибираємо екран завантаження, коли все готове (але не пізніше ніж за 4 с) */
function hideLoader(){ var l = document.getElementById('loader'); if (l) l.classList.add('done'); }
if (document.readyState === 'complete') setTimeout(hideLoader, 300);
else addEventListener('load', function(){ setTimeout(hideLoader, 300); });
setTimeout(hideLoader, 4000);
})();
export {};
