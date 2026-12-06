/* ============================================================
   Bisakal Tomiris — Portfolio
   Vanilla JS: trilingual i18n (kk/ru/en), theme, mobile menu,
   scroll reveal, contact form validation.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- i18n dictionary ---------------- */
  var I18N = {
    en: {
      'brand': 'Bisakal Tomiris',
      'a11y.skip': 'Skip to content',
      'nav.education': 'Education',
      'nav.subjects': 'Coursework',
      'nav.activities': 'Activities',
      'nav.projects': 'Projects',
      'nav.plans': 'Future Plans',
      'nav.contact': 'Contact',
      'theme.aria': 'Toggle dark mode',
      'menu.aria': 'Open menu',
      'hero.greeting': 'Hi, I\u2019m',
      'hero.name': 'Bisakal Tomiris',
      'hero.intro': 'Information Systems & Software Engineering student at KBTU (Almaty), content creator, and student volunteer lead passionate about full-stack development, AR/VR, and digital media.',
      'hero.cta1': 'View projects',
      'hero.cta2': 'Get in touch',
      'hero.based': 'Almaty, Kazakhstan',
      'hero.avatarAlt': 'Portrait avatar of Bisakal Tomiris',
      'education.title': 'Education',
      'education.kbtu.school': 'Kazakh-British Technical University (KBTU), Almaty',
      'education.kbtu.degree': 'BSc in Information Systems / Software Engineering',
      'education.daryn.school': 'Daryn Specialized School, Shymkent',
      'education.daryn.degree': 'Secondary Education',
      'subjects.title': 'Completed Subjects',
      'subjects.s1.title': 'Object-Oriented Programming',
      'subjects.s1.desc': 'Java, UML architecture and classic design patterns \u2014 from theory to console applications.',
      'subjects.s2.title': 'Web Development',
      'subjects.s2.desc': 'Angular, TypeScript, Django, PostgreSQL and REST APIs \u2014 building full-stack web applications.',
      'subjects.s3.title': 'Computer Networks & Cybersecurity',
      'subjects.s3.desc': 'Wireshark, Linux CLI, Cisco Packet Tracer and OWASP basics.',
      'subjects.s4.title': 'AR/VR Development',
      'subjects.s4.desc': 'Unity, AR Foundation and the Universal Render Pipeline \u2014 interactive scenes and prototypes.',
      'activities.title': 'Extracurricular Activities & Achievements',
      'activities.a1.title': 'PR & SMM Manager \u2014 KBTU Charity Volunteers',
      'activities.a1.desc': 'Leading PR and social media for a student charity organization at KBTU: organizing charity drives and campus events such as Jana Tolqyn.',
      'activities.a2.title': 'Content Creator \u2014 Tarmaqtar & Tarmaqtar Kids',
      'activities.a2.desc': 'Creating visual design in Figma, video storytelling and audio poetry for the Kazakh publishing brand Tarmaqtar.',
      'activities.a3.title': 'Languages & Poetry',
      'activities.a3.desc': 'Learning Korean (Sejong Korean 1) and writing original poetry in Kazakh and Russian.',
      'projects.title': 'Projects',
      'projects.p1.desc': 'Full-stack shared family calendar and memory-sharing web app.',
      'projects.p2.title': 'Smart Campus Room Availability Checker',
      'projects.p2.desc': 'Campus classroom tracking web application.',
      'projects.p3.title': 'OOP University Management System',
      'projects.p3.desc': 'Java console-based, research-oriented university management system.',
      'projects.p4.title': 'Mobile AR/VR Interactive Scenes',
      'projects.p4.desc': 'Unity AR Foundation and VR UI prototypes.',
      'projects.github': 'View on GitHub',
      'plans.title': 'Future Plans',
      'plans.text': 'To graduate from KBTU with strong software engineering and product design skills, build impactful edtech and creative tech products in Kazakhstan, and grow as a full-stack and AI-integrated developer.',
      'contact.title': 'Contact',
      'contact.subtitle': 'Have a question or an opportunity to discuss? Send me a message.',
      'contact.github': 'github.com/Bisakal-Tomiris',
      'contact.name': 'Your name',
      'contact.namePh': 'Your name',
      'contact.email': 'Email',
      'contact.emailPh': 'you@example.com',
      'contact.message': 'Message',
      'contact.messagePh': 'Message',
      'contact.send': 'Send message',
      'contact.success': 'Thank you! Your message has been validated and prepared to send. (Demo form \u2014 no data is stored.)',
      'contact.errName': 'Please enter your name (at least 2 characters).',
      'contact.errEmail': 'Please enter a valid email address.',
      'contact.errMessage': 'Please enter a message (at least 10 characters).',
      'privacy.title': 'Privacy Statement',
      'privacy.text': 'This website does not collect, sell, or store any personal visitor data on external servers. No tracking cookies are used, and the contact form runs entirely in your browser. Only public academic and project details are shared on this page.',
      'footer.text': '\u00a9 2026 Bisakal Tomiris. Built with plain HTML, CSS and JavaScript.'
    },
    ru: {
      'brand': 'Бисакал Томирис',
      'a11y.skip': 'Перейти к содержимому',
      'nav.education': 'Образование',
      'nav.subjects': 'Дисциплины',
      'nav.activities': 'Активности',
      'nav.projects': 'Проекты',
      'nav.plans': 'Планы',
      'nav.contact': 'Контакты',
      'theme.aria': 'Переключить тёмную тему',
      'menu.aria': 'Открыть меню',
      'hero.greeting': 'Привет, я',
      'hero.name': 'Бисакал Томирис',
      'hero.intro': 'Студентка специальности «Информационные системы и программная инженерия» в КАЗНТУ (KBTU, Алматы), создатель контента и лид студенческого волонтёрского движения. Увлекаюсь full-stack разработкой, AR/VR и цифровыми медиа.',
      'hero.cta1': 'Мои проекты',
      'hero.cta2': 'Связаться',
      'hero.based': 'Алматы, Казахстан',
      'hero.avatarAlt': 'Портретный аватар Бисакал Томирис',
      'education.title': 'Образование',
      'education.kbtu.school': 'Казахстанско-Британский технический университет (KBTU), Алматы',
      'education.kbtu.degree': 'Бакалавриат: «Информационные системы / Программная инженерия»',
      'education.daryn.school': 'Специализированная школа «Дарын», Шымкент',
      'education.daryn.degree': 'Среднее образование',
      'subjects.title': 'Изученные дисциплины',
      'subjects.s1.title': 'Объектно-ориентированное программирование',
      'subjects.s1.desc': 'Java, UML-архитектура и классические шаблоны проектирования — от теории до консольных приложений.',
      'subjects.s2.title': 'Веб-разработка',
      'subjects.s2.desc': 'Angular, TypeScript, Django, PostgreSQL и REST API — разработка full-stack веб-приложений.',
      'subjects.s3.title': 'Компьютерные сети и кибербезопасность',
      'subjects.s3.desc': 'Wireshark, Linux CLI, Cisco Packet Tracer и основы OWASP.',
      'subjects.s4.title': 'Разработка AR/VR',
      'subjects.s4.desc': 'Unity, AR Foundation и Universal Render Pipeline — интерактивные сцены и прототипы.',
      'activities.title': 'Внеучебная деятельность и достижения',
      'activities.a1.title': 'PR и SMM менеджер — благотворительный волонтёрский клуб KBTU',
      'activities.a1.desc': 'Руковожу PR и соцсетями студенческой благотворительной организации KBTU: организация благотворительных акций и мероприятий кампуса, таких как Jana Tolqyn.',
      'activities.a2.title': 'Создатель контента — Tarmaqtar & Tarmaqtar Kids',
      'activities.a2.desc': 'Визуальный дизайн в Figma, видеосторителлинг и аудиопоэзия для казахстанского издательского бренда Tarmaqtar.',
      'activities.a3.title': 'Языки и поэзия',
      'activities.a3.desc': 'Изучаю корейский язык (Sejong Korean 1) и пишу оригинальные стихи на казахском и русском языках.',
      'projects.title': 'Проекты',
      'projects.p1.desc': 'Full-stack веб-приложение — общий семейный календарь и обмен воспоминаниями.',
      'projects.p2.title': 'Умный проверщик доступности аудиторий кампуса',
      'projects.p2.desc': 'Веб-приложение для отслеживания занятости учебных аудиторий кампуса.',
      'projects.p3.title': 'Университетская система управления (ООП)',
      'projects.p3.desc': 'Консольная система управления университетом на Java, исследовательский проект.',
      'projects.p4.title': 'Мобильные интерактивные AR/VR сцены',
      'projects.p4.desc': 'Прототипы на Unity AR Foundation и VR-интерфейсы.',
      'projects.github': 'Смотреть на GitHub',
      'plans.title': 'Планы на будущее',
      'plans.text': 'Окончить KBTU с сильными навыками программной инженерии и продуктового дизайна, создавать полезные edtech и креативные технологические продукты в Казахстане и расти как full-stack разработчик с интеграцией ИИ.',
      'contact.title': 'Контакты',
      'contact.subtitle': 'Есть вопрос или предложение? Отправьте мне сообщение.',
      'contact.github': 'github.com/Bisakal-Tomiris',
      'contact.name': 'Ваше имя',
      'contact.namePh': 'Ваше имя',
      'contact.email': 'Электронная почта',
      'contact.emailPh': 'you@example.com',
      'contact.message': 'Сообщение',
      'contact.messagePh': 'Сообщение',
      'contact.send': 'Отправить сообщение',
      'contact.success': 'Спасибо! Ваше сообщение проверено и подготовлено к отправке. (Демо-форма — данные не сохраняются.)',
      'contact.errName': 'Пожалуйста, введите имя (минимум 2 символа).',
      'contact.errEmail': 'Пожалуйста, введите корректный адрес электронной почты.',
      'contact.errMessage': 'Пожалуйста, введите сообщение (минимум 10 символов).',
      'privacy.title': 'Заявление о конфиденциальности',
      'privacy.text': 'Этот сайт не собирает, не продаёт и не хранит персональные данные посетителей на внешних серверах. Файлы cookie отслеживания не используются, контактная форма работает полностью в вашем браузере. На странице публикуются только публичные учебные и проектные данные.',
      'footer.text': '© 2026 Бисакал Томирис. Создано на чистом HTML, CSS и JavaScript.'
    },
    kk: {
      'brand': 'Бисакал Томирис',
      'a11y.skip': 'Мазмұнға өту',
      'nav.education': 'Білім',
      'nav.subjects': 'Пәндер',
      'nav.activities': 'Жетістіктер',
      'nav.projects': 'Жобалар',
      'nav.plans': 'Жоспарлар',
      'nav.contact': 'Байланыс',
      'theme.aria': 'Қараңғы режимді ауыстыру',
      'menu.aria': 'Мәзірді ашу',
      'hero.greeting': 'Сәлеметсіз бе, мен',
      'hero.name': 'Бисакал Томирис',
      'hero.intro': 'KBTU (Алматы) «Ақпараттық жүйелер және бағдарламалық инженерия» мамандығының студенті, контент жасаушы және студенттік волонтёрлік жетекшісі. Full-stack әзірлеу, AR/VR және цифрлық медиаға қызығушылықпен айналысамын.',
      'hero.cta1': 'Жобаларды көру',
      'hero.cta2': 'Байланысу',
      'hero.based': 'Алматы, Қазақстан',
      'hero.avatarAlt': 'Бисакал Томиристің портреттік аватары',
      'education.title': 'Білім',
      'education.kbtu.school': 'Қазақ-Британ техникалық университеті (KBTU), Алматы',
      'education.kbtu.degree': 'Бакалавриат: «Ақпараттық жүйелер / Бағдарламалық инженерия»',
      'education.daryn.school': '«Дарын» арнайы мектебі, Шымкент',
      'education.daryn.degree': 'Орта білім',
      'subjects.title': 'Оқылған пәндер',
      'subjects.s1.title': 'Объектіге бағытталған бағдарламалау',
      'subjects.s1.desc': 'Java, UML архитектурасы және классикалық жобалау үлгілері — теориядан консольдік қосымшаларға дейін.',
      'subjects.s2.title': 'Веб-әзірлеу',
      'subjects.s2.desc': 'Angular, TypeScript, Django, PostgreSQL және REST API — full-stack веб-қосымшаларды жасау.',
      'subjects.s3.title': 'Компьютерлік желілер және киберқауіпсіздік',
      'subjects.s3.desc': 'Wireshark, Linux CLI, Cisco Packet Tracer және OWASP негіздері.',
      'subjects.s4.title': 'AR/VR әзірлеу',
      'subjects.s4.desc': 'Unity, AR Foundation және Universal Render Pipeline — интерактивті сценалар мен прототиптер.',
      'activities.title': 'Сабақтан тыс қызмет және жетістіктер',
      'activities.a1.title': 'PR және SMM менеджер — KBTU қайырымдылық волонтёр ұйымы',
      'activities.a1.desc': 'KBTU студенттік қайырымдылық ұйымының PR және әлеуметтік желілерін басқарамын: қайырымдылық акциялары мен Jana Tolqyn сияқты кампус іс-шараларын ұйымдастыру.',
      'activities.a2.title': 'Контент жасаушы — Tarmaqtar & Tarmaqtar Kids',
      'activities.a2.desc': 'Қазақстандық Tarmaqtar баспа бренді үшін Figma-да визуалды дизайн, видеосторителлинг және аудио поэзия жасау.',
      'activities.a3.title': 'Тілдер және поэзия',
      'activities.a3.desc': 'Корей тілін үйренемін (Sejong Korean 1) және қазақ пен орыс тілдерінде түпнұсқа өлеңдер жазамын.',
      'projects.title': 'Жобалар',
      'projects.p1.desc': 'Full-stack веб-қосымша — ортақ отбасылық күнтізбе және естеліктермен бөлісу.',
      'projects.p2.title': 'Кампус аудиторияларының бос уақытын тексеру жүйесі',
      'projects.p2.desc': 'Кампус оқу аудиторияларының бос екенін бақылайтын веб-қосымша.',
      'projects.p3.title': 'ООП университетті басқару жүйесі',
      'projects.p3.desc': 'Java негізіндегі консольдік, зерттеушілік бағыттағы университетті басқару жүйесі.',
      'projects.p4.title': 'Мобильді AR/VR интерактивті сценалар',
      'projects.p4.desc': 'Unity AR Foundation және VR интерфейс прототиптері.',
      'projects.github': 'GitHub-та көру',
      'plans.title': 'Болашақ жоспарлар',
      'plans.text': 'KBTU-ды бағдарламалық инженерия және өнім дизайны бойынша мықты біліммен аяқтап, Қазақстанда ықпалды edtech және креативті технологиялық өнімдер жасап, толық стек және ЖИ интеграциялы әзірлеуші болып өсу.',
      'contact.title': 'Байланыс',
      'contact.subtitle': 'Сұрағыңыз немесе ұсынысыз бар ма? Маған хабарласыңыз.',
      'contact.github': 'github.com/Bisakal-Tomiris',
      'contact.name': 'Атыңыз',
      'contact.namePh': 'Атыңыз',
      'contact.email': 'Электрондық пошта',
      'contact.emailPh': 'you@example.com',
      'contact.message': 'Хабарлама',
      'contact.messagePh': 'Хабарлама',
      'contact.send': 'Хабарлама жіберу',
      'contact.success': 'Рақмет! Хабарламаңыз тексерілді және жіберуға дайын. (Демо-форма — деректер сақталмайды.)',
      'contact.errName': 'Атыңызды енгізіңіз (кемінде 2 таңба).',
      'contact.errEmail': 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
      'contact.errMessage': 'Хабарламаны енгізіңіз (кемінде 10 таңба).',
      'privacy.title': 'Құпиялық мәлімдемесі',
      'privacy.text': 'Бұл сайт келушілердің жеке деректерін сыртқы серверлерде жинамайды, сатпайды және сақтамайды. Бақылау cookie файлдары қолданылмайды, байланыс формасы толығымен браузерде жұмыс істейді. Бетте тек жария оқу және жоба деректері жарияланады.',
      'footer.text': '© 2026 Бисакал Томирис. Таза HTML, CSS және JavaScript-пен жасалған.'
    }
  };

  var STORAGE_LANG = 'portfolio.lang';
  var STORAGE_THEME = 'portfolio.theme';

  var currentLang = 'en';

  /* ---------------- i18n ---------------- */
  function t(key) {
    var dict = I18N[currentLang] || I18N.en;
    return dict[key] || I18N.en[key] || '';
  }

  function applyTranslations() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var value = t(key);
      if (value) nodes[i].textContent = value;
    }
    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phNodes.length; j++) {
      var phKey = phNodes[j].getAttribute('data-i18n-placeholder');
      var phValue = t(phKey);
      if (phValue) phNodes[j].setAttribute('placeholder', phValue);
    }
    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ariaNodes.length; k++) {
      var ariaKey = ariaNodes[k].getAttribute('data-i18n-aria');
      var ariaValue = t(ariaKey);
      if (ariaValue) ariaNodes[k].setAttribute('aria-label', ariaValue);
    }
    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var m = 0; m < altNodes.length; m++) {
      var altKey = altNodes[m].getAttribute('data-i18n-alt');
      var altValue = t(altKey);
      if (altValue) altNodes[m].setAttribute('alt', altValue);
    }
    document.documentElement.lang = currentLang;
    clearAllErrors();
  }

  function setLang(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    try { localStorage.setItem(STORAGE_LANG, lang); } catch (e) {}
    var buttons = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle('active', buttons[i].getAttribute('data-lang') === lang);
    }
    applyTranslations();
  }

  /* ---------------- Mobile menu ---------------- */
  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function closeMenu() {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', t('menu.aria'));
    }

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.setAttribute('aria-label', isOpen ? t('menu.aria') : t('menu.aria'));
    });

    nav.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') closeMenu();
    });

    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------------- Theme ---------------- */
  function initTheme() {
    var toggle = document.querySelector('.theme-toggle');
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_THEME); } catch (e) {}
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    } else if (prefersDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem(STORAGE_THEME, next); } catch (e) {}
      });
    }
  }

  /* ---------------- Language switcher ---------------- */
  function initLangSwitcher() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_LANG); } catch (e) {}
    var buttons = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var lang = this.getAttribute('data-lang');
        if (lang) setLang(lang);
      });
    }
    setLang(saved && I18N[saved] ? saved : 'en');
  }

  /* ---------------- Scroll reveal ---------------- */
  function initReveal() {
    var cards = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < cards.length; i++) cards[i].classList.add('visible');
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    for (var j = 0; j < cards.length; j++) observer.observe(cards[j]);
  }

  /* ---------------- Contact form ---------------- */
  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function showError(field, key) {
    var error = field.querySelector('.error');
    var input = field.querySelector('input, textarea');
    if (error) { error.textContent = t(key); error.hidden = false; }
    if (input) input.classList.add('invalid');
  }

  function clearError(field) {
    var error = field.querySelector('.error');
    var input = field.querySelector('input, textarea');
    if (error) { error.textContent = ''; error.hidden = true; }
    if (input) input.classList.remove('invalid');
  }

  function clearAllErrors() {
    var fields = document.querySelectorAll('.field');
    for (var i = 0; i < fields.length; i++) clearError(fields[i]);
    var success = document.querySelector('.form-success');
    if (success) success.hidden = true;
  }

  function initForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var nameField = form.querySelector('[data-error="name"]');
    var emailField = form.querySelector('[data-error="email"]');
    var messageField = form.querySelector('[data-error="message"]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearAllErrors();

      var ok = true;
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var message = form.message.value.trim();

      if (name.length < 2) { showError(nameField, 'contact.errName'); ok = false; }
      if (!validEmail(email)) { showError(emailField, 'contact.errEmail'); ok = false; }
      if (message.length < 10) { showError(messageField, 'contact.errMessage'); ok = false; }

      if (ok) {
        form.reset();
        var success = form.querySelector('.form-success');
        if (success) {
          success.textContent = t('contact.success');
          success.hidden = false;
        }
      }
    });

    form.addEventListener('input', function (e) {
      var field = e.target.closest('.field');
      if (field) clearError(field);
    });
  }

  /* ---------------- Boot ---------------- */
  function init() {
    initTheme();
    initLangSwitcher();
    initMenu();
    initReveal();
    initForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
