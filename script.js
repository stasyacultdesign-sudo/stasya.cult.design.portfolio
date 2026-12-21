'use strict';

const TRANSLATIONS = {
  uk: {
    title: 'Литвиненко Станіслава Лесіївна — Graphic & Communication Designer',
    navAbout: 'ПРО МЕНЕ',
    navCases: 'КЕЙСИ',
    navContacts: 'КОНТАКТИ',
    navWrite: 'НАПИСАТИ',
    heroName: 'ЛИТВИНЕНКО<br>СТАНІСЛАВА ЛЕСІЇВНА',
    heroRole: 'GRAPHIC & COMMUNICATION DESIGNER • ART DIRECTION • PACKAGING',
    ctaCases: 'Дивитись кейси ↓',
    ctaWork: 'Part-time / Проєкти',
    heroQuote:
      'Дизайн – це зрозуміти,<br>як мислить аудиторія,<br>і перекласти це візуально.',
    heroBio:
      'Я графічна дизайнерка з бекграундом у соціології <em>(НаУКМА)</em>. Замість творчого хаосу я вибудовую зрозумілі правила: препарую контекст, тримаю сітку і перекладаю складні сенси у візуал, який не губиться ні в стрічці, ні на полиці.',
    casesHeading: 'Дивіться кейси',
    kafedraMeta: 'SMM DESIGN SYSTEM • ART DIRECTION • 2026',
    kafedraTitle: 'КАФЕДРА СОЦІОЛОГІЇ<br>НаУКМА',
    kafedraDesc:
      'Як перетворити хаотичну університетську сторінку<br>на цілісний медіапродукт із 64+ тис. органічних переглядів<br>– і вивести стиль у друк (сертифікати з тисненням та мерч).',
    kafedraStat1: 'переглядів<br>за 90 днів (+59,6%)',
    kafedraStat2: 'приріст читачів<br>(з 478 до 534)',
    caseMore: 'Детальніше про кейс',
    fsnstMeta: 'ART DIRECTION • DESIGN SYSTEM • SMM STRATEGY • 2026',
    fsnstTitle: '<span class="fsnst__title-accent">ФСНСТ</span> НаУКМА',
    fsnstDesc:
      'Візуальна система з нуля для цілого факультету: <br>Tone of Voice, правила роботи з образами <br>та конструктор у Figma, у якому команда збирає <br>пост за 20-30 хвилин.',
    kontsMeta: 'PACKAGING DESIGN·BRAND IDENTITY·ILLUSTRATION·2026',
    kontsDesc:
      'Концепт пакування натуральних чипсів для Gen Z: <br>контрольований конфлікт крафту й неонового панку <br>щоб пробити «банерну сліпоту» <br>полиць здорового харчування.',
    aboutHeading: 'ДО СПРАВИ',
    aboutP1:
      'Шукаю команду або проєкти формату <strong>part-time</strong>, <br>де цінують системність, живий діалог без канцеляриту <br>й дизайн із характером.',
    aboutP2:
      'Найкраще працюю там, де треба навести лад у хаосі <br>або зробити складне зрозумілим:',
    aboutList:
      '<li><strong>SMM-системи та шаблони у Figma,</strong> <br>які не ламаються в руках команди;</li><li><strong>візуалізація досліджень, даних і текстів</strong> <br>для НГО, EdTech та медіа;</li><li><strong>пакування, мерч і поліграфія</strong> <br>– від концепту до технічної підготовки під друк.</li>',
    aboutP3:
      'Якщо вам потрібна дизайнерка, яка не просто <br>«посуне макет», а розбереться в контексті <br>й збере робочу систему – пишіть.',
    aboutTools: 'Інструменти',
    aboutFarewell: 'ДО ЗУСТРІЧі!',
    footerBlogLabel: 'Блог про пакування та візуал:',
    modalClose: 'Закрити кейс',

    // Kafedra Case Study Modal
    kafHeroTitle: 'КАФЕДРА СОЦІОЛОГІЇ<br>НаУКМА',
    kafHeroSubtitle: 'редизайн соцмереж<br>та візуальна система',
    kafHeroDesc:
      'Комплексний редизайн, уніфікація візуальної мови <br>та артдирекшн цифрової репрезентації кафедри <br>соціології Києво-Могилянської академії <br>(НаУКМА, 2026), спрямовані на перетворення <br>сторінки на цілісний медіапродукт.',
    kafHeroRole:
      '<strong>Роль:</strong> Head of SMM &amp; Lead Graphic Designer <br>(артдирекшн, конструювання дизайн-системи, <br>верстка ключових каруселей та фінальне редакційне вичитування)',
    kaf01Heading: 'КОНТЕКСТ І ПРОБЛЕМА',
    kaf01P1:
      '<strong>Було:</strong> Попри високу якість самого освітнього продукту, <br>сторінка кафедри не мала єдиної візуальної мови, через що кожен <br>допис створювався ситуативно в хаотичних палітрах, шрифтах і <br>форматах – від випадкових знімків з аудиторій до відверто <br>несумісних шаблонів. Як наслідок, змістовний академічний контент <br>розчинявся в алгоритмічній стрічці й не генерував органічного <br>поширення.',
    kaf01P2:
      '<strong>Задача:</strong> Очолити <em>SMM</em>-команду та, відштовхуючись від наявного <br>візуального імпульсу, «вичистити» його від випадкових нашарувань <br>і перетворити на відтворювану дизайн-систему для структурування <br>освітнього контенту й інституційних новин.',
    kaf01P3:
      '<strong>Мої зони відповідальності:</strong> делегування й розподіл завдань, <br>формалізація правил верстки у Figma, онбординг і навчання <br>нових дизайнерок/-ів, виробництво ключових каруселей <br>та фінальний контроль якості (art direction).',
    kaf02Heading: 'ВІЗУАЛЬНА СИСТЕМА',
    kaf02Desc:
      'Побудувала стиль на контрасті глибокого синього та світлого кольорів <br>з двома акцентними кольорами. Єдина типографіка, велика наскрізна <br>нумерація слайдів та чіткі правила роботи з фото дозволяють <br>поєднувати академічні анонси з попкультурними темами.',
    kaf02FontsLabel: 'ШРИФТИ:',
    kaf03Heading: 'АДАПТАЦІЯ ПІД РІЗНІ ФОРМАТИ',
    kaf03Cap1:
      '<strong>Інституційні новини:</strong> шаблони <br>для захистів дисертацій і подій, <br>що зберігають серйозність бренду.',
    kaf03Cap2:
      '<strong>Наукпоп і дослідження:</strong> верстка <br>для перекладу складних соціологічних <br>текстів у формат каруселей.',
    kaf03Cap3:
      '<strong>Залучення аудиторії:</strong> візуальні метафори <br>та інтерактивні рубрики для органічного <br>поширення серед студентів.',
    kaf04Heading: 'ВІЗУАЛІЗАЦІЯ СОЦІОЛОГІЧНИХ<br>ДОСЛІДЖЕНЬ',
    kaf04Desc:
      'Академічні соцмережі зазвичай грішать «стінами» сухого тексту. <br>У серії за дисертацією Едема Галімова я перевела цифри опитувань <br>у графіки в кольорах кафедри та розбила висновки на короткі картки.',
    kaf05Heading: 'РИТМ, ТИПОГРАФІКА ТА МЕТАФОРИ',
    kaf05P1:
      'На обкладинку виносимо <br>чіпку візуальну метафору <br>й коротке питання, <br>щоб зупинити скрол.',
    kaf05P2:
      'Усередині каруселі <br>чергуємо темні та світлі <br>фони, щоб око <br>не втомлювалося <br>від тексту.',
    kaf06Heading: 'СТРІЧКА ПІСЛЯ<br>ВПРОВАДЖЕННЯ СИСТЕМИ',
    kaf06List:
      '<li>Єдина візуальна ідентичність у постах та Highlights.</li><li>Чітке розмежування інформаційних і розважальних рубрик <br>без візуального шуму.</li><li>Прискорення виробництва контенту командою завдяки <br>зафіксованим шаблонам у Figma.</li>',
    kaf07Heading:
      'РЕЗУЛЬТАТИ<br><span class="kaf-07__subhead">(ОРГАНІЧНЕ ЗРОСТАННЯ ЗА 90 ДНІВ)</span>',
    kaf07Label1: '– переглядів за 90 днів (+59,6%)',
    kaf07Label2: '– приріст читачів (із 478 до 534 підписників)',
    kaf07Unit1: 'переглядів',
    kaf07Unit2: 'лайк',
    kaf07Unit3: 'пересилань',
    kaf07Sublabel: '– результат каруселі «Як пережити сесію?»',
    kaf07Note:
      'Понад 95% взаємодій на сторінці генерують саме графічні каруселі, <br>а половину охоплень забезпечують репости серед непідписників.',
    kaf08Heading: 'ПОЛІГРАФІЯ:<br>СЕРТИФІКАТИ',
    kaf08Lead:
      '<strong>Нагородні сертифікати (препрес і тиснення фольгою)</strong> <br>Серія іменних дипломів для спільних конкурсів <br>кафедри соціології НаУКМА та КМІС <br><em>імені Валерія Хмелька й Володимира Оссовського (2026).</em>',
    kaf08List:
      '<li><strong>Візуал:</strong> бароковий орнаментальний каркас <br>(відсилка до 400-річної історії Академії), <br>графічні портрети соціологів <br>та каліграфічний акцент на іменах переможниць.</li><li><strong>Технічна реалізація:</strong> розділення візуалу <br>для магістерського (темна база + срібне тиснення) <br>й бакалаврського (світла база + чорне тиснення) рівнів; <br>повна додрукарська підготовка макетів <br>під вибіркове тиснення фольгою та супровід у друкарні.</li>',
    kaf09Heading: 'ПОЛІГРАФІЯ:<br>НАЛІПКИ',
    kaf09Lead:
      '<strong>Мерч для спільноти (стікерпак з висічкою)</strong> <br>Стікерпак, побудований на локальних кодах <br>і професійному гуморі соціологів <br>(«мультипарадигма», «соціологічна оптика», <br>архітектурна графіка корпусу НаУКМА).',
    kaf09List:
      '<li><strong>Задача:</strong> посилити відчуття приналежності <br>серед студентів та абітурієнтів <br>без шаблонного офіціозу.</li><li><strong>Технічна реалізація:</strong> векторна ілюстрація, <br>підготовка контурів порізки (kiss-cut) <br>та кольороподіл під друк.</li>',

    // FSNST Case Study Modal
    fmHeroTitle:
      'МАСШТАБУВАННЯ:<br>РЕДИЗАЙН ФАКУЛЬТЕТУ<br>(<span class="fm-hero__accent">ФСНСТ</span>)',
    fmHeroDesc1:
      'Комплексна розробка візуальної айдентики, <br>комунікаційної стратегії та модульних шаблонів <br>для Факультету соціальних наук і соціальних технологій <br>Києво-Могилянської академії.',
    fmHeroDesc2:
      'Проєкт став наступним етапом масштабування після <br>редизайну кафедри соціології.',
    fmHeroRole:
      '<strong>Роль:</strong> Head of SMM &amp; Art Director <br>(дизайн-система з нуля, гайдлайн і Tone of Voice, <br>бібліотека шаблонів у Figma, організація процесів команди)',
    fmContextHeading: 'КОНТЕКСТ І ПРОБЛЕМА',
    fmContextP1:
      '<strong>Контекст:</strong> ФСНСТ об’єднує три напрями <br>(соціологія, політологія, PR), деканат і студентські ініціативи. <br>Сторінка має працювати як єдина «комунікаційна парасолька» <br>та інформаційний хаб, щоб події не губилися в локальних чатах <br>і розсилках.',
    fmContextP2:
      '<strong>Було:</strong> Попередня стрічка не мала зафіксованих норм: <br>випадкові шрифти, неунормовані кольори, несумісні формати <br>й відсутність ієрархії створювали візуальний шум. <br>Через складність ручної верстки студентські SMM-команди <br>швидко вигорали.',
    fmContextP3:
      '<strong>Задача:</strong> Спроєктувати з нуля стриману інституційну систему, <br>позбавлену бюрократичного офіціозу, та алгоритмізувати <br>виробництво контенту так, щоб будь-який дизайнер команди <br>збирав типовий макет у Figma за 20-30 хвилин.',
    fmContextP4:
      '<strong>Комунікаційна рамка (Tone of Voice):</strong> <br>Архетип «Сучасний літописець + Деканат, близький до студентства» <br>– інклюзивна мова, активна дія та чітка навігація без канцеляриту <br>й вузьколокального сленгу однієї кафедри.',
    fmSystemHeading: 'ВІЗУАЛЬНА СИСТЕМА',
    fmSystemP1:
      '<strong>Каркас і навігація:</strong> Тонка периметральна рамка, <br>яку «пробивають» ключові акценти; фіксований логотип ФСНСТ <br>у правому нижньому куті та 10-променева геральдична зірка <br>для керування траєкторією погляду.',
    fmSystemP2:
      '<strong>Моногарнітурна типографіка:</strong> Виключно <span class="fm-kyiv-sample">Kyiv Type Sans</span> <br>без сторонніх шрифтів – ієрархія тримається на масштабі, <br>жирності та контрасті трьох базових кольорів <br>(глибокий академічний синій, світлий паперовий, <br>вохристий жовтий).',
    fmSystemP3:
      '<strong>Логіка образів:</strong> Чіткий розподіл за типом події <br>– реальні фото для персоналізованих приводів <br>(лекції, нагородження) та історичні постаті <br>(бібліотека у Figma) для загальних оголошень.',
    fmSystemP4:
      '<strong>AI Hygiene:</strong> Сувора заборона генеративних ШІ-ілюстрацій; <br>інструменти ШІ дозволені виключно для технічної ретуші та <br>відновлення країв реальних фото й архівних сканів.',

    // Kontsentrat Case Study Modal
    kmHeroDesc:
      '<p>Дизайн пакування та візуальна айдентика. <br>Концепт пакування натуральних фруктових <br>чипсів для аудиторії Gen Z.</p><p>Айдентика побудована на контрольованому <br>візуальному конфлікті крафту та панку, <br>щоб пробити «банерну сліпоту» <br>полиць здорового харчування.</p>',
    kmHeroRole:
      '<strong>Роль:</strong> Graphic Designer <br>(стратегія, дизайн пакування, векторна ілюстрація, додрукарська верстка)',
    kmHeroConcept: 'Концепт · 2026',
    km01Heading: '1. КОНТЕКСТ І ПРОБЛЕМА',
    km01P1:
      '<strong>Проблема:</strong> Здорові снеки на полицях зазвичай <br>використовують стерильний еко-мінімалізм. <br>Для аудиторії Gen Z це створює «банерну сліпоту»: <br>продукт зчитується як нудна дієтична добавка, <br>а не бажана покупка.',
    km01P2:
      '<strong>Задача:</strong> Перетворити фруктові чипси <br>з «корисної звички» на сміливий <br>соціальний аксесуар, зберігши <br>відчуття натуральності продукту.',
    km02Heading: '2. ВІЗУАЛЬНА СИСТЕМА',
    km02Copy:
      '<strong>Контрольований візуальний конфлікт:</strong> <br>Система побудована на зіткненні <br>натуральної крафтової фактури <br>з неоновою панк-естетикою <br>(принцип апосематизму <br>– яскравого сигналу, який неможливо <br>проігнорувати на полиці).',
    km02Fonts: 'Шрифти: <strong class="km-02__akt">Akt</strong>',
    km02Palette: 'Колірна гама:',
    km02Kraft: 'КРАФТ',
    km03Heading: '3. ЛІНІЙКА СМАКІВ',
    km03Copy:
      '<strong>Масштабування системи:</strong> <br>Єдина композиційна сітка й фіксована <br>типографіка тримають впізнаваність бренду, <br>а зміна ілюстрації та неонових акцентів <br>миттєво диференціює смаки в лінійці.',
    km04Heading: '4. ТЕХНІЧНА ВЕРСТКА',
    km04Copy:
      '<strong>Дисципліна поліграфії:</strong> Зворот пакування <br>спроєктований із фокусом на читабельність <br>дрібного кегля на крафтовій текстурі: чітка <br>ієрархія складу, таблиця харчової цінності <br>(GDA) та технічні знаки маркування.',
    km05Heading: '5. ВЕКТОРНА ІЛЮСТРАЦІЯ',
    km05Copy:
      '<strong>Кастомна графіка (Adobe Illustrator):</strong> <br>Замість стокових фото фруктів розроблено серію контрастних векторних <br>ілюстрацій із зернистою текстурою, які працюють і на пакуванні, <br>і як самостійні елементи мерчу чи соцмереж.',
    km06Heading: '6. ПРОДУКТ',
    km06Copy:
      '<strong>Соціальний контекст:</strong> <br>У реальному просторі пакування <br>працює як візуальний маркер <br>ідентичності – контрастний, <br>тактильний і впізнаваний <br>поза межами полиці <br>супермаркету.',
  },
  en: {
    title: 'Stanislava Lytvynenko — Graphic & Communication Designer',
    navAbout: 'ABOUT',
    navCases: 'CASES',
    navContacts: 'CONTACTS',
    navWrite: 'CONTACT',
    heroName: 'LYTVYNENKO<br>STANISLAVA',
    heroRole: 'GRAPHIC & COMMUNICATION DESIGNER • ART DIRECTION • PACKAGING',
    ctaCases: 'View cases ↓',
    ctaWork: 'Part-time / Projects',
    heroQuote:
      'Design is understanding<br>how the audience thinks,<br>and translating it visually.',
    heroBio:
      'I am a graphic designer with a background in sociology <em>(NaUKMA)</em>. Instead of creative chaos, I build clear systems: dissecting context, holding the grid, and turning complex ideas into visuals that stand out both in the feed and on the shelf.',
    casesHeading: 'View cases',
    kafedraMeta: 'SMM DESIGN SYSTEM • ART DIRECTION • 2026',
    kafedraTitle: 'SOCIOLOGY DEPARTMENT<br>NaUKMA',
    kafedraDesc:
      'Turning a chaotic university social page into a cohesive<br>media product with 64K+ organic views – and extending<br>the identity into print (embossed certificates &amp; merch).',
    kafedraStat1: 'views<br>in 90 days (+59.6%)',
    kafedraStat2: 'follower growth<br>(from 478 to 534)',
    caseMore: 'View case study',
    fsnstMeta: 'ART DIRECTION • DESIGN SYSTEM • SMM STRATEGY • 2026',
    fsnstTitle: '<span class="fsnst__title-accent">FSNST</span> NaUKMA',
    fsnstDesc:
      'A visual system built from scratch for an entire faculty: <br>Tone of Voice, imagery guidelines, <br>and a Figma builder enabling the team to assemble <br>a post in 20–30 minutes.',
    kontsMeta: 'PACKAGING DESIGN·BRAND IDENTITY·ILLUSTRATION·2026',
    kontsDesc:
      'Packaging concept for natural fruit chips for Gen Z: <br>a controlled clash of raw kraft and neon punk <br>to break through the “banner blindness” <br>of healthy snack shelves.',
    aboutHeading: 'TO THE POINT',
    aboutP1:
      'Looking for a team or <strong>part-time</strong> projects <br>that value systems thinking, honest dialogue without jargon, <br>and design with character.',
    aboutP2:
      'I work best where chaos needs structure <br>or complex ideas need visual clarity:',
    aboutList:
      '<li><strong>SMM systems &amp; Figma templates</strong> <br>that never break in the team’s hands;</li><li><strong>research, data &amp; editorial visualization</strong> <br>for NGOs, EdTech, and media;</li><li><strong>packaging, merch &amp; print</strong> <br>– from concept to press-ready prepress.</li>',
    aboutP3:
      'If you need a designer who won’t just <br>“push pixels”, but will dissect the context <br>and build a working system – reach out.',
    aboutTools: 'Tools',
    aboutFarewell: 'SEE YOU SOON!',
    footerBlogLabel: 'Packaging & visual blog:',
    modalClose: 'Close case study',

    // Kafedra Case Study Modal
    kafHeroTitle: 'SOCIOLOGY DEPARTMENT<br>NaUKMA',
    kafHeroSubtitle: 'social media redesign<br>&amp; visual system',
    kafHeroDesc:
      'Comprehensive redesign, visual language unification, <br>and art direction of the digital presence for the <br>Department of Sociology at Kyiv-Mohyla Academy <br>(NaUKMA, 2026), transforming the page into <br>a cohesive media product.',
    kafHeroRole:
      '<strong>Role:</strong> Head of SMM &amp; Lead Graphic Designer <br>(art direction, design system architecture, <br>key carousel layout &amp; final editorial review)',
    kaf01Heading: 'CONTEXT & PROBLEM',
    kaf01P1:
      '<strong>Before:</strong> Despite the high quality of its academic program, <br>the department’s page lacked a unified visual language: every post <br>was assembled ad hoc with random palettes, typefaces, and formats <br>– from casual classroom snapshots to incompatible templates. <br>As a result, meaningful academic content got lost in the feed <br>and failed to generate organic sharing.',
    kaf01P2:
      '<strong>Goal:</strong> Lead the <em>SMM</em> team and refine the existing visual <br>spark into a clean, repeatable design system capable of structuring <br>educational content and institutional announcements alike.',
    kaf01P3:
      '<strong>Responsibilities:</strong> task delegation &amp; workflow management, <br>formalizing layout rules in Figma, onboarding and mentoring new <br>designers, crafting flagship carousels, and final art direction.',
    kaf02Heading: 'VISUAL SYSTEM',
    kaf02Desc:
      'Built on the contrast of deep academic navy and light paper tones <br>paired with two accent colors. Consistent typography, oversized slide <br>numbering, and clear photography rules bridge formal academic <br>announcements with pop-culture storytelling.',
    kaf02FontsLabel: 'FONTS:',
    kaf03Heading: 'FORMAT ADAPTATION',
    kaf03Cap1:
      '<strong>Institutional news:</strong> structured templates <br>for dissertation defenses and events <br>that preserve academic credibility.',
    kaf03Cap2:
      '<strong>Pop-science &amp; research:</strong> editorial layouts <br>translating dense sociological studies <br>into digestible carousel stories.',
    kaf03Cap3:
      '<strong>Audience engagement:</strong> visual metaphors <br>and interactive rubrics built for organic <br>sharing among students.',
    kaf04Heading: 'SOCIOLOGICAL RESEARCH<br>VISUALIZATION',
    kaf04Desc:
      'Academic social media often suffers from walls of dry text. <br>In a series based on Edem Halimov’s dissertation, I turned survey data <br>into branded charts and broke key takeaways into scannable cards.',
    kaf05Heading: 'RHYTHM, TYPOGRAPHY & METAPHORS',
    kaf05P1:
      'Covers feature a striking <br>visual metaphor and a <br>sharp question to stop <br>the scroll immediately.',
    kaf05P2:
      'Inside each carousel, we <br>alternate dark and light <br>backgrounds so the eye <br>never fatigues while <br>reading.',
    kaf06Heading: 'FEED AFTER<br>SYSTEM ROLLOUT',
    kaf06List:
      '<li>Unified visual identity across posts and Highlights.</li><li>Clear separation between informational and engaging rubrics <br>with zero visual clutter.</li><li>Faster team content production powered by locked <br>Figma templates.</li>',
    kaf07Heading:
      'RESULTS<br><span class="kaf-07__subhead">(90-DAY ORGANIC GROWTH)</span>',
    kaf07Label1: '– views in 90 days (+59.6%)',
    kaf07Label2: '– follower growth (from 478 to 534 followers)',
    kaf07Unit1: 'views',
    kaf07Unit2: 'likes',
    kaf07Unit3: 'shares',
    kaf07Sublabel: '– performance of the “How to Survive Finals?” carousel',
    kaf07Note:
      'Over 95% of all page interactions are driven by graphic carousels, <br>and half of the reach comes from shares among non-followers.',
    kaf08Heading: 'PRINT DESIGN:<br>CERTIFICATES',
    kaf08Lead:
      '<strong>Award certificates (prepress &amp; foil stamping)</strong> <br>A series of personalized diplomas for joint competitions <br>by NaUKMA Sociology Department &amp; KIIS <br><em>honoring Valeriy Khmelko &amp; Volodymyr Ossovskyi (2026).</em>',
    kaf08List:
      '<li><strong>Visuals:</strong> baroque ornamental framing <br>(referencing the Academy’s 400-year heritage), <br>graphic portraits of sociologists, <br>and calligraphic emphasis on laureates’ names.</li><li><strong>Production:</strong> distinct visual hierarchy for Master’s <br>(dark stock + silver foil) and Bachelor’s (light stock + <br>black foil) tiers; full prepress setup for selective <br>foil stamping and print-shop supervision.</li>',
    kaf09Heading: 'PRINT DESIGN:<br>STICKERS',
    kaf09Lead:
      '<strong>Community merch (kiss-cut sticker pack)</strong> <br>A sticker pack built on inside references <br>and sociologists’ professional humor <br>(“multiparadigm”, “sociological optics”, <br>and architectural line art of the NaUKMA campus).',
    kaf09List:
      '<li><strong>Goal:</strong> strengthen the sense of belonging <br>among students and applicants <br>without stiff institutional clichés.</li><li><strong>Production:</strong> custom vector illustration, <br>kiss-cut die-line preparation, <br>and print color separation.</li>',

    // FSNST Case Study Modal
    fmHeroTitle:
      'SCALING UP:<br>FACULTY REDESIGN<br>(<span class="fm-hero__accent">FSNST</span>)',
    fmHeroDesc1:
      'End-to-end visual identity, communication strategy, <br>and modular template library for the Faculty of <br>Social Sciences and Social Technologies <br>at Kyiv-Mohyla Academy.',
    fmHeroDesc2:
      'The project became the next scaling milestone following <br>the Sociology Department redesign.',
    fmHeroRole:
      '<strong>Role:</strong> Head of SMM &amp; Art Director <br>(design system from scratch, guidelines &amp; Tone of Voice, <br>Figma template library, team workflow setup)',
    fmContextHeading: 'CONTEXT & PROBLEM',
    fmContextP1:
      '<strong>Context:</strong> FSNST unites three disciplines (sociology, political <br>science, PR), the dean’s office, and student initiatives. <br>The page needed to serve as a unified communication umbrella <br>and information hub so events wouldn’t get lost across local <br>chats and mailing lists.',
    fmContextP2:
      '<strong>Before:</strong> The previous feed lacked standards: random fonts, <br>inconsistent colors, clashing formats, and no clear hierarchy <br>created visual noise. Manual layout complexity caused student <br>SMM teams to burn out quickly.',
    fmContextP3:
      '<strong>Goal:</strong> Design a restrained institutional system from scratch <br>free of bureaucratic stiffness, and systematize production so <br>any team designer can assemble a standard post in Figma <br>within 20–30 minutes.',
    fmContextP4:
      '<strong>Tone of Voice framework:</strong> <br>Archetype “Modern Chronicler + Student-Friendly Dean’s Office” <br>– inclusive language, active voice, and clear navigation free <br>of legalese or narrow single-department slang.',
    fmSystemHeading: 'VISUAL SYSTEM',
    fmSystemP1:
      '<strong>Frame &amp; navigation:</strong> A crisp perimeter frame broken by <br>key visual accents; a fixed FSNST badge in the bottom-right <br>corner and a 10-point heraldic star guiding the viewer’s eye.',
    fmSystemP2:
      '<strong>Single-family typography:</strong> Exclusively <span class="fm-kyiv-sample">Kyiv Type Sans</span> <br>with no extraneous fonts – hierarchy relies on scale, <br>weight, and contrast across three core colors <br>(deep academic navy, paper off-white, ochre yellow).',
    fmSystemP3:
      '<strong>Imagery logic:</strong> Clear split by event type – real photos <br>for personal occasions (lectures, awards) and historical <br>figures (curated Figma library) for general <br>announcements.',
    fmSystemP4:
      '<strong>AI Hygiene:</strong> Strict ban on generative AI illustrations; <br>AI tools are permitted strictly for technical retouching and <br>edge restoration of real photographs and archival scans.',

    // Kontsentrat Case Study Modal
    kmHeroDesc:
      '<p>Packaging design &amp; visual identity. <br>Packaging concept for natural fruit chips <br>tailored for a Gen Z audience.</p><p>The identity is built on a controlled <br>visual clash of raw kraft and punk, <br>designed to break through the “banner <br>blindness” of healthy snack shelves.</p>',
    kmHeroRole:
      '<strong>Role:</strong> Graphic Designer <br>(strategy, packaging design, vector illustration, prepress layout)',
    kmHeroConcept: 'Concept · 2026',
    km01Heading: '1. CONTEXT & PROBLEM',
    km01P1:
      '<strong>Problem:</strong> Healthy snacks on retail shelves almost <br>always default to sterile eco-minimalism. <br>For Gen Z, this creates “banner blindness”: <br>the product reads like a dull dietary supplement <br>rather than a desirable impulse buy.',
    km01P2:
      '<strong>Goal:</strong> Turn fruit chips from a <br>“healthy habit” into a bold social <br>accessory while keeping the authentic <br>feel of natural ingredients.',
    km02Heading: '2. VISUAL SYSTEM',
    km02Copy:
      '<strong>Controlled visual clash:</strong> <br>The system collides tactile raw <br>kraft paper with neon punk <br>aesthetics (the principle of <br>aposematism – a vivid warning <br>signal impossible to ignore <br>on the shelf).',
    km02Fonts: 'Fonts: <strong class="km-02__akt">Akt</strong>',
    km02Palette: 'Color palette:',
    km02Kraft: 'KRAFT',
    km03Heading: '3. FLAVOR LINEUP',
    km03Copy:
      '<strong>System scalability:</strong> <br>A unified compositional grid and locked <br>typography anchor brand recognition, <br>while shifting illustrations and neon <br>accents differentiate flavors instantly.',
    km04Heading: '4. TECHNICAL LAYOUT',
    km04Copy:
      '<strong>Print discipline:</strong> The back of the pouch <br>is engineered for crisp micro-typography <br>readability on kraft stock: structured <br>ingredients hierarchy, nutrition table <br>(GDA), and regulatory compliance marks.',
    km05Heading: '5. VECTOR ILLUSTRATION',
    km05Copy:
      '<strong>Custom artwork (Adobe Illustrator):</strong> <br>Instead of stock fruit photography, I crafted a high-contrast series of <br>grain-textured vector illustrations that work seamlessly on packaging <br>and double as standalone assets for merch and social media.',
    km06Heading: '6. PRODUCT',
    km06Copy:
      '<strong>Social context:</strong> <br>In real life, the packaging acts <br>as a visual identity marker – <br>high-contrast, tactile, and <br>instantly recognizable well <br>beyond the supermarket <br>aisle.',
  },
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

function setLanguage(lang) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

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
    const alt = origImg.getAttribute('alt') || 'Наліпка';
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
    stage.setAttribute('role', 'button');
    stage.setAttribute('tabindex', '0');
    stage.setAttribute('aria-label', `Відклеїти: ${alt}`);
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

function initCaseModals() {
  let activeModal = null;
  let lastTrigger = null;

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

  const openModal = (caseId, triggerEl) => {
    const modal = document.querySelector(`[data-case-modal="${caseId}"]`);
    if (!modal) return;

    hydrateModalImages(modal);

    lastTrigger = triggerEl || document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    modal.scrollTop = 0;
    document.body.classList.add('is-modal-open');

    if (caseId === 'kontsentrat') {
      initKontsModalStickers(modal);
    }

    const closeBtn = modal.querySelector('.case-modal__close');
    if (closeBtn) {
      closeBtn.focus({ preventScroll: true });
    }
  };

  const closeModal = () => {
    if (!activeModal) return;
    activeModal.hidden = true;
    document.body.classList.remove('is-modal-open');
    activeModal = null;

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

  document.querySelectorAll('[data-case-modal]').forEach((modal) => {
    modal.querySelectorAll('[data-close-modal]').forEach((closer) => {
      closer.addEventListener('click', closeModal);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeModal) {
      closeModal();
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

document.addEventListener('DOMContentLoaded', () => {
  const roleEl = document.querySelector('.hero__role');
  if (roleEl) {
    animateRoleTyping(roleEl, TRANSLATIONS.uk.heroRole, 520);
  }

  initAutoScrollFeed();
  initSkovorodaEscape();
  initBananaSticker();
  initAboutPhotoReactions();
  initCaseModals();
  initHorizontalCarousels();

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
