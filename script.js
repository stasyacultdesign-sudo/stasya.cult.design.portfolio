'use strict';

const TRANSLATIONS = {
  uk: {
    title: 'Литвиненко Станіслава Лесіївна — Graphic & Communication Designer',
    navAbout: 'ПРО МЕНЕ',
    navCases: 'КЕЙСИ',
    navContacts: 'КОНТАКТИ',
    navWrite: 'НАПИСАТИ',
    heroName: '<span class="hero__name-line">ЛИТВИНЕНКО</span> <span class="hero__name-line">СТАНІСЛАВА ЛЕСІЇВНА</span>',
    heroRole: 'GRAPHIC & COMMUNICATION DESIGNER • ART DIRECTION • PACKAGING',
    ctaCases: 'Дивитись кейси ↓',
    ctaWork: 'Part-time / Проєкти',
    heroStatus: 'Відкрита до part-time · Q1 2027',
    heroQuote:
      'Дизайн – це зрозуміти, як мислить аудиторія, і перекласти це візуально.',
    heroBio:
      'Я графічна дизайнерка з бекграундом у соціології <em>(НаУКМА)</em>. Замість творчого хаосу я вибудовую зрозумілі правила: препарую контекст, тримаю сітку і перекладаю складні сенси у візуал, який не губиться ні в стрічці, ні на полиці.',
    casesHeading: 'Дивіться кейси',
    kafedraMeta: 'SMM DESIGN SYSTEM • ART DIRECTION • 2026',
    kafedraTitle: 'КАФЕДРА СОЦІОЛОГІЇ НаУКМА',
    kafedraDesc:
      'Як перетворити хаотичну університетську сторінку на цілісний медіапродукт із 64+ тис. органічних переглядів – і вивести стиль у друк (сертифікати з тисненням та мерч).',
    kafedraStat1: 'переглядів за 90 днів (+59,6%)',
    kafedraStat2: 'приріст читачів (з 478 до 534)',
    caseMore: 'Детальніше про кейс',
    fsnstMeta: 'ART DIRECTION • DESIGN SYSTEM • SMM STRATEGY • 2026',
    fsnstTitle: '<span class="fsnst__title-accent">ФСНСТ</span> НаУКМА',
    fsnstDesc:
      'Візуальна система з нуля для цілого факультету: Tone of Voice, правила роботи з образами та конструктор у Figma, у якому команда збирає пост за 20-30 хвилин.',
    kontsMeta: 'PACKAGING DESIGN·BRAND IDENTITY·ILLUSTRATION·2026',
    kontsDesc:
      'Концепт пакування натуральних чипсів для Gen Z: контрольований конфлікт крафту й неонового панку щоб пробити «банерну сліпоту» полиць здорового харчування.',
    aboutHeading: 'ДО СПРАВИ',
    aboutP1:
      'Шукаю команду або проєкти формату <strong>part-time</strong>, де цінують системність, живий діалог без канцеляриту й дизайн із характером.',
    aboutP2:
      'Найкраще працюю там, де треба навести лад у хаосі або зробити складне зрозумілим:',
    aboutList:
      '<li><strong>SMM-системи та шаблони у Figma,</strong> які не ламаються в руках команди;</li><li><strong>візуалізація досліджень, даних і текстів</strong> для НГО, EdTech та медіа;</li><li><strong>пакування, мерч і поліграфія</strong> – від концепту до технічної підготовки під друк.</li>',
    aboutP3:
      'Якщо вам потрібна дизайнерка, яка не просто «посуне макет», а розбереться в контексті й збере робочу систему – пишіть.',
    aboutTools: 'Інструменти',
    cvHeading: 'Резюме (PDF)',
    cvUa: 'Завантажити CV (UA)',
    cvEn: 'Download CV (EN)',
    aboutFarewell: 'ДО ЗУСТРІЧі!',
    footerBlogLabel: 'Блог про пакування та візуал:',
    modalClose: 'Закрити кейс',
    modalDiscuss: 'Обговорити проєкт:',
    modalNextCase: 'Наступний кейс →',
    ariaBrandTop: 'Литвиненко Станіслава Лесіївна — на початок',
    ariaMainNav: 'Основна навігація',
    ariaLangSwitch: 'Перемикач мови',
    ariaKafFeed: 'Приклади дописів стрічки Кафедри соціології НаУКМА',
    ariaBananaPeel: 'Відклеїти наліпку банан',
    ariaAboutLike: 'Натисніть, щоб поставити лайк фото',
    ariaBackToTop: 'Повернутися нагору',
    ariaModalNav: 'Навігація кейсом',
    ariaCopyEmail: 'Скопіювати email',
    ariaLightbox: 'Перегляд зображення',
    ariaLightboxClose: 'Закрити зображення',
    emailCopied: 'Скопійовано ✓',
    peelPrefix: 'Відклеїти',

    // Kafedra Case Study Modal
    kafHeroTitle: 'КАФЕДРА СОЦІОЛОГІЇ НаУКМА',
    kafHeroSubtitle: 'редизайн соцмереж та візуальна система',
    kafHeroDesc:
      'Комплексний редизайн, уніфікація візуальної мови та артдирекшн цифрової репрезентації кафедри соціології Києво-Могилянської академії (НаУКМА, 2026), спрямовані на перетворення сторінки на цілісний медіапродукт.',
    kafHeroRole:
      '<strong>Роль:</strong> Head of SMM &amp; Lead Graphic Designer (артдирекшн, конструювання дизайн-системи, верстка ключових каруселей та фінальне редакційне вичитування)',
    kaf01Heading: 'КОНТЕКСТ І ПРОБЛЕМА',
    kaf01P1:
      '<strong>Було:</strong> Попри високу якість самого освітнього продукту, сторінка кафедри не мала єдиної візуальної мови, через що кожен допис створювався ситуативно в хаотичних палітрах, шрифтах і форматах – від випадкових знімків з аудиторій до відверто несумісних шаблонів. Як наслідок, змістовний академічний контент розчинявся в алгоритмічній стрічці й не генерував органічного поширення.',
    kaf01P2:
      '<strong>Задача:</strong> Очолити <em>SMM</em>-команду та, відштовхуючись від наявного візуального імпульсу, «вичистити» його від випадкових нашарувань і перетворити на відтворювану дизайн-систему для структурування освітнього контенту й інституційних новин.',
    kaf01P3:
      '<strong>Мої зони відповідальності:</strong> делегування й розподіл завдань, формалізація правил верстки у Figma, онбординг і навчання нових дизайнерок/-ів, виробництво ключових каруселей та фінальний контроль якості (art direction).',
    kaf02Heading: 'ВІЗУАЛЬНА СИСТЕМА',
    kaf02Desc:
      'Побудувала стиль на контрасті глибокого синього та світлого кольорів з двома акцентними кольорами. Єдина типографіка, велика наскрізна нумерація слайдів та чіткі правила роботи з фото дозволяють поєднувати академічні анонси з попкультурними темами.',
    kaf02FontsLabel: 'ШРИФТИ:',
    kaf03Heading: 'АДАПТАЦІЯ ПІД РІЗНІ ФОРМАТИ',
    kaf03Cap1:
      '<strong>Інституційні новини:</strong> шаблони для захистів дисертацій і подій, що зберігають серйозність бренду.',
    kaf03Cap2:
      '<strong>Наукпоп і дослідження:</strong> верстка для перекладу складних соціологічних текстів у формат каруселей.',
    kaf03Cap3:
      '<strong>Залучення аудиторії:</strong> візуальні метафори та інтерактивні рубрики для органічного поширення серед студентів.',
    kaf04Heading: 'ВІЗУАЛІЗАЦІЯ СОЦІОЛОГІЧНИХ ДОСЛІДЖЕНЬ',
    kaf04Desc:
      'Академічні соцмережі зазвичай грішать «стінами» сухого тексту. У серії за дисертацією Едема Галімова я перевела цифри опитувань у графіки в кольорах кафедри та розбила висновки на короткі картки.',
    kaf05Heading: 'РИТМ, ТИПОГРАФІКА ТА МЕТАФОРИ',
    kaf05P1:
      'На обкладинку виносимо чіпку візуальну метафору й коротке питання, щоб зупинити скрол.',
    kaf05P2:
      'Усередині каруселі чергуємо темні та світлі фони, щоб око не втомлювалося від тексту.',
    kaf06Heading: 'СТРІЧКА ПІСЛЯ ВПРОВАДЖЕННЯ СИСТЕМИ',
    kaf06List:
      '<li>Єдина візуальна ідентичність у постах та Highlights.</li><li>Чітке розмежування інформаційних і розважальних рубрик без візуального шуму.</li><li>Прискорення виробництва контенту командою завдяки зафіксованим шаблонам у Figma.</li>',
    kaf07Heading:
      'РЕЗУЛЬТАТИ <span class="kaf-07__subhead">(ОРГАНІЧНЕ ЗРОСТАННЯ ЗА 90 ДНІВ)</span>',
    kaf07Label1: '– переглядів за 90 днів (+59,6%)',
    kaf07Label2: '– приріст читачів (із 478 до 534 підписників)',
    kaf07Unit1: 'переглядів',
    kaf07Unit2: 'лайк',
    kaf07Unit3: 'пересилань',
    kaf07Sublabel: '– результат каруселі «Як пережити сесію?»',
    kaf07Note:
      'Понад 95% взаємодій на сторінці генерують саме графічні каруселі, а половину охоплень забезпечують репости серед непідписників.',
    kaf08Heading: 'ПОЛІГРАФІЯ: СЕРТИФІКАТИ',
    kaf08Lead:
      '<strong>Нагородні сертифікати (препрес і тиснення фольгою)</strong> Серія іменних дипломів для спільних конкурсів кафедри соціології НаУКМА та КМІС <em>імені Валерія Хмелька й Володимира Оссовського (2026).</em>',
    kaf08List:
      '<li><strong>Візуал:</strong> бароковий орнаментальний каркас (відсилка до 400-річної історії Академії), графічні портрети соціологів та каліграфічний акцент на іменах переможниць.</li><li><strong>Технічна реалізація:</strong> розділення візуалу для магістерського (темна база + срібне тиснення) й бакалаврського (світла база + чорне тиснення) рівнів; повна додрукарська підготовка макетів під вибіркове тиснення фольгою та супровід у друкарні.</li>',
    kaf09Heading: 'ПОЛІГРАФІЯ: НАЛІПКИ',
    kaf09Lead:
      '<strong>Мерч для спільноти (стікерпак з висічкою)</strong> Стікерпак, побудований на локальних кодах і професійному гуморі соціологів («мультипарадигма», «соціологічна оптика», архітектурна графіка корпусу НаУКМА).',
    kaf09List:
      '<li><strong>Задача:</strong> посилити відчуття приналежності серед студентів та абітурієнтів без шаблонного офіціозу.</li><li><strong>Технічна реалізація:</strong> векторна ілюстрація, підготовка контурів порізки (kiss-cut) та кольороподіл під друк.</li>',

    // FSNST Case Study Modal
    fmHeroTitle:
      'МАСШТАБУВАННЯ: РЕДИЗАЙН ФАКУЛЬТЕТУ (<span class="fm-hero__accent">ФСНСТ</span>)',
    fmHeroDesc1:
      'Комплексна розробка візуальної айдентики, комунікаційної стратегії та модульних шаблонів для Факультету соціальних наук і соціальних технологій Києво-Могилянської академії.',
    fmHeroDesc2:
      'Проєкт став наступним етапом масштабування після редизайну кафедри соціології.',
    fmHeroRole:
      '<strong>Роль:</strong> Head of SMM &amp; Art Director (дизайн-система з нуля, гайдлайн і Tone of Voice, бібліотека шаблонів у Figma, організація процесів команди)',
    fmContextHeading: 'КОНТЕКСТ І ПРОБЛЕМА',
    fmContextP1:
      '<strong>Контекст:</strong> ФСНСТ об’єднує три напрями (соціологія, політологія, PR), деканат і студентські ініціативи. Сторінка має працювати як єдина «комунікаційна парасолька» та інформаційний хаб, щоб події не губилися в локальних чатах і розсилках.',
    fmContextP2:
      '<strong>Було:</strong> Попередня стрічка не мала зафіксованих норм: випадкові шрифти, неунормовані кольори, несумісні формати й відсутність ієрархії створювали візуальний шум. Через складність ручної верстки студентські SMM-команди швидко вигорали.',
    fmContextP3:
      '<strong>Задача:</strong> Спроєктувати з нуля стриману інституційну систему, позбавлену бюрократичного офіціозу, та алгоритмізувати виробництво контенту так, щоб будь-який дизайнер команди збирав типовий макет у Figma за 20-30 хвилин.',
    fmContextP4:
      '<strong>Комунікаційна рамка (Tone of Voice):</strong> Архетип «Сучасний літописець + Деканат, близький до студентства» – інклюзивна мова, активна дія та чітка навігація без канцеляриту й вузьколокального сленгу однієї кафедри.',
    fmSystemHeading: 'ВІЗУАЛЬНА СИСТЕМА',
    fmSystemP1:
      '<strong>Каркас і навігація:</strong> Тонка периметральна рамка, яку «пробивають» ключові акценти; фіксований логотип ФСНСТ у правому нижньому куті та 10-променева геральдична зірка для керування траєкторією погляду.',
    fmSystemP2:
      '<strong>Моногарнітурна типографіка:</strong> Виключно <span class="fm-kyiv-sample">Kyiv Type Sans</span> без сторонніх шрифтів – ієрархія тримається на масштабі, жирності та контрасті трьох базових кольорів (глибокий академічний синій, світлий паперовий, вохристий жовтий).',
    fmSystemP3:
      '<strong>Логіка образів:</strong> Чіткий розподіл за типом події – реальні фото для персоналізованих приводів (лекції, нагородження) та історичні постаті (бібліотека у Figma) для загальних оголошень.',
    fmSystemP4:
      '<strong>AI Hygiene:</strong> Сувора заборона генеративних ШІ-ілюстрацій; інструменти ШІ дозволені виключно для технічної ретуші та відновлення країв реальних фото й архівних сканів.',

    // Kontsentrat Case Study Modal
    kmHeroDesc:
      '<p>Дизайн пакування та візуальна айдентика. Концепт пакування натуральних фруктових чипсів для аудиторії Gen Z.</p><p>Айдентика побудована на контрольованому візуальному конфлікті крафту та панку, щоб пробити «банерну сліпоту» полиць здорового харчування.</p>',
    kmHeroRole:
      '<strong>Роль:</strong> Graphic Designer (стратегія, дизайн пакування, векторна ілюстрація, додрукарська верстка)',
    kmHeroConcept: 'Концепт · 2026',
    km01Heading: '1. КОНТЕКСТ І ПРОБЛЕМА',
    km01P1:
      '<strong>Проблема:</strong> Здорові снеки на полицях зазвичай використовують стерильний еко-мінімалізм. Для аудиторії Gen Z це створює «банерну сліпоту»: продукт зчитується як нудна дієтична добавка, а не бажана покупка.',
    km01P2:
      '<strong>Задача:</strong> Перетворити фруктові чипси з «корисної звички» на сміливий соціальний аксесуар, зберігши відчуття натуральності продукту.',
    km02Heading: '2. ВІЗУАЛЬНА СИСТЕМА',
    km02Copy:
      '<strong>Контрольований візуальний конфлікт:</strong> Система побудована на зіткненні натуральної крафтової фактури з неоновою панк-естетикою (принцип апосематизму – яскравого сигналу, який неможливо проігнорувати на полиці).',
    km02Fonts: 'Шрифти: <strong class="km-02__akt">Akt</strong>',
    km02Palette: 'Колірна гама:',
    km02Kraft: 'КРАФТ',
    km03Heading: '3. ЛІНІЙКА СМАКІВ',
    km03Copy:
      '<strong>Масштабування системи:</strong> Єдина композиційна сітка й фіксована типографіка тримають впізнаваність бренду, а зміна ілюстрації та неонових акцентів миттєво диференціює смаки в лінійці.',
    km04Heading: '4. ТЕХНІЧНА ВЕРСТКА',
    km04Copy:
      '<strong>Дисципліна поліграфії:</strong> Зворот пакування спроєктований із фокусом на читабельність дрібного кегля на крафтовій текстурі: чітка ієрархія складу, таблиця харчової цінності (GDA) та технічні знаки маркування.',
    km05Heading: '5. ВЕКТОРНА ІЛЮСТРАЦІЯ',
    km05Copy:
      '<strong>Кастомна графіка (Adobe Illustrator):</strong> Замість стокових фото фруктів розроблено серію контрастних векторних ілюстрацій із зернистою текстурою, які працюють і на пакуванні, і як самостійні елементи мерчу чи соцмереж.',
    km06Heading: '6. ПРОДУКТ',
    km06Copy:
      '<strong>Соціальний контекст:</strong> У реальному просторі пакування працює як візуальний маркер ідентичності – контрастний, тактильний і впізнаваний поза межами полиці супермаркету.',
  },
  en: {
    title: 'Stanislava Lytvynenko — Graphic & Communication Designer',
    navAbout: 'ABOUT',
    navCases: 'CASES',
    navContacts: 'CONTACTS',
    navWrite: 'CONTACT',
    heroName: '<span class="hero__name-line">STANISLAVA</span> <span class="hero__name-line">LYTVYNENKO</span>',
    heroRole: 'GRAPHIC & COMMUNICATION DESIGNER • ART DIRECTION • PACKAGING',
    ctaCases: 'View cases ↓',
    ctaWork: 'Part-time / Projects',
    heroStatus: 'Open for part-time · Q1 2027',
    heroQuote:
      'Design is understanding how the audience thinks, and translating it visually.',
    heroBio:
      'I am a graphic designer with a background in sociology <em>(NaUKMA)</em>. Instead of creative chaos, I build clear systems: dissecting context, holding the grid, and turning complex ideas into visuals that stand out both in the feed and on the shelf.',
    casesHeading: 'View cases',
    kafedraMeta: 'SMM DESIGN SYSTEM • ART DIRECTION • 2026',
    kafedraTitle: 'SOCIOLOGY DEPARTMENT NaUKMA',
    kafedraDesc:
      'Turning a chaotic university social page into a cohesive media product with 64K+ organic views – and extending the identity into print (embossed certificates &amp; merch).',
    kafedraStat1: 'views in 90 days (+59.6%)',
    kafedraStat2: 'follower growth (from 478 to 534)',
    caseMore: 'View case study',
    fsnstMeta: 'ART DIRECTION • DESIGN SYSTEM • SMM STRATEGY • 2026',
    fsnstTitle: '<span class="fsnst__title-accent">FSNST</span> NaUKMA',
    fsnstDesc:
      'A visual system built from scratch for an entire faculty: Tone of Voice, imagery guidelines, and a Figma builder enabling the team to assemble a post in 20–30 minutes.',
    kontsMeta: 'PACKAGING DESIGN·BRAND IDENTITY·ILLUSTRATION·2026',
    kontsDesc:
      'Packaging concept for natural fruit chips for Gen Z: a controlled clash of raw kraft and neon punk to break through the “banner blindness” of healthy snack shelves.',
    aboutHeading: 'TO THE POINT',
    aboutP1:
      'Looking for a team or <strong>part-time</strong> projects that value systems thinking, honest dialogue without jargon, and design with character.',
    aboutP2:
      'I work best where chaos needs structure or complex ideas need visual clarity:',
    aboutList:
      '<li><strong>SMM systems &amp; Figma templates</strong> that never break in the team’s hands;</li><li><strong>research, data &amp; editorial visualization</strong> for NGOs, EdTech, and media;</li><li><strong>packaging, merch &amp; print</strong> – from concept to press-ready files.</li>',
    aboutP3:
      'If you need a designer who won’t just “push pixels”, but will dissect the context and build a working system – reach out.',
    aboutTools: 'Tools',
    cvHeading: 'Resume / CV (PDF)',
    cvUa: 'Download CV (UA)',
    cvEn: 'Download CV (EN)',
    aboutFarewell: 'SEE YOU SOON!',
    footerBlogLabel: 'Packaging & visual blog:',
    modalClose: 'Close case study',
    modalDiscuss: 'Discuss a project:',
    modalNextCase: 'Next case →',
    ariaBrandTop: 'Stanislava Lytvynenko — back to top',
    ariaMainNav: 'Main navigation',
    ariaLangSwitch: 'Language switcher',
    ariaKafFeed: 'Sample feed posts for NaUKMA Sociology Department',
    ariaBananaPeel: 'Peel banana sticker',
    ariaAboutLike: 'Click to like the photo',
    ariaBackToTop: 'Back to top',
    ariaModalNav: 'Case study navigation',
    ariaCopyEmail: 'Copy email address',
    ariaLightbox: 'Image preview',
    ariaLightboxClose: 'Close image preview',
    emailCopied: 'Copied ✓',
    peelPrefix: 'Peel',

    // Kafedra Case Study Modal
    kafHeroTitle: 'SOCIOLOGY DEPARTMENT NaUKMA',
    kafHeroSubtitle: 'social media redesign &amp; visual system',
    kafHeroDesc:
      'Comprehensive redesign, visual language unification, and art direction of the digital presence for the Department of Sociology at Kyiv-Mohyla Academy (NaUKMA, 2026), transforming the page into a cohesive media product.',
    kafHeroRole:
      '<strong>Role:</strong> Head of SMM &amp; Lead Graphic Designer (art direction, design system architecture, key carousel layout &amp; final editorial review)',
    kaf01Heading: 'CONTEXT & PROBLEM',
    kaf01P1:
      '<strong>Before:</strong> Despite the high quality of its academic program, the department’s page lacked a unified visual language: every post was assembled ad hoc with random palettes, typefaces, and formats – from casual classroom snapshots to incompatible templates. As a result, meaningful academic content got lost in the feed and failed to generate organic sharing.',
    kaf01P2:
      '<strong>Goal:</strong> Lead the <em>SMM</em> team and refine the existing visual spark into a clean, repeatable design system capable of structuring educational content and institutional announcements alike.',
    kaf01P3:
      '<strong>Responsibilities:</strong> task delegation &amp; workflow management, formalizing layout rules in Figma, onboarding and mentoring new designers, crafting flagship carousels, and final art direction.',
    kaf02Heading: 'VISUAL SYSTEM',
    kaf02Desc:
      'Built on the contrast of deep academic navy and light paper tones paired with two accent colors. Consistent typography, oversized slide numbering, and clear photography rules bridge formal academic announcements with pop-culture storytelling.',
    kaf02FontsLabel: 'FONTS:',
    kaf03Heading: 'FORMAT ADAPTATION',
    kaf03Cap1:
      '<strong>Institutional news:</strong> structured templates for dissertation defenses and events that preserve academic credibility.',
    kaf03Cap2:
      '<strong>Research &amp; explainers:</strong> editorial layouts translating dense sociological studies into digestible carousel stories.',
    kaf03Cap3:
      '<strong>Audience engagement:</strong> visual metaphors and interactive series built for organic sharing among students.',
    kaf04Heading: 'SOCIOLOGICAL RESEARCH VISUALIZATION',
    kaf04Desc:
      'Academic social media often suffers from walls of dry text. In a series based on Edem Halimov’s dissertation, I turned survey data into branded charts and broke key takeaways into scannable cards.',
    kaf05Heading: 'RHYTHM, TYPOGRAPHY & METAPHORS',
    kaf05P1:
      'Covers feature a striking visual metaphor and a sharp question to stop the scroll immediately.',
    kaf05P2:
      'Inside each carousel, we alternate dark and light backgrounds so the eye never fatigues while reading.',
    kaf06Heading: 'FEED AFTER SYSTEM ROLLOUT',
    kaf06List:
      '<li>Unified visual identity across posts and Highlights.</li><li>Clear separation between informational and engaging formats with zero visual clutter.</li><li>Faster team content production powered by locked Figma templates.</li>',
    kaf07Heading:
      'RESULTS <span class="kaf-07__subhead">(90-DAY ORGANIC GROWTH)</span>',
    kaf07Label1: '– views in 90 days (+59.6%)',
    kaf07Label2: '– follower growth (from 478 to 534)',
    kaf07Unit1: 'views',
    kaf07Unit2: 'likes',
    kaf07Unit3: 'shares',
    kaf07Sublabel: '– performance of the “How to Survive Finals?” carousel',
    kaf07Note:
      'Over 95% of all page interactions are driven by graphic carousels, and half of the reach comes from shares among non-followers.',
    kaf08Heading: 'PRINT DESIGN: CERTIFICATES',
    kaf08Lead:
      '<strong>Award certificates (prepress &amp; foil stamping)</strong> A series of personalized diplomas for joint competitions by NaUKMA Sociology Department &amp; KIIS <em>honoring Valeriy Khmelko &amp; Volodymyr Ossovskyi (2026).</em>',
    kaf08List:
      '<li><strong>Visuals:</strong> baroque ornamental framing (referencing the Academy’s 400-year heritage), graphic portraits of sociologists, and calligraphic emphasis on laureates’ names.</li><li><strong>Production:</strong> distinct visual hierarchy for Master’s (dark stock + silver foil) and Bachelor’s (light stock + black foil) tiers; full prepress setup for selective foil stamping and print-shop supervision.</li>',
    kaf09Heading: 'PRINT DESIGN: STICKERS',
    kaf09Lead:
      '<strong>Community merch (kiss-cut sticker pack)</strong> A sticker pack built on inside references and sociologists’ professional humor (“multiparadigm”, “sociological optics”, and architectural line art of the NaUKMA campus).',
    kaf09List:
      '<li><strong>Goal:</strong> strengthen the sense of belonging among students and applicants without stiff institutional clichés.</li><li><strong>Production:</strong> custom vector illustration, kiss-cut die-line preparation, and print color separation.</li>',

    // FSNST Case Study Modal
    fmHeroTitle:
      'SCALING UP: FACULTY REDESIGN (<span class="fm-hero__accent">FSNST</span>)',
    fmHeroDesc1:
      'End-to-end visual identity, communication strategy, and modular template library for the Faculty of Social Sciences and Social Technologies at Kyiv-Mohyla Academy.',
    fmHeroDesc2:
      'The project became the next scaling milestone following the Sociology Department redesign.',
    fmHeroRole:
      '<strong>Role:</strong> Head of SMM &amp; Art Director (design system from scratch, guidelines &amp; Tone of Voice, Figma template library, team workflow setup)',
    fmContextHeading: 'CONTEXT & PROBLEM',
    fmContextP1:
      '<strong>Context:</strong> FSNST unites three disciplines (sociology, political science, PR), the dean’s office, and student initiatives. The page needed to serve as a unified communication hub so events wouldn’t get lost across local chats and mailing lists.',
    fmContextP2:
      '<strong>Before:</strong> The previous feed lacked standards: random fonts, inconsistent colors, clashing formats, and no clear hierarchy created visual noise. Manual layout complexity caused student SMM teams to burn out quickly.',
    fmContextP3:
      '<strong>Goal:</strong> Design a restrained institutional system from scratch free of bureaucratic stiffness, and systematize production so any team designer can assemble a standard post in Figma within 20–30 minutes.',
    fmContextP4:
      '<strong>Tone of Voice framework:</strong> Archetype “Modern Chronicler + Student-Friendly Dean’s Office” – inclusive language, active voice, and clear navigation free of bureaucratic jargon or narrow single-department slang.',
    fmSystemHeading: 'VISUAL SYSTEM',
    fmSystemP1:
      '<strong>Frame &amp; navigation:</strong> A crisp perimeter frame broken by key visual accents; a fixed FSNST badge in the bottom-right corner and a 10-point heraldic star guiding the viewer’s eye.',
    fmSystemP2:
      '<strong>Single-family typography:</strong> Exclusively <span class="fm-kyiv-sample">Kyiv Type Sans</span> with no extraneous fonts – hierarchy relies on scale, weight, and contrast across three core colors (deep academic navy, paper off-white, ochre yellow).',
    fmSystemP3:
      '<strong>Imagery logic:</strong> Clear split by event type – real photos for personal occasions (lectures, awards) and historical figures (curated Figma library) for general announcements.',
    fmSystemP4:
      '<strong>AI Hygiene:</strong> Strict ban on generative AI illustrations; AI tools are permitted solely for technical retouching and edge restoration of real photographs and archival scans.',

    // Kontsentrat Case Study Modal
    kmHeroDesc:
      '<p>Packaging design &amp; visual identity. Packaging concept for natural fruit chips tailored for a Gen Z audience.</p><p>The identity is built on a controlled visual clash of raw kraft and punk, designed to break through the “banner blindness” of healthy snack shelves.</p>',
    kmHeroRole:
      '<strong>Role:</strong> Graphic Designer (strategy, packaging design, vector illustration, prepress layout)',
    kmHeroConcept: 'Concept · 2026',
    km01Heading: '1. CONTEXT & PROBLEM',
    km01P1:
      '<strong>Problem:</strong> Healthy snacks on retail shelves almost always default to sterile eco-minimalism. For Gen Z, this creates “banner blindness”: the product reads like a dull dietary supplement rather than a desirable impulse buy.',
    km01P2:
      '<strong>Goal:</strong> Turn fruit chips from a “healthy habit” into a bold social accessory while keeping the authentic feel of natural ingredients.',
    km02Heading: '2. VISUAL SYSTEM',
    km02Copy:
      '<strong>Controlled visual clash:</strong> The system collides tactile raw kraft paper with neon punk aesthetics (the principle of aposematism – a vivid warning signal impossible to ignore on the shelf).',
    km02Fonts: 'Fonts: <strong class="km-02__akt">Akt</strong>',
    km02Palette: 'Color palette:',
    km02Kraft: 'KRAFT',
    km03Heading: '3. FLAVOR LINEUP',
    km03Copy:
      '<strong>System scalability:</strong> A unified compositional grid and locked typography anchor brand recognition, while shifting illustrations and neon accents differentiate flavors instantly.',
    km04Heading: '4. TECHNICAL LAYOUT',
    km04Copy:
      '<strong>Print discipline:</strong> The back of the pouch is engineered for crisp micro-typography readability on kraft stock: structured ingredients hierarchy, nutrition table (GDA), and regulatory compliance marks.',
    km05Heading: '5. VECTOR ILLUSTRATION',
    km05Copy:
      '<strong>Custom artwork (Adobe Illustrator):</strong> Instead of stock fruit photography, I crafted a high-contrast series of grain-textured vector illustrations that work seamlessly on packaging and double as standalone assets for merch and social media.',
    km06Heading: '6. PRODUCT',
    km06Copy:
      '<strong>Social context:</strong> In real life, the packaging acts as a visual identity marker – high-contrast, tactile, and instantly recognizable well beyond the supermarket aisle.',
  },
};

const ALT_TRANSLATIONS_EN = {
  'Логотип': 'Logo',
  'Станіслава Литвиненко — портрет 1': 'Stanislava Lytvynenko — portrait 1',
  'Станіслава Литвиненко — портрет 2': 'Stanislava Lytvynenko — portrait 2',
  'Станіслава Литвиненко — портрет 3': 'Stanislava Lytvynenko — portrait 3',
  'Допис: Життя змінюють найближчі': 'Post: Closest people change lives',
  'Допис: Енергія початку': 'Post: The energy of beginnings',
  'Допис: Що робить пропаганда': 'Post: What propaganda does',
  'Допис: Поява соціології': 'Post: The origins of sociology',
  'Допис: Мистецтво відводити очі': 'Post: The art of looking away',
  'Допис: Як здатні змінитися цінності під час війни?': 'Post: How can values shift during wartime?',
  'Допис: Як пережити сесію?!': 'Post: How to survive finals?!',
  'Допис: Попереписувались з соціологами': 'Post: Texting with sociologists',
  'Допис: Чому ми не реагуємо на катастрофи': 'Post: Why we fail to react to disasters',
  'Допис: Чому диплом програє гаманцю?': 'Post: Why does a degree lose to a paycheck?',
  'Допис: Отримання «Оскару» про талант чи не тільки?': 'Post: Is winning an Oscar only about talent?',
  'Допис: Скільки важить один «лайк»?': 'Post: How much does a single like weigh?',
  'Староакадемічний корпус НаУКМА': 'Old Academic Building of Kyiv-Mohyla Academy',
  'Григорій Сковорода — колаж ФСНСТ НаУКМА': 'Hryhorii Skovoroda — FSNST NaUKMA collage',
  'Логотип ФСНСТ': 'FSNST logo',
  'kontsentrat': 'kontsentrat logo',
  'Пакування натуральних полуничних чипсів kontsentrat': 'kontsentrat natural strawberry chips packaging',
  'Станіслава Литвиненко': 'Stanislava Lytvynenko portrait',
  'Логотип Станіслави Литвиненко': 'Stanislava Lytvynenko logo',
  'Життя змінюють найближчі': 'Closest people change lives',
  'Енергія початку': 'The energy of beginnings',
  'Що робить пропаганда': 'What propaganda does',
  'Поява соціології': 'The origins of sociology',
  'Мистецтво відводити очі': 'The art of looking away',
  'Як здатні змінитися цінності під час війни?': 'How can values shift during wartime?',
  'Як пережити сесію?!': 'How to survive finals?!',
  'Попереписувались з соціологами': 'Texting with sociologists',
  'Чому ми не реагуємо на катастрофи': 'Why we fail to react to disasters',
  'Стара сторінка кафедри соціології до редизайну': 'Sociology Department Instagram feed before redesign',
  'Логотип Кафедри соціології': 'Sociology Department logo',
  'Палітра кольорів: #03122E, #F2F5FF, #56202D, #DE9945': 'Color palette: #03122E, #F2F5FF, #56202D, #DE9945',
  'Приклад слайдів каруселі візуальної системи': 'Visual system carousel slide examples',
  'Інституційні новини': 'Institutional news format example',
  'Наукпоп і дослідження': 'Research and explainer format example',
  'Залучення аудиторії': 'Audience engagement format example',
  'Слайд 1: Як здатні змінитися цінності під час війни?': 'Slide 1: How can values shift during wartime?',
  'Слайд 2: Ціннісне ядро лишається стабільним': 'Slide 2: Core values remain stable',
  'Слайд 3: Безпека чи свобода?': 'Slide 3: Security or freedom?',
  'Слайд 4: Червоні лінії': 'Slide 4: Red lines',
  'Слайд 5: Поступка в обмін на фінанси': 'Slide 5: Concessions in exchange for funding',
  'Слайд 6: Україна — це я': 'Slide 6: Ukraine is me',
  'Слайд 7: Від єдності — до готовності діяти': 'Slide 7: From unity to readiness to act',
  'Слайд 8: Про автора дослідження': 'Slide 8: About the study author',
  'Приклади чергування темних і світлих слайдів у каруселях': 'Examples of alternating dark and light carousel slides',
  'Інстаграм-сторінка Кафедри соціології НаУКМА після редизайну': 'NaUKMA Sociology Department Instagram feed after redesign',
  'Статистика переглядів і читачів за 90 днів': '90-day views and follower growth statistics',
  'Топ дописів за вподобаннями': 'Top posts by likes',
  'Світлий сертифікат переможниці конкурсу': 'Light award certificate design',
  'Темний сертифікат переможниці конкурсу': 'Dark award certificate design',
  'Стікерпак Кафедри соціології НаУКМА': 'NaUKMA Sociology Department sticker pack',
  'Допис: Могилянці 411 років! З Днем Академії!': 'Post: Kyiv-Mohyla Academy turns 411! Happy Academy Day!',
  'Допис ФСНСТ НаУКМА': 'FSNST NaUKMA post',
  'Допис: 17 листопада — З Міжнародним днем студентства!': 'Post: November 17 — Happy International Students’ Day!',
  'Допис: Зроби навчання ще краще!': 'Post: Make your studies even better!',
  'Допис: Дякуємо — День Збройних Сил України': 'Post: Thank you — Armed Forces of Ukraine Day',
  'Допис: Корупція бісить? Як громадянам її відстежувати?': 'Post: Frustrated by corruption? How citizens can track it',
  'Попередня стрічка ФСНСТ до редизайну': 'Previous FSNST feed before redesign',
  'Приклад допису візуальної системи ФСНСТ НаУКМА': 'FSNST NaUKMA visual system sample post',
  'Кольорова палітра системи: #062159, #F2F5FF, #F5B012': 'System color palette: #062159, #F2F5FF, #F5B012',
  'Наліпка полуниця': 'Strawberry sticker',
  'Конкурентне оточення на полиці супермаркету': 'Competitive healthy snack shelf environment',
  'Наліпка листочок': 'Leaf sticker',
  'Наліпка скибка яблука': 'Apple slice sticker',
  'Тиснення логотипу kontsentrat на темно-зеленій фактурі': 'kontsentrat logo print on dark green texture',
  'Наліпка яблуко': 'Apple sticker',
  'Наліпка половинка яблука': 'Half apple sticker',
  'Лінійка пакувань kontsentrat: бананові, полуничні та яблучні чипси': 'kontsentrat packaging lineup: banana, strawberry, and apple chips',
  'Зворот пакування яблучних чипсів із таблицею харчової цінності та штрихкодом': 'Back of apple chips pouch with nutrition table and barcode',
  'Макрозйомка друку логотипу kontsentrat на крафтовому папері': 'Macro shot of kontsentrat logo printed on kraft paper',
  'Пакування kontsentrat у міському середовищі': 'kontsentrat packaging in an urban lifestyle setting',
  'Серія постерів із кастомними векторними ілюстраціями фруктів': 'Poster series featuring custom vector fruit illustrations',
  'Наліпка бананова скибка': 'Banana slice sticker',
  'Наліпка банан': 'Banana sticker',
  'Усі три смаки kontsentrat поруч': 'All three kontsentrat flavors side by side',
  'Великий план пакування бананових чипсів kontsentrat': 'Close-up of kontsentrat banana chips packaging',
  'Полуничні чипси kontsentrat': 'kontsentrat strawberry chips',
  'Деталь логотипу на пакуванні': 'Packaging logo detail',
  "Яблучні чипси kontsentrat на дерев'яній поверхні": 'kontsentrat apple chips on a wooden surface',
  'Бананові чипси kontsentrat': 'kontsentrat banana chips',
  'Розсипані яблучні чипси та пакування kontsentrat': 'Scattered apple chips and kontsentrat pouches',
};

let roleTypingTimer = null;

function stopRoleTyping() {
  if (roleTypingTimer !== null) {
    clearTimeout(roleTypingTimer);
    roleTypingTimer = null;
  }
}

function animateRoleTyping(el, text, startDelay = 520) {
  if (!el) return;
  stopRoleTyping();

  const cleanText = text.trim();
  el.setAttribute('aria-label', cleanText);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = cleanText;
    el.classList.remove('is-typing', 'is-done');
    return;
  }

  el.textContent = '';
  el.classList.remove('is-done');
  el.classList.add('is-typing');

  let index = 0;

  const typeNext = () => {
    if (index < cleanText.length) {
      const ch = cleanText[index];
      el.textContent += ch;
      index += 1;

      const delay = ch === '•' ? 150 : ch === ' ' ? 26 : 36;
      roleTypingTimer = setTimeout(typeNext, delay);
    } else {
      roleTypingTimer = null;
      el.classList.remove('is-typing');
      el.classList.add('is-done');
    }
  };

  roleTypingTimer = setTimeout(typeNext, startDelay);
}

function getSavedLanguage() {
  try {
    const saved = window.localStorage.getItem('portfolio-lang');
    return saved === 'en' || saved === 'uk' ? saved : 'uk';
  } catch {
    return 'uk';
  }
}

function saveLanguage(lang) {
  try {
    window.localStorage.setItem('portfolio-lang', lang);
  } catch {
    // Storage unavailable (private mode / blocked)
  }
}

function setLanguage(lang, { persist = true } = {}) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  if (persist) {
    saveLanguage(lang);
  }

  stopRoleTyping();
  document.documentElement.lang = lang;
  document.title = dict.title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
      if (key === 'heroRole') {
        el.setAttribute('aria-label', dict[key]);
        el.classList.remove('is-typing', 'is-done');
      }
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('img[alt]').forEach((img) => {
    if (img.dataset.altUk === undefined) {
      const currentAlt = img.getAttribute('alt');
      if (!currentAlt) return;
      img.dataset.altUk = currentAlt;
    }
    const ukAlt = img.dataset.altUk;
    img.alt = lang === 'en' ? (ALT_TRANSLATIONS_EN[ukAlt] || ukAlt) : ukAlt;
  });

  document.querySelectorAll('.km-peel-stage[data-sticker-uk]').forEach((stage) => {
    const ukAlt = stage.dataset.stickerUk;
    const label = lang === 'en' ? (ALT_TRANSLATIONS_EN[ukAlt] || ukAlt) : ukAlt;
    stage.setAttribute('aria-label', `${dict.peelPrefix}: ${label}`);
  });

  const quoteEl = document.querySelector('.hero__quote');
  if (quoteEl) {
    quoteEl.setAttribute('lang', lang === 'uk' ? 'bg' : 'en');
  }

  document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function initAutoScrollFeed() {
  const viewport = document.querySelector('[data-feed-viewport]');
  const track = document.querySelector('[data-feed-track]');
  if (!viewport || !track) return;

  const originalFeed = track.querySelector('.case-card__feed');
  if (!originalFeed) return;

  const clone = originalFeed.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('img').forEach((img) => img.setAttribute('alt', ''));
  track.appendChild(clone);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const AUTO_SPEED_PX_PER_SEC = 24;

  let loopHeight = originalFeed.offsetHeight || 684;
  let offset = 0;
  let targetOffset = 0;
  let isHovered = false;
  let lastTime = performance.now();

  const updateLoopHeight = () => {
    const measured = originalFeed.offsetHeight;
    if (measured > 0) {
      loopHeight = measured;
    }
  };

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(updateLoopHeight);
    ro.observe(originalFeed);
  } else {
    window.addEventListener('resize', updateLoopHeight);
  }

  const normalize = (value) => {
    if (loopHeight <= 0) return 0;
    return ((value % loopHeight) + loopHeight) % loopHeight;
  };

  viewport.addEventListener('mouseenter', () => {
    isHovered = true;
    targetOffset = offset;
  });

  viewport.addEventListener('mouseleave', () => {
    isHovered = false;
    offset = normalize(offset);
    targetOffset = offset;
  });

  viewport.addEventListener(
    'wheel',
    (event) => {
      event.preventDefault();
      isHovered = true;

      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 28;
      else if (event.deltaMode === 2) delta *= 228;

      targetOffset += delta * 0.7;
    },
    { passive: false }
  );

  const step = (now) => {
    const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
    lastTime = now;

    if (!isHovered && !reducedMotion.matches) {
      offset += AUTO_SPEED_PX_PER_SEC * dt;
      targetOffset = offset;
    } else {
      const diff = targetOffset - offset;
      if (Math.abs(diff) > 0.05) {
        offset += diff * Math.min(1, dt * 12);
      } else {
        offset = targetOffset;
      }
    }

    const displayY = normalize(offset);
    track.style.transform = `translate3d(0, ${-displayY}px, 0)`;

    requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

function initSkovorodaEscape() {
  const card = document.querySelector('[data-fsnst-card]');
  const figure = document.querySelector('[data-skovoroda]');
  if (!card || !figure) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const RADIUS = 250;
  const MAX_X = 34;
  const MAX_Y = 16;
  const MAX_ROT = 2.4;

  let curX = 0;
  let curY = 0;
  let curRot = 0;
  let targetX = 0;
  let targetY = 0;
  let targetRot = 0;
  let rafId = null;

  const tick = () => {
    curX += (targetX - curX) * 0.12;
    curY += (targetY - curY) * 0.12;
    curRot += (targetRot - curRot) * 0.12;

    figure.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) rotate(${curRot.toFixed(2)}deg)`;

    if (
      Math.abs(targetX - curX) > 0.08 ||
      Math.abs(targetY - curY) > 0.08 ||
      Math.abs(targetRot - curRot) > 0.04
    ) {
      rafId = requestAnimationFrame(tick);
    } else {
      curX = targetX;
      curY = targetY;
      curRot = targetRot;
      figure.style.transform =
        curX === 0 && curY === 0 && curRot === 0
          ? ''
          : `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) rotate(${curRot.toFixed(2)}deg)`;
      rafId = null;
    }
  };

  const ensureTick = () => {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  };

  card.addEventListener('mousemove', (event) => {
    if (reducedMotion.matches) return;

    const rect = figure.getBoundingClientRect();
    const baseCenterX = rect.left + rect.width / 2 - curX;
    const baseCenterY = rect.top + rect.height / 2 - curY;

    const dx = baseCenterX - event.clientX;
    const dy = baseCenterY - event.clientY;
    const dist = Math.hypot(dx, dy);

    if (dist < RADIUS && dist > 0.01) {
      const strength = Math.pow(1 - dist / RADIUS, 1.35);
      const nx = dx / dist;
      const ny = dy / dist;

      targetX = nx * MAX_X * strength;
      targetY = Math.max(-4, ny * MAX_Y * strength);
      targetRot = nx * MAX_ROT * strength;
    } else {
      targetX = 0;
      targetY = 0;
      targetRot = 0;
    }

    ensureTick();
  });

  card.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
    targetRot = 0;
    ensureTick();
  });
}

function initBananaSticker() {
  const stage = document.querySelector('[data-banana-sticker]');
  if (!stage) return;

  const imprintClip = stage.querySelector('[data-peel-imprint]');
  const frontClip = stage.querySelector('[data-peel-front]');
  const backReflect = stage.querySelector('[data-peel-back-reflect]');
  const backClip = stage.querySelector('[data-peel-back-clip]');
  const backGrad = stage.querySelector('#bananaBackGrad');
  if (!imprintClip || !frontClip || !backReflect || !backClip) return;

  const ROT_SIZE = 460;
  const CENTER = 230;
  const ANGLE_RAD = (30 * Math.PI) / 180;
  const COS = Math.cos(ANGLE_RAD);
  const SIN = Math.sin(ANGLE_RAD);

  // In 30deg rotated frame: 327.5 = 0% peeled (right tip), 184 = 100% peeled (near left stem)
  const FOLD_MIN = 184;
  const FOLD_MAX = 327.5;
  const REST_P = 0.13;
  const HOVER_P = 0.2;
  const PEELED_P = 0.82;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let currentP = REST_P;
  let targetP = REST_P;
  let isPeeled = false;
  let isHovered = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartP = REST_P;
  let movedEnough = false;
  let rafId = null;

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const renderPeel = (p) => {
    const foldX = FOLD_MAX - p * (FOLD_MAX - FOLD_MIN);
    const rightInset = Math.max(0, ROT_SIZE - foldX);
    const leftInset = Math.max(0, foldX);

    frontClip.style.clipPath = `inset(0 ${rightInset.toFixed(2)}px 0 0)`;
    imprintClip.style.clipPath = `inset(0 0 0 ${leftInset.toFixed(2)}px)`;
    backClip.style.clipPath = `inset(0 0 0 ${leftInset.toFixed(2)}px)`;
    backReflect.style.transform = `translateX(${(2 * foldX).toFixed(2)}px) scaleX(-1)`;

    if (backGrad) {
      const u = foldX - CENTER;
      const x1 = 150 + u * COS;
      const y1 = 149.5 + u * SIN;
      const span = 30 + p * 85;
      const x2 = x1 + span * COS;
      const y2 = y1 + span * SIN;
      backGrad.setAttribute('x1', x1.toFixed(1));
      backGrad.setAttribute('y1', y1.toFixed(1));
      backGrad.setAttribute('x2', x2.toFixed(1));
      backGrad.setAttribute('y2', y2.toFixed(1));
    }
  };

  const animate = () => {
    const ease = isDragging ? 0.35 : 0.12;
    const diff = targetP - currentP;

    if (Math.abs(diff) > 0.0012) {
      currentP += diff * ease;
      renderPeel(currentP);
      rafId = requestAnimationFrame(animate);
    } else {
      currentP = targetP;
      renderPeel(currentP);
      rafId = null;
    }
  };

  const schedule = () => {
    if (reducedMotion.matches) {
      currentP = targetP;
      renderPeel(currentP);
      return;
    }
    if (rafId === null) {
      rafId = requestAnimationFrame(animate);
    }
  };

  const togglePeel = () => {
    isPeeled = !isPeeled;
    stage.setAttribute('aria-pressed', String(isPeeled));
    targetP = isPeeled ? PEELED_P : isHovered ? HOVER_P : REST_P;
    schedule();
  };

  stage.addEventListener('mouseenter', () => {
    isHovered = true;
    if (!isPeeled && !isDragging) {
      targetP = HOVER_P;
      schedule();
    }
  });

  stage.addEventListener('mouseleave', () => {
    isHovered = false;
    if (!isPeeled && !isDragging) {
      targetP = REST_P;
      schedule();
    }
  });

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    isDragging = true;
    movedEnough = false;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    dragStartP = currentP;
    stage.classList.add('is-dragging');
    stage.setPointerCapture(event.pointerId);
  });

  stage.addEventListener('pointermove', (event) => {
    if (!isDragging) return;
    const dx = event.clientX - dragStartX;
    const dy = event.clientY - dragStartY;

    if (!movedEnough && Math.hypot(dx, dy) > 6) {
      movedEnough = true;
    }
    if (!movedEnough) return;

    // Project pointer drag onto peel axis (-COS, -SIN) so dragging up-left peels further
    const proj = -(dx * COS + dy * SIN);
    const deltaP = proj / (FOLD_MAX - FOLD_MIN);
    targetP = clamp(dragStartP + deltaP, 0.04, 0.9);
    schedule();
  });

  const endDrag = (event) => {
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove('is-dragging');
    if (stage.hasPointerCapture(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId);
    }

    if (!movedEnough) {
      togglePeel();
    } else {
      isPeeled = targetP >= 0.48;
      stage.setAttribute('aria-pressed', String(isPeeled));
      targetP = isPeeled ? PEELED_P : isHovered ? HOVER_P : REST_P;
      schedule();
    }
  };

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      togglePeel();
    }
  });

  // Initial Frame 1 state: slightly peeled yellow corner
  renderPeel(REST_P);
}

function initAboutPhotoReactions() {
  const wrap = document.querySelector('[data-about-photo]');
  const layer = document.querySelector('[data-about-reactions]');
  if (!wrap || !layer) return;

  const EMOJIS = ['👍', '❤️', '💚', '🔥', '✨', '😍', '💜', '⚡', '👏', '🤩'];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const spawnBurst = (x, y) => {
    const count = reducedMotion.matches ? 3 : 6;

    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      el.className = 'about__emoji';
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];

      const spreadX = (Math.random() - 0.5) * 120;
      const liftY = -(110 + Math.random() * 95);
      const rot = (Math.random() - 0.5) * 44;
      const size = 22 + Math.random() * 14;
      const dur = 0.95 + Math.random() * 0.45;
      const delay = i * 0.035;

      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.fontSize = `${size.toFixed(1)}px`;
      el.style.setProperty('--dx', `${spreadX.toFixed(1)}px`);
      el.style.setProperty('--dy', `${liftY.toFixed(1)}px`);
      el.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
      el.style.setProperty('--dur', `${dur.toFixed(2)}s`);
      el.style.setProperty('--delay', `${delay.toFixed(2)}s`);

      el.addEventListener('animationend', () => el.remove(), { once: true });
      layer.appendChild(el);
    }
  };

  wrap.addEventListener('click', (event) => {
    const rect = wrap.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    spawnBurst(x, y);
  });

  wrap.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      spawnBurst(wrap.clientWidth / 2, wrap.clientHeight / 2);
    }
  });
}

function initKontsModalStickers(modal) {
  if (!modal || modal.dataset.stickersReady === '1') return;
  modal.dataset.stickersReady = '1';

  const stickers = modal.querySelectorAll('img.km-peel');
  if (!stickers.length) return;

  const ANGLE_RAD = (30 * Math.PI) / 180;
  const COS = Math.cos(ANGLE_RAD);
  const SIN = Math.sin(ANGLE_RAD);
  const REST_P = 0;
  const PEELED_P = 0.78;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  stickers.forEach((origImg) => {
    const src = origImg.getAttribute('src') || origImg.dataset.src;
    const ukAlt = origImg.dataset.altUk || origImg.getAttribute('alt') || 'Наліпка';
    const currentLang = document.documentElement.lang === 'en' ? 'en' : 'uk';
    const displayAlt = currentLang === 'en' ? (ALT_TRANSLATIONS_EN[ukAlt] || ukAlt) : ukAlt;
    const peelPrefix = TRANSLATIONS[currentLang]?.peelPrefix || 'Відклеїти';
    const computed = window.getComputedStyle(origImg);
    const w = origImg.offsetWidth || parseFloat(computed.width) || Number(origImg.getAttribute('width')) || 100;
    const h = origImg.offsetHeight || parseFloat(computed.height) || Number(origImg.getAttribute('height')) || 100;

    const rotSize = Math.ceil(Math.hypot(w, h) + 32);
    const extent = w * COS + h * SIN;
    const FOLD_MAX = rotSize / 2 + extent * 0.44;
    const FOLD_MIN = rotSize / 2 - extent * 0.28;

    const stage = document.createElement('div');
    const keepClasses = Array.from(origImg.classList).filter((c) => c !== 'km-sticker');
    stage.className = ['km-peel-stage', ...keepClasses].join(' ');
    stage.dataset.stickerUk = ukAlt;
    stage.setAttribute('role', 'button');
    stage.setAttribute('tabindex', '0');
    stage.setAttribute('aria-label', `${peelPrefix}: ${displayAlt}`);
    stage.setAttribute('aria-pressed', 'false');

    const rot = document.createElement('div');
    rot.className = 'km-peel__rot';
    rot.style.width = `${rotSize}px`;
    rot.style.height = `${rotSize}px`;
    rot.style.left = `${((w - rotSize) / 2).toFixed(2)}px`;
    rot.style.top = `${((h - rotSize) / 2).toFixed(2)}px`;

    const makeUnrotImg = (extraClass) => {
      const unrot = document.createElement('div');
      unrot.className = 'km-peel__unrot';
      unrot.style.width = `${w}px`;
      unrot.style.height = `${h}px`;
      unrot.style.left = `${((rotSize - w) / 2).toFixed(2)}px`;
      unrot.style.top = `${((rotSize - h) / 2).toFixed(2)}px`;

      const img = document.createElement('img');
      img.className = `km-peel__img ${extraClass}`;
      img.src = src;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      img.draggable = false;
      unrot.appendChild(img);
      return unrot;
    };

    const imprintClip = document.createElement('div');
    imprintClip.className = 'km-peel__imprint-clip';
    imprintClip.appendChild(makeUnrotImg('km-peel__img--imprint'));

    const frontUnrot = makeUnrotImg('km-peel__img--front');
    const frontClip = document.createElement('div');
    frontClip.className = 'km-peel__front-clip';
    frontClip.appendChild(frontUnrot);

    const backShadow = document.createElement('div');
    backShadow.className = 'km-peel__back-shadow';
    const backReflect = document.createElement('div');
    backReflect.className = 'km-peel__back-reflect';
    const backClip = document.createElement('div');
    backClip.className = 'km-peel__back-clip';
    backClip.appendChild(makeUnrotImg('km-peel__img--back'));
    backReflect.appendChild(backClip);
    backShadow.appendChild(backReflect);

    rot.appendChild(imprintClip);
    rot.appendChild(frontClip);
    rot.appendChild(backShadow);
    stage.appendChild(rot);
    origImg.replaceWith(stage);

    let currentP = REST_P;
    let targetP = REST_P;
    let isPeeled = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartP = REST_P;
    let movedEnough = false;
    let rafId = null;

    const renderPeel = (p) => {
      if (p <= 0.002) {
        rot.style.transform = 'none';
        frontUnrot.style.transform = 'none';
        frontClip.style.clipPath = 'none';
        imprintClip.style.opacity = '0';
        backShadow.style.opacity = '0';
        return;
      }

      rot.style.transform = '';
      frontUnrot.style.transform = '';
      const foldX = FOLD_MAX - p * (FOLD_MAX - FOLD_MIN);
      const rightInset = Math.max(0, rotSize - foldX);
      const leftInset = Math.max(0, foldX);

      frontClip.style.clipPath = `inset(0 ${rightInset.toFixed(2)}px 0 0)`;
      imprintClip.style.opacity = '1';
      imprintClip.style.clipPath = `inset(0 0 0 ${leftInset.toFixed(2)}px)`;
      backShadow.style.opacity = '1';
      backClip.style.clipPath = `inset(0 0 0 ${leftInset.toFixed(2)}px)`;
      backReflect.style.transform = `translateX(${(2 * foldX).toFixed(2)}px) scaleX(-1)`;
    };

    const animate = () => {
      const ease = isDragging ? 0.35 : 0.12;
      const diff = targetP - currentP;

      if (Math.abs(diff) > 0.0012) {
        currentP += diff * ease;
        renderPeel(currentP);
        rafId = requestAnimationFrame(animate);
      } else {
        currentP = targetP;
        renderPeel(currentP);
        rafId = null;
      }
    };

    const schedule = () => {
      if (reducedMotion.matches) {
        currentP = targetP;
        renderPeel(currentP);
        return;
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const togglePeel = () => {
      isPeeled = !isPeeled;
      stage.setAttribute('aria-pressed', String(isPeeled));
      targetP = isPeeled ? PEELED_P : REST_P;
      schedule();
    };

    stage.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      isDragging = true;
      movedEnough = false;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragStartP = currentP;
      stage.classList.add('is-dragging');
      stage.setPointerCapture(event.pointerId);
    });

    stage.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      const dx = event.clientX - dragStartX;
      const dy = event.clientY - dragStartY;

      if (!movedEnough && Math.hypot(dx, dy) > 6) {
        movedEnough = true;
      }
      if (!movedEnough) return;

      const proj = -(dx * COS + dy * SIN);
      const deltaP = proj / Math.max(1, FOLD_MAX - FOLD_MIN);
      targetP = clamp(dragStartP + deltaP, 0, 0.92);
      schedule();
    });

    const endDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      stage.classList.remove('is-dragging');
      if (stage.hasPointerCapture(event.pointerId)) {
        stage.releasePointerCapture(event.pointerId);
      }

      if (!movedEnough) {
        togglePeel();
      } else {
        isPeeled = targetP >= 0.38;
        stage.setAttribute('aria-pressed', String(isPeeled));
        targetP = isPeeled ? PEELED_P : REST_P;
        schedule();
      }
    };

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    stage.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        togglePeel();
      }
    });

    renderPeel(REST_P);
  });
}

const VALID_CASES = new Set(['kafedra', 'fsnst', 'kontsentrat']);

function getCaseIdFromHash(hash = window.location.hash) {
  const match = String(hash || '').match(/^#case-([a-z0-9-]+)$/i);
  if (!match) return null;
  const id = match[1].toLowerCase();
  return VALID_CASES.has(id) ? id : null;
}

function initCaseModals() {
  let activeModal = null;
  let lastTrigger = null;

  const updateModalProgress = (modal) => {
    if (!modal) return;
    const bar = modal.querySelector('[data-modal-progress]');
    if (!bar) return;
    const maxScroll = modal.scrollHeight - modal.clientHeight;
    const ratio = maxScroll > 0 ? Math.min(Math.max(modal.scrollTop / maxScroll, 0), 1) : 0;
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  const syncHash = (caseId, { replace = false } = {}) => {
    const targetHash = caseId ? `#case-${caseId}` : '';
    if (window.location.hash === targetHash) return;
    const nextUrl = targetHash || `${window.location.pathname}${window.location.search}`;
    try {
      if (replace) {
        window.history.replaceState(null, '', nextUrl);
      } else {
        window.history.pushState(null, '', nextUrl);
      }
    } catch {
      // History API restricted
    }
  };

  const hydrateModalImages = (modal, limit = Infinity) => {
    if (!modal) return;
    let count = 0;
    modal.querySelectorAll('img[data-src]').forEach((img) => {
      if (count >= limit) return;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      img.loading = 'eager';
      count += 1;
    });
    if (limit === Infinity) {
      modal.querySelectorAll('img[loading="lazy"]').forEach((img) => {
        img.loading = 'eager';
      });
    }
  };

  const openModal = (caseId, triggerEl, { updateHistory = true, replaceHistory = false } = {}) => {
    const modal = document.querySelector(`[data-case-modal="${caseId}"]`);
    if (!modal) return;

    const wasOpen = Boolean(activeModal);
    if (activeModal && activeModal !== modal) {
      activeModal.hidden = true;
    }

    hydrateModalImages(modal);

    if (triggerEl !== undefined) {
      lastTrigger = triggerEl;
    } else if (!lastTrigger) {
      lastTrigger = document.activeElement;
    }
    activeModal = modal;
    modal.hidden = false;
    modal.scrollTop = 0;
    document.body.classList.add('is-modal-open');

    if (caseId === 'kontsentrat') {
      initKontsModalStickers(modal);
    }

    requestAnimationFrame(() => updateModalProgress(modal));

    if (updateHistory) {
      syncHash(caseId, { replace: replaceHistory || wasOpen });
    }

    const closeBtn = modal.querySelector('.case-modal__close');
    if (closeBtn) {
      closeBtn.focus({ preventScroll: true });
    }
  };

  const closeModal = ({ updateHistory = true } = {}) => {
    if (!activeModal) return;
    activeModal.hidden = true;
    document.body.classList.remove('is-modal-open');
    activeModal = null;

    if (updateHistory && getCaseIdFromHash()) {
      syncHash(null, { replace: true });
    }

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
    lastTrigger = null;
  };

  document.querySelectorAll('[data-open-case]').forEach((trigger) => {
    const prewarm = () => {
      const caseId = trigger.getAttribute('data-open-case');
      const modal = document.querySelector(`[data-case-modal="${caseId}"]`);
      hydrateModalImages(modal, 12);
    };
    trigger.addEventListener('pointerenter', prewarm, { once: true });
    trigger.addEventListener('focus', prewarm, { once: true });
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openModal(trigger.getAttribute('data-open-case'), trigger);
    });
  });

  document.querySelectorAll('[data-next-case]').forEach((nextBtn) => {
    const prewarmNext = () => {
      const nextId = nextBtn.getAttribute('data-next-case');
      const modal = document.querySelector(`[data-case-modal="${nextId}"]`);
      hydrateModalImages(modal, 12);
    };
    nextBtn.addEventListener('pointerenter', prewarmNext, { once: true });
    nextBtn.addEventListener('focus', prewarmNext, { once: true });
    nextBtn.addEventListener('click', (event) => {
      event.preventDefault();
      const nextId = nextBtn.getAttribute('data-next-case');
      openModal(nextId, undefined, { replaceHistory: true });
    });
  });

  document.querySelectorAll('[data-case-modal]').forEach((modal) => {
    modal.addEventListener('scroll', () => updateModalProgress(modal), { passive: true });
    modal.querySelectorAll('[data-close-modal]').forEach((closer) => {
      closer.addEventListener('click', () => closeModal());
    });
  });

  window.addEventListener('resize', () => {
    if (activeModal) updateModalProgress(activeModal);
  });

  const handleHashNavigation = () => {
    const hashCase = getCaseIdFromHash();
    if (hashCase) {
      if (!activeModal || activeModal.getAttribute('data-case-modal') !== hashCase) {
        openModal(hashCase, null, { updateHistory: false });
      }
    } else if (activeModal) {
      closeModal({ updateHistory: false });
    }
  };

  window.addEventListener('hashchange', handleHashNavigation);
  window.addEventListener('popstate', handleHashNavigation);

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const lightbox = document.querySelector('[data-lightbox]');
    if (lightbox && !lightbox.hidden) return;
    if (activeModal) {
      closeModal();
    }
  });

  // Open directly if URL already has #case-kafedra / #case-fsnst / #case-kontsentrat
  const initialCase = getCaseIdFromHash();
  if (initialCase) {
    openModal(initialCase, null, { updateHistory: false });
  }
}

function initImageLightbox() {
  const lightbox = document.querySelector('[data-lightbox]');
  if (!lightbox) return;

  const imgEl = lightbox.querySelector('[data-lightbox-img]');
  const captionEl = lightbox.querySelector('[data-lightbox-caption]');
  const closeBtn = lightbox.querySelector('.lightbox__close');
  let lastFocused = null;

  const ZOOMABLE_SELECTORS = [
    '.kaf-hero__feed img',
    '.kaf-01__old-feed',
    '.kaf-02__carousel',
    '.kaf-03__card img',
    '.kaf-04__slide',
    '.kaf-05__visual img',
    '.kaf-06__phone',
    '.kaf-07__screens img',
    '.kaf-08__cert',
    '.kaf-09__stickers',
    '.fm-hero__tile img',
    '.fm-context__old-feed',
    '.fm-system__poster',
    '.km-hero__media img',
    '.km-01__shelf',
    '.km-02__bg',
    '.km-03__right img',
    '.km-04__left img',
    '.km-04__photo img',
    '.km-05__guy img',
    '.km-05__posters img',
    '.km-06__inset img',
    '.km-06__center img',
    '.km-06__cell',
  ].join(', ');

  const openLightbox = (sourceImg) => {
    const src = sourceImg.currentSrc || sourceImg.getAttribute('src') || sourceImg.dataset.src;
    if (!src) return;
    lastFocused = document.activeElement;
    imgEl.src = src;
    const altText = sourceImg.getAttribute('alt') || '';
    imgEl.alt = altText;
    captionEl.textContent = altText;
    captionEl.hidden = !altText;
    lightbox.hidden = false;
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    imgEl.removeAttribute('src');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
    lastFocused = null;
  };

  document.querySelectorAll(ZOOMABLE_SELECTORS).forEach((img) => {
    img.setAttribute('data-lightbox-trigger', '');
    img.addEventListener('click', (event) => {
      // Ignore click right after horizontal drag scroll
      const hscroll = img.closest('[data-hscroll]');
      if (hscroll && hscroll.classList.contains('is-dragging')) return;
      event.stopPropagation();
      openLightbox(img);
    });
  });

  lightbox.querySelectorAll('[data-lightbox-close]').forEach((closer) => {
    closer.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !lightbox.hidden) {
      event.stopImmediatePropagation();
      closeLightbox();
    }
  });
}

function initHorizontalCarousels() {
  const containers = document.querySelectorAll('[data-hscroll]');
  if (!containers.length) return;

  containers.forEach((el) => {
    // Mouse wheel -> horizontal scroll when the container overflows horizontally
    el.addEventListener(
      'wheel',
      (event) => {
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll <= 2) return;

        // Normalize wheel delta across pixel, line, and page modes
        let rawDelta =
          Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        if (rawDelta === 0) return;
        if (event.deltaMode === 1) rawDelta *= 32;
        else if (event.deltaMode === 2) rawDelta *= el.clientWidth * 0.85;

        const atStart = el.scrollLeft <= 1 && rawDelta < 0;
        const atEnd = el.scrollLeft >= maxScroll - 1 && rawDelta > 0;
        if (atStart || atEnd) return;

        event.preventDefault();
        event.stopPropagation();
        el.scrollLeft += rawDelta;
      },
      { passive: false }
    );

    // Click-and-drag scrolling for desktop mouse users
    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;

    el.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      if (el.scrollWidth - el.clientWidth <= 2) return;
      isDragging = true;
      startX = event.clientX;
      startScrollLeft = el.scrollLeft;
      el.classList.add('is-dragging');
      el.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    el.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      const dx = event.clientX - startX;
      el.scrollLeft = startScrollLeft - dx;
    });

    const stopDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      el.classList.remove('is-dragging');
      if (event.pointerId !== undefined && el.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
    };

    el.addEventListener('pointerup', stopDrag);
    el.addEventListener('pointercancel', stopDrag);
  });
}

function initCopyEmail() {
  const buttons = document.querySelectorAll('[data-copy-email]');
  if (!buttons.length) return;

  const copyText = async (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      return true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(ta);
    }
  };

  buttons.forEach((btn) => {
    let resetTimer = null;
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      if (!email) return;
      await copyText(email);
      const lang = document.documentElement.lang === 'en' ? 'en' : 'uk';
      const copiedLabel = TRANSLATIONS[lang]?.emailCopied || 'Скопійовано ✓';
      btn.textContent = copiedLabel;
      btn.classList.add('is-copied');
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.textContent = email;
        btn.classList.remove('is-copied');
        resetTimer = null;
      }, 1800);
    });
  });
}

function initFarewellLights() {
  const wrap = document.querySelector('[data-farewell-wrap]');
  const goo = document.querySelector('[data-farewell-goo]');
  if (!wrap || !goo) return;

  const blobEls = Array.from(goo.querySelectorAll('.slime-blob'));
  if (!blobEls.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // 8 liquid metaball blobs (2 per color: lime, pink, orange, dark-green)
  // Closely paired blobs stretch bridges and merge into each other via the SVG goo filter
  const configs = [
    { x: 0.16, y: 0.52, lerp: 0.13, ox: -0.045, oy: -0.06, phase: 0.0, speed: 0.72, idleX: 0.18, idleAmp: 0.12 },
    { x: 0.21, y: 0.44, lerp: 0.085, ox: -0.015, oy: 0.11, phase: 0.9, speed: 0.88, idleX: 0.24, idleAmp: 0.14 },
    { x: 0.40, y: 0.48, lerp: 0.105, ox: 0.035, oy: 0.07, phase: 1.8, speed: 0.68, idleX: 0.42, idleAmp: 0.13 },
    { x: 0.45, y: 0.56, lerp: 0.068, ox: 0.012, oy: -0.10, phase: 2.6, speed: 0.82, idleX: 0.47, idleAmp: 0.15 },
    { x: 0.63, y: 0.54, lerp: 0.082, ox: -0.025, oy: 0.12, phase: 3.4, speed: 0.62, idleX: 0.64, idleAmp: 0.13 },
    { x: 0.68, y: 0.45, lerp: 0.055, ox: 0.048, oy: -0.05, phase: 4.2, speed: 0.78, idleX: 0.69, idleAmp: 0.14 },
    { x: 0.84, y: 0.48, lerp: 0.065, ox: 0.065, oy: -0.08, phase: 5.0, speed: 0.56, idleX: 0.84, idleAmp: 0.11 },
    { x: 0.79, y: 0.58, lerp: 0.046, ox: -0.055, oy: 0.09, phase: 5.8, speed: 0.70, idleX: 0.78, idleAmp: 0.12 },
  ];

  const blobs = blobEls.map((el, i) => ({
    el,
    vx: 0,
    vy: 0,
    burstScale: 1,
    ...(configs[i] || configs[0]),
  }));

  const positionStatic = () => {
    const w = goo.clientWidth || wrap.clientWidth || 1200;
    const h = goo.clientHeight || wrap.clientHeight || 220;
    blobs.forEach((b) => {
      b.el.style.transform = `translate3d(${(b.x * w).toFixed(1)}px, ${(b.y * h).toFixed(1)}px, 0) translate(-50%, -50%)`;
    });
  };

  positionStatic();
  if (reducedMotion.matches) return;

  let pointerActive = false;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let pointerTimeout = null;
  let isPressed = false;
  let pressCharge = 0;
  let burstCooldown = 0;
  let isVisible = true;
  let rafId = null;

  const isNearFarewell = (clientY) => {
    const rect = wrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    const verticalDist =
      clientY < rect.top ? rect.top - clientY : clientY > rect.bottom ? clientY - rect.bottom : 0;
    return verticalDist <= 340;
  };

  const updatePointer = (clientX, clientY, { force = false } = {}) => {
    const rect = wrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (!force && !isNearFarewell(clientY)) {
      if (!isPressed) pointerActive = false;
      return;
    }
    pointerActive = true;
    pointerX = Math.min(Math.max((clientX - rect.left) / rect.width, -0.04), 1.04);
    pointerY = Math.min(Math.max((clientY - rect.top) / rect.height, -0.1), 1.1);

    if (pointerTimeout) clearTimeout(pointerTimeout);
    if (!isPressed) {
      pointerTimeout = setTimeout(() => {
        if (!isPressed) pointerActive = false;
      }, 3200);
    }
  };

  const releaseBurst = () => {
    if (!isPressed) return;
    isPressed = false;

    const power = 0.65 + pressCharge * 0.9;
    pressCharge = 0;
    burstCooldown = 26;

    blobs.forEach((b, i) => {
      // Spread 8 blobs across full 360deg with slight randomness so they explode outward organically
      const baseAngle = (i / blobs.length) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
      const speedX = (0.045 + Math.random() * 0.032) * power;
      const speedY = (0.14 + Math.random() * 0.1) * power;
      b.vx = Math.cos(baseAngle) * speedX;
      b.vy = Math.sin(baseAngle) * speedY;
      b.burstScale = 1.32 + Math.random() * 0.18;
    });

    if (pointerTimeout) clearTimeout(pointerTimeout);
    pointerTimeout = setTimeout(() => {
      if (!isPressed) pointerActive = false;
    }, 3200);
  };

  window.addEventListener(
    'pointermove',
    (event) => {
      if (!isVisible) return;
      updatePointer(event.clientX, event.clientY, { force: isPressed });
    },
    { passive: true }
  );

  wrap.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    isPressed = true;
    pressCharge = 0.25;
    burstCooldown = 0;
    updatePointer(event.clientX, event.clientY, { force: true });
    if (pointerTimeout) clearTimeout(pointerTimeout);
  });

  window.addEventListener('pointerup', releaseBurst);
  window.addEventListener('pointercancel', releaseBurst);
  window.addEventListener('blur', releaseBurst);

  window.addEventListener('pointerleave', () => {
    if (!isPressed) pointerActive = false;
  });

  const tick = (now) => {
    if (!isVisible) {
      rafId = null;
      return;
    }
    const t = now * 0.001;
    const w = goo.clientWidth || wrap.clientWidth || 1200;
    const h = goo.clientHeight || wrap.clientHeight || 220;

    if (isPressed) {
      pressCharge = Math.min(pressCharge + 0.028, 1);
    }
    if (burstCooldown > 0) {
      burstCooldown -= 1;
    }

    blobs.forEach((b, i) => {
      if (isPressed) {
        // Pull tightly into the cursor and compress into a pulsing slime core
        const tightAngle = t * (3.2 + (i % 4) * 0.5) + b.phase;
        const jitterR = 0.006 * (1 - pressCharge * 0.65);
        const targetX = pointerX + Math.cos(tightAngle) * jitterR;
        const targetY = pointerY + Math.sin(tightAngle) * (jitterR * 3.5);
        b.vx *= 0.65;
        b.vy *= 0.65;
        b.x += (targetX - b.x) * 0.22;
        b.y += (targetY - b.y) * 0.22;
        const targetCompress = 0.54 - pressCharge * 0.1;
        b.burstScale += (targetCompress - b.burstScale) * 0.16;
      } else {
        // Apply burst momentum with fluid damping
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.89;
        b.vy *= 0.89;

        // Soft elastic bounce inside text bounds so scattered blobs stay visible in letters
        if (b.x < 0.02) { b.x = 0.02; b.vx = Math.abs(b.vx) * 0.6; }
        if (b.x > 0.98) { b.x = 0.98; b.vx = -Math.abs(b.vx) * 0.6; }
        if (b.y < 0.05) { b.y = 0.05; b.vy = Math.abs(b.vy) * 0.6; }
        if (b.y > 0.95) { b.y = 0.95; b.vy = -Math.abs(b.vy) * 0.6; }

        let targetX;
        let targetY;
        if (pointerActive) {
          const angle = t * (1.05 + (i % 4) * 0.22) + b.phase;
          targetX = pointerX + b.ox + Math.cos(angle) * (0.025 + (i % 3) * 0.012);
          targetY = pointerY + b.oy + Math.sin(angle * 1.25) * (0.14 + (i % 3) * 0.04);
        } else {
          targetX = b.idleX + Math.sin(t * b.speed + b.phase) * b.idleAmp;
          targetY = 0.5 + Math.cos(t * (b.speed * 1.15) + b.phase) * 0.24;
        }

        // Hold back attraction briefly right after release so the scatter flies freely
        const attractScale = burstCooldown > 0 ? 0.15 : 1;
        const factor = (pointerActive ? b.lerp : 0.032) * attractScale;
        b.x += (targetX - b.x) * factor;
        b.y += (targetY - b.y) * factor;
        b.burstScale += (1 - b.burstScale) * 0.11;
      }

      // Organic squish/stretch + speed-driven elongation during scatter
      const speedMag = Math.hypot(b.vx * 3.5, b.vy);
      const sx = (1 + 0.22 * Math.sin(t * 1.2 + b.phase) + speedMag * 0.9) * b.burstScale;
      const sy = (1 + 0.2 * Math.cos(t * 0.95 + b.phase * 1.3) - speedMag * 0.35) * b.burstScale;
      const rot = speedMag > 0.03
        ? (Math.atan2(b.vy, b.vx * 3.5) * 180) / Math.PI
        : Math.sin(t * 0.7 + b.phase) * 28;

      b.el.style.transform =
        `translate3d(${(b.x * w).toFixed(1)}px, ${(b.y * h).toFixed(1)}px, 0) ` +
        `translate(-50%, -50%) rotate(${rot.toFixed(1)}deg) scale(${Math.max(sx, 0.35).toFixed(3)}, ${Math.max(sy, 0.35).toFixed(3)})`;
    });

    rafId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (rafId === null && isVisible) {
      rafId = requestAnimationFrame(tick);
    }
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) start();
      },
      { rootMargin: '240px 0px' }
    );
    io.observe(wrap);
  }

  start();
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = getSavedLanguage();
  if (savedLang !== 'uk') {
    setLanguage(savedLang, { persist: false });
  }

  const roleEl = document.querySelector('.hero__role');
  if (roleEl) {
    animateRoleTyping(roleEl, TRANSLATIONS[savedLang].heroRole, 520);
  }

  initAutoScrollFeed();
  initSkovorodaEscape();
  initBananaSticker();
  initAboutPhotoReactions();
  initImageLightbox();
  initCaseModals();
  initHorizontalCarousels();
  initCopyEmail();
  initFarewellLights();

  document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
