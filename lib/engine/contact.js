/* Форма зв'язку без сервера: збирає повідомлення і відкриває прямий чат у Telegram */
(function(){
'use strict';

var TG_USERNAME = 'alinaigrn';

function init(){
  var form = document.getElementById('cform');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var msg = form.elements.message.value.trim();

    var isUk = typeof I18N !== 'undefined' && I18N.getLang() === 'uk';
    var header = isUk ? 'Повідомлення з портфоліо' : 'Portfolio message';
    var text = header + '\n\n' + msg + '\n\n— ' + name + (email ? ' (' + email + ')' : '');

    var url = 'https://t.me/' + TG_USERNAME + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

window.Contact = { init: init };
})();
export {};