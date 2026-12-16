/* «Навігатор»: простий помічник за правилами. Розпізнає ключові слова й переносить камеру до розділу. */
(function(){
'use strict';

/* порядок важливий: перше правило, що збіглося, виграє */
var RULES = [
  { id: 'contact', re: /контакт|зв.яз|пошт|e-?mail|телеграм|telegram|github|linkedin|найн|hire|contact|reach|написат/i, go: 'contact' },
  { id: 'p1', re: /mailcraft|мейл|лист|письм|\bmail\b/i, go: 'p1' },
  { id: 'p4', re: /time|tracker|трекер|облік|таймер|nest|fullstack|full-stack|фулстек|бекенд|backend/i, go: 'p4' },
  { id: 'p3', re: /weather|погод|карт|leaflet|\bmap\b/i, go: 'p3' },
  { id: 'p5', re: /movie|film|фільм|кіно|\bvue\b/i, go: 'p5' },
  { id: 'p6', re: /media|buy|landing|лендінг|агенц|мед[іи]а/i, go: 'p6' },
  { id: 'p2', re: /\bui\b|experience|gsap|анімац|animation|інтерфейс/i, go: 'p2' },
  { id: 'stack', re: /стек|навич|технолог|умієш|skill|stack|tech/i, go: 'stack' },
  { id: 'hello', re: /привіт|вітаю|допом|hello|\bhi\b|help/i, go: null }
];

var log, form, input, chips;

function say(text, cls){
  var p = document.createElement('p'); p.className = cls;
  if (cls === 'bot') p.setAttribute('data-who', I18N.get('navigator.who'));
  log.appendChild(p);
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || cls === 'me'){ p.textContent = text; log.scrollTop = log.scrollHeight; return; }
  var i = 0, t = setInterval(function(){ i += 2; p.textContent = text.slice(0, i); log.scrollTop = log.scrollHeight; if (i >= text.length) clearInterval(t); }, 18);
}

function match(q){
  /* «проєкт 3» / «project 3» / просто цифра від 1 до 6 */
  var num = q.match(/(?:проєкт|проект|project)?\s*\b0?([1-6])\b/i);
  if (num) return { id: 'p' + num[1], go: 'p' + num[1] };
  for (var i = 0; i < RULES.length; i++){ if (RULES[i].re.test(q)) return RULES[i]; }
  return null;
}

function ask(q){
  q = (q || '').trim(); if (!q) return;
  say(q, 'me');
  var rule = match(q);
  if (!rule){ say(I18N.get('navigator.replies.unknown'), 'bot'); return; }
  say(I18N.get('navigator.replies.' + rule.id), 'bot');
  if (rule.go) setTimeout(function(){ Scene.flyTo(rule.go); }, 350);
}

/* кнопка-підказка: показує питання, відповідь і летить до розділу з тим самим id */
function askId(id){
  say(I18N.get('navigator.chips.' + id), 'me');
  say(I18N.get('navigator.replies.' + id), 'bot');
  setTimeout(function(){ Scene.flyTo(id); }, 350);
}

/* кнопки-підказки під терміналом (текст береться з поточної мови) */
function renderChips(){
  chips.innerHTML = '';
  ['p1', 'p4', 'p3', 'stack', 'contact'].forEach(function(k){
    var li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.textContent = I18N.get('navigator.chips.' + k);
    b.addEventListener('click', function(){ askId(k); });
    li.appendChild(b); chips.appendChild(li);
  });
}

function refreshLang(){
  renderChips();
  /* перше привітання залишається, мова оновлюється лише в нових повідомленнях */
  var first = log.querySelector('p.intro');
  if (first){ first.textContent = I18N.get('navigator.intro'); first.setAttribute('data-who', I18N.get('navigator.who')); }
}

function init(){
  log = document.getElementById('log'); form = document.getElementById('qf'); input = document.getElementById('q'); chips = document.getElementById('qchips');
  var intro = document.createElement('p'); intro.className = 'bot intro'; intro.setAttribute('data-who', I18N.get('navigator.who')); intro.textContent = I18N.get('navigator.intro'); log.appendChild(intro);
  renderChips();
  form.addEventListener('submit', function(e){ e.preventDefault(); ask(input.value); input.value = ''; });
}

window.Helper = { init: init, refreshLang: refreshLang, askId: askId };
})();
export {};
