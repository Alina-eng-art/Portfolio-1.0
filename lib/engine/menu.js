/* Бургер-меню, перемикач мови та плавні переходи по якорях */
(function(){
'use strict';

var hud, burger;

function setMenu(open){
  hud.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', I18N.get(open ? 'hud.menuClose' : 'hud.menuOpen'));
}

function init(onLangChange){
  hud = document.getElementById('hud');
  burger = document.getElementById('burger');

  burger.addEventListener('click', function(){ setMenu(!hud.classList.contains('menu-open')); });

  /* закриття: Escape, клік поза меню, збільшення вікна */
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function(e){ if (!hud.contains(e.target)) setMenu(false); });
  matchMedia('(min-width: 901px)').addEventListener('change', function(m){ if (m.matches) setMenu(false); });

  /* плавний політ до секції по якірних посиланнях */
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (document.getElementById(id)){ e.preventDefault(); setMenu(false); Scene.flyTo(id); }
  });

  /* перемикач мови */
  document.querySelectorAll('[data-lang]').forEach(function(b){
    b.addEventListener('click', function(){
      if (I18N.setLang(b.getAttribute('data-lang'))){
        setMenu(false);
        onLangChange();
      }
    });
  });
}

window.Menu = { init: init };
})();
export {};
