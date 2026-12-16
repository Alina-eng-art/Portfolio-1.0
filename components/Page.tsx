import Projects from './Projects';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function Page() {
  return (
    <>
<a className="skip" href="#main" data-i18n="skip">Перейти до змісту</a>
<div id="loader" role="status"><div className="ld"><span data-i18n="loader">Завантаження сцени</span><b></b></div></div>

<canvas id="gl" aria-hidden="true"></canvas>
<div className="vig" aria-hidden="true"></div>
<div id="tags" aria-hidden="true"></div>

<header className="hud" id="hud">
  <a className="logo" href="#hero" data-i18n-html="logo">Аліна<span>//</span>dev</a>

  <nav className="nav" id="menu" data-i18n-attr="aria-label:hud.sections" aria-label="Розділи">
    <a href="#about" data-i18n="nav.about">Про мене</a>
    <a href="#stack" data-i18n="nav.stack">Стек</a>
    <a href="#p1" data-i18n="nav.projects">Проєкти</a>
    <a href="#navigator" data-i18n="nav.navigator">Навігатор</a>
    <a href="#contact" data-i18n="nav.contact">Контакти</a>
    <button className="fx js-fx menu-fx" type="button" aria-pressed="true">FX вкл</button>
  </nav>

  <div className="tools">
    <div className="read" aria-hidden="true"><span className="zl">Z</span><b id="rz">0000</b><span className="zl" data-i18n="hud.unit">м</span><i id="rs">Вхід</i></div>
    <div className="lang" role="group" data-i18n-attr="aria-label:hud.lang" aria-label="Мова">
      <button type="button" data-lang="uk" aria-pressed="true">UA</button>
      <button type="button" data-lang="en" aria-pressed="false">EN</button>
    </div>
    <button className="fx js-fx desk-fx" type="button" aria-pressed="true">FX вкл</button>
    <button className="burger" id="burger" type="button" aria-controls="menu" aria-expanded="false" data-i18n-attr="aria-label:hud.menuOpen" aria-label="Відкрити меню"><span></span><span></span><span></span></button>
  </div>
</header>
<div className="rail" aria-hidden="true"><b id="rbar"></b></div>

<main id="main" tabIndex={-1}>

  <section className="sec hero l" id="hero" data-i18n-name="hud.start" data-name="Вхід">
    <div className="hero-in">
      <p className="eyebrow" data-i18n="hero.eyebrow">Frontend · Backend · Full-stack</p>
      <h1 className="glitch" data-i18n-html="hero.title">Створюю вебзастосунки <em>від інтерфейсу до сервера</em></h1>
      <p className="lead" data-i18n="hero.lead"></p>
      <div className="cta">
        <a className="btn hot" href="#p1" data-i18n="hero.ctaProjects">Дивитись проєкти</a>
        <a className="btn" href="#contact" data-i18n="hero.ctaContact">Написати мені</a>
        <a className="btn" href={`${base}/resume.pdf`} download="Alina-Martynovska-CV.pdf" data-i18n="hero.ctaCv">Завантажити резюме</a>
      </div>
      <p className="hint" data-i18n="hero.hint"></p>
    </div>
  </section>

  <section className="sec r" id="about" data-i18n-name="hud.about" data-i18n-tag="tags.about" data-name="Про мене" data-node="cyl" data-tag="// ПРО МЕНЕ">
    <div className="card">
      <p className="idx"><span data-i18n="about.label">Про мене</span></p>
      
      <h2 data-i18n="about.title">Код, дизайн і деталі</h2>
      <p className="about-sub" data-i18n="about.subtitle"></p>
      <p data-i18n="about.text"></p>
      <ul className="exp">
        <li><h3 data-i18n="about.exp1title"></h3><p data-i18n="about.exp1text"></p></li>
        <li><h3 data-i18n="about.exp2title"></h3><p data-i18n="about.exp2text"></p></li>
      </ul>
    </div>
  </section>

  <section className="sec l" id="stack" data-i18n-name="hud.stack" data-i18n-tag="tags.stack" data-name="Стек" data-node="oct" data-tag="// СТЕК">
    <div className="card">
      <p className="idx"><span data-i18n="stack.label">Стек</span></p>
      <h2 data-i18n="stack.title">Інтерфейс, сервер і бази даних в одній зв’язці</h2>
      <div className="grp"><h3 data-i18n="stack.frontend">Фронтенд</h3><ul className="chips"><li>HTML5</li><li>CSS3</li><li>JavaScript</li><li>TypeScript</li><li>React</li><li>Next.js</li><li>Vue</li><li>Tailwind CSS</li><li>Vite</li><li>GSAP</li><li>Three.js</li><li>Leaflet</li></ul></div>
      <div className="grp"><h3 data-i18n="stack.backend">Бекенд</h3><ul className="chips"><li>Node.js</li><li>Express</li><li>NestJS</li><li>REST API</li><li>Firebase</li><li>Supabase</li></ul></div>
      <div className="grp"><h3 data-i18n="stack.db">Бази даних</h3><ul className="chips"><li>PostgreSQL</li><li>MongoDB</li></ul></div>
      <div className="grp"><h3 data-i18n="stack.tools">Інструменти та дизайн</h3><ul className="chips"><li>Git</li><li>GitHub</li><li>VS Code</li><li>Figma</li><li>UI/UX</li></ul></div>
    </div>
  </section>

  <Projects />

  <section className="sec l" id="navigator" data-i18n-name="hud.navigator" data-i18n-tag="tags.navigator" data-name="Навігатор" data-node="tor" data-tag="// НАВІГАТОР">
    <div className="card">
      <p className="idx"><span data-i18n="navigator.label">Навігатор</span><span className="pill" data-i18n="navigator.pill">Демо</span></p>
      <h2 data-i18n="navigator.title">Запитайте, і камера перелетить</h2>
      <div className="term" id="log" role="log" aria-live="polite"></div>
      <form className="qf" id="qf" autoComplete="off">
        <label className="sr" htmlFor="q" data-i18n="navigator.inputLabel">Команда навігатору</label>
        <input id="q" type="text" data-i18n-attr="placeholder:navigator.placeholder" placeholder="наприклад: покажи Time Tracker" />
        <button type="submit" data-i18n="navigator.send">Надіслати</button>
      </form>
      <ul className="chips qchips" id="qchips"></ul>
      <p className="dim" data-i18n="navigator.note"></p>
    </div>
  </section>

  <section className="sec r contact" id="contact" data-i18n-name="hud.contact" data-i18n-tag="tags.contact" data-name="Контакти" data-node="gate" data-tag="// ВИХІД">
    <div className="card">
      <p className="idx"><span data-i18n="contact.label">Контакти</span><span className="pill" data-i18n="contact.pill">Відкрита до роботи</span></p>
      <h2 data-i18n="contact.title">Давайте працювати разом</h2>
      <p data-i18n="contact.text"></p>

      <form className="cform" id="cform" autoComplete="on">
        <label className="sr" htmlFor="cf-name" data-i18n="contact.name">Ваше ім’я</label>
        <input id="cf-name" name="name" type="text" required data-i18n-attr="placeholder:contact.name" placeholder="Ваше ім’я" />
        <label className="sr" htmlFor="cf-email" data-i18n="contact.email">Ваш email</label>
        <input id="cf-email" name="email" type="email" required data-i18n-attr="placeholder:contact.email" placeholder="Ваш email" />
        <label className="sr" htmlFor="cf-msg" data-i18n="contact.message">Розкажіть про проєкт</label>
        <textarea id="cf-msg" name="message" required data-i18n-attr="placeholder:contact.message" placeholder="Розкажіть про проєкт"></textarea>
        <button className="btn hot" type="submit" data-i18n="contact.send">Написати листа</button>
        <p className="dim" data-i18n="contact.formNote"></p>
      </form>

      <a className="btn" href={`${base}/resume.pdf`} download="Alina-Martynovska-CV.pdf" data-i18n="hero.ctaCv">Завантажити резюме</a>

      <dl className="rows">
        <div><dt>Email</dt><dd><a href="mailto:martynovskaaalina93@gmail.com">martynovskaaalina93@gmail.com</a></dd></div>
        <div><dt>Telegram</dt><dd><a href="https://t.me/alinaigrn" target="_blank" rel="noopener noreferrer">@alinaigrn</a></dd></div>
        <div><dt>GitHub</dt><dd><a href="https://github.com/Alina-eng-art" target="_blank" rel="noopener noreferrer">github.com/Alina-eng-art</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/alinaigrn/" target="_blank" rel="noopener noreferrer">in/alinaigrn</a></dd></div>
        <div><dt>Instagram</dt><dd><a href="https://instagram.com/alina.igrn" target="_blank" rel="noopener noreferrer">@alina.igrn</a></dd></div>
        <div><dt data-i18n="contact.location">Локація</dt><dd data-i18n="contact.city">Одеса, Україна</dd></div>
      </dl>
    </div>
  </section>
</main>

<footer>
  <span data-i18n="footer.rights">© 2026 Alina Dev. Усі права захищені.</span>
  <span data-i18n="footer.built">Сцена: Three.js · Анімація: GSAP</span>
</footer>

    </>
  );
}
