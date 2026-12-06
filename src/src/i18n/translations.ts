export type Lang = 'kk' | 'ru' | 'en';

export const LANGS: Lang[] = ['kk', 'ru', 'en'];

const STORAGE_KEY = 'preferred-lang';

export function getInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'kk' || stored === 'ru' || stored === 'en') return stored;
  } catch {
    /* ignore */
  }
  const nav = window.navigator.language;
  if (nav.startsWith('kk')) return 'kk';
  if (nav.startsWith('ru')) return 'ru';
  return 'en';
}

export function saveLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore */
  }
}

export const pageTitle: Record<Lang, string> = {
  kk: 'Лаура Маратқызы — Ақпараттық жүйелер студені',
  ru: 'Лаура Мараткызы — студент по информационным системам',
  en: 'Laura Maratkyzy — Information Systems Student',
};

export const translations: Record<
  Lang,
  {
    nav: { intro: string; education: string; subjects: string; activities: string; projects: string; plans: string; contact: string };
    heroRole: string;
    heroTagline: string;
    ctaContact: string;
    ctaSubjects: string;
    langLabel: string;
    menuOpen: string;
    menuClose: string;
    studentId: string;
    since: string;
    education: {
      heading: string;
      badge: string;
      badgeText: string;
      university: string;
      faculty: string;
      program: string;
      admitted: string;
      fullGrant: string;
      school: string;
      schoolPeriod: string;
      medal: string;
    };
    subjects: {
      heading: string;
      subtitle: string;
      all: string;
      label: string;
      semester: string;
    };
    activities: { heading: string; subtitle: string };
    projects: { heading: string; subtitle: string; view: string; note: string };
    plans: { heading: string; subtitle: string };
    contact: { heading: string; subtitle: string; emailLabel: string; note: string };
    privacy: { heading: string; body: string };
    footer: string;
    activityItems: { title: string; desc: string }[];
    projectItems: { title: string; desc: string }[];
    planItems: { title: string; desc: string }[];
    semesterData: { name: string; code: string }[][];
  }
> = {
  kk: {
    nav: {
      intro: 'Кіріспе',
      education: 'Білім',
      subjects: 'Пәндер',
      activities: 'Қызығушылықтар',
      projects: 'Жобалар',
      plans: 'Жоспарлар',
      contact: 'Байланыс',
    },
    heroRole: 'Ақпараттық жүйелер саласындағы болашақ маман',
    heroTagline:
      'Сәлеметсіз бе, мен Лаура Маратқызы. Қазақ-Британ техникалық университетінде Ақпараттық жүйелер бағдарламасында оқимын. Технологиялар, веб-әзірлеу және киберқауіпсіздік маған қызықты әлем ашады — үйренуге және жаңа нәрселер жасауға тырысамын.',
    ctaContact: 'Байланысу',
    ctaSubjects: 'Пәндерді көру',
    langLabel: 'Тіл',
    menuOpen: 'Мәзірді ашу',
    menuClose: 'Мәзірді жабу',
    studentId: 'Студенттік нөмір',
    since: '2024 жылдан бастап',
    education: {
      heading: 'Білім',
      badge: 'Жоғары баға',
      badgeText: '«Алтын белгі» қолы жеткен түлектері',
      university: 'Қазақ-Британ техникалық университеті (ҚБТУ)',
      faculty: 'Ақпараттық технологиялар және инженерия мектебі',
      program: 'Ақпараттық жүйелер',
      admitted: 'Мамандыққа 2024 жылы қабылданды',
      fullGrant: 'Толық грант негізінде оқиды',
      school: 'Алатау ауданы, Заречное ауылы №1 орта мектебі',
      schoolPeriod: '2013–2024',
      medal: '«Алтын белгі» алтын медалімен марапатталды',
    },
    subjects: {
      heading: 'Пәндер',
      subtitle: 'Аяқталған оқу пәндері семестрлер бойынша',
      all: 'Барлығы',
      label: 'Семестр таңдаңыз',
      semester: 'Семестр',
    },
    activities: {
      heading: 'Қызығушылықтар',
      subtitle: 'Сабақтан тыс уақытта не істеймін',
    },
    projects: {
      heading: 'Жобалар',
      subtitle: 'Оқу портфолиосы және академиялық жобалар',
      view: 'Ашып көру',
      note: 'Барлық сілтемелер қауіпсіз HTTPS арқылы ашылады.',
    },
    plans: {
      heading: 'Жоспарлар',
      subtitle: 'Алдағы уақыттағы мақсаттарым',
    },
    contact: {
      heading: 'Байланыс',
      subtitle: 'Менмен хабарласу үшін ыңғайлы жолдар',
      emailLabel: 'Электрондық пошта',
      note: 'Телефон нөмірі мен үй мекенжайы жарияланбайды.',
    },
    privacy: {
      heading: 'Құпиялық',
      body: 'Бұл сайтта ешқандай сезімтал жеке деректер, бағалар, телефон нөмірі, үй мекенжайы, жеке құжаттар немесе жеке фотосуреттер жарияланбайды. Тек оқуға және кәсіби байланысқа қатысты ақпарат ғана көрсетілген.',
    },
    footer: 'Барлық құқықтар қорғалған.',
    activityItems: [
      { title: 'Театр тамашалау', desc: 'Қойылымдарға барып, сахна өнерін жақсы көремін.' },
      { title: 'Қайрат ФК еріктісі', desc: 'Жанкүйерлерге көмек көрсету арқылы жұмыс істеймін.' },
      { title: 'Сурет салу', desc: 'Көркем сурет салу — менің сүйікті шығармашылығым.' },
      { title: 'Саяхат және табиғат', desc: 'Тауларға шығып, табиғат аясында демаламын.' },
      { title: 'Дорамалар', desc: 'Кәсіби шығармалар мен дорамаларды тамашалаймын.' },
      { title: '«Алтын белгі»', desc: 'Оқудағы жетістіктерім үшін алтын медаль алдым.' },
      { title: 'Пісіру және тәттілер', desc: 'Үйде таңқурай қосылған қаймақты бәліш пісіруді ұнатамын.' },
    ],
    projectItems: [
      { title: 'Оқу портфолиосы', desc: 'Оқу барысындағы жетістіктерім мен жасаған жобаларым жинағы.' },
      { title: 'Веб-әзірлеу жобасы', desc: 'Семестрде өткен веб-дамыту пәні бойынша практикалық жұмыс.' },
      { title: 'Программалау курс-жұмысы', desc: 'Программалау негіздері бойынша академиялық жоба.' },
    ],
    planItems: [
      { title: 'Оңтүстік Кореяға саяхат', desc: 'Осы елді көріп, мәдениетін танып көруге тырысамын.' },
      { title: 'Шетелде магистратура', desc: 'Оқуымды жалғастырып, шетелде магистратураға түсуді жоспарлаймын.' },
      { title: 'Өз ісімді ашу', desc: 'Келешекте өз бизнесімді құруды армандаймын.' },
      { title: 'Полиглот болу', desc: 'Бірнеше шет тілін меңгеріп, көптілді маман болғым келеді.' },
      { title: 'Мамандығым бойынша жұмыс', desc: 'Ақпараттық жүйелер саласында еңбекті бастағым келеді.' },
    ],
    semesterData: [
      [
        { name: 'LAN1196 Шет тілі (ағылшын, A2)', code: 'LAN1196' },
        { name: 'INFT1101 Ақпараттық-коммуникациялық технологиялар', code: 'INFT1101' },
        { name: 'HUM1101 Қазақстан тарихы', code: 'HUM1101' },
        { name: 'MAT1245 Математикалық анализ I', code: 'MAT1245' },
        { name: 'MATH1203 Инженерлерге арналған сызықтық алгебра', code: 'MATH1203' },
        { name: 'CSCI1103 Программалау негіздері I', code: 'CSCI1103' },
      ],
      [
        { name: 'CSCI1102 Дискреттік құрылымдар', code: 'CSCI1102' },
        { name: 'LAN1196 Шет тілі (ағылшын, A2)', code: 'LAN1196' },
        { name: 'MAT1246 Математикалық анализ II', code: 'MAT1246' },
        { name: 'HUM1141 Әлеуметтік-саяси білім беру модулі (Саясаттану, Әлеуметтану, Мәдениеттану, Психология)', code: 'HUM1141' },
        { name: 'CSCI1204 Программалау негіздері II', code: 'CSCI1204' },
      ],
      [
        { name: 'CSCI2105 Алгоритмдер және деректер құрылымдары', code: 'CSCI2105' },
        { name: 'CSCI3115 Компьютер жүйелерінің архитектурасы', code: 'CSCI3115' },
        { name: 'CSCI2104 Деректер қоры', code: 'CSCI2104' },
        { name: 'LAN1119 Орыс тілі', code: 'LAN1119' },
        { name: 'STAT2201 Статистика', code: 'STAT2201' },
        { name: 'PHE108 Дене шынықтыру', code: 'PHE108' },
      ],
      [
        { name: 'INFS1203 Этикалық цифрлық дизайн', code: 'INFS1203' },
        { name: 'INFT2205 Веб-әзірлеу', code: 'INFT2205' },
        { name: 'INFT2102 Ақпараттық-коммуникациялық инфрақұрылым және компьютерлік желілер', code: 'INFT2102' },
        { name: 'CSCI2106 Объектіге бағдарланған программалау және дизайн', code: 'CSCI2106' },
        { name: 'LAN1176 Кәсіби қазақ тілі (C2)', code: 'LAN1176' },
        { name: 'PHE108 Дене шынықтыру', code: 'PHE108' },
      ],
      [
        { name: 'INFS4140 Цифрлық криминалистикаға кіріспе', code: 'INFS4140' },
        { name: 'CSCI2208 Бағдарламалық әзірлеу құралдары', code: 'CSCI2208' },
        { name: 'INFT4111 Киберқауіпсіздік негіздері', code: 'INFT4111' },
        { name: 'INFT3106 Ақпараттық жүйелер үшін бизнес негіздері', code: 'INFT3106' },
        { name: 'INFT3107 Ақпараттық жүйелер негіздері', code: 'INFT3107' },
        { name: 'LAN11117 Испан тілі', code: 'LAN11117' },
      ],
    ],
  },
  ru: {
    nav: {
      intro: 'Введение',
      education: 'Образование',
      subjects: 'Предметы',
      activities: 'Интересы',
      projects: 'Проекты',
      plans: 'Планы',
      contact: 'Контакты',
    },
    heroRole: 'Будущий специалист в области информационных систем',
    heroTagline:
      'Привет, я Лаура Мараткызы. Учусь в Казахстанско-Британском техническом университете по программе «Информационные системы». Технологии, веб-разработка и кибербезопасность открывают для меня интересный мир — стараюсь учиться и создавать что-то новое.',
    ctaContact: 'Связаться',
    ctaSubjects: 'Посмотреть предметы',
    langLabel: 'Язык',
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
    studentId: 'Студенческий номер',
    since: 'с 2024 года',
    education: {
      heading: 'Образование',
      badge: 'Высокие достижения',
      badgeText: 'Обладательница знака «Алтын белгі»',
      university: 'Казахстанско-Британский технический университет (КБТУ)',
      faculty: 'Школа информационных технологий и инженерии',
      program: 'Информационные системы',
      admitted: 'Поступила на программу в 2024 году',
      fullGrant: 'Обучается на полном гранте',
      school: 'Средняя школа №1 в г. Алатау, село Заречное',
      schoolPeriod: '2013–2024',
      medal: 'Награждена золотой медалью «Алтын белгі»',
    },
    subjects: {
      heading: 'Предметы',
      subtitle: 'Пройденные учебные дисциплины по семестрам',
      all: 'Все',
      label: 'Выберите семестр',
      semester: 'Семестр',
    },
    activities: {
      heading: 'Интересы',
      subtitle: 'Чем я занимаюсь вне учёбы',
    },
    projects: {
      heading: 'Проекты',
      subtitle: 'Учебное портфолио и академические проекты',
      view: 'Открыть',
      note: 'Все ссылки открываются по защищённому протоколу HTTPS.',
    },
    plans: {
      heading: 'Планы',
      subtitle: 'Цели на будущее',
    },
    contact: {
      heading: 'Контакты',
      subtitle: 'Удобные способы связаться со мной',
      emailLabel: 'Электронная почта',
      note: 'Номер телефона и домашний адрес не публикуются.',
    },
    privacy: {
      heading: 'Конфиденциальность',
      body: 'На этом сайте не публикуются чувствительные персональные данные, оценки, номер телефона, домашний адрес, личные документы или частные фотографии. Указана только информация, связанная с учёбой и профессиональными контактами.',
    },
    footer: 'Все права защищены.',
    activityItems: [
      { title: 'Посещение театра', desc: 'Люблю ходить на спектакли и следить за театральным искусством.' },
      { title: 'Волонтёрство в ФК «Кайрат»', desc: 'Помогаю болельщикам и поддерживаю клуб в качестве волонтёра.' },
      { title: 'Рисование', desc: 'Художественное рисование — моё любимое творческое занятие.' },
      { title: 'Походы и природа', desc: 'Люблю подниматься в горы и отдыхать на природе.' },
      { title: 'Дорамы', desc: 'Смотрю дорамы и качественные сериалы в свободное время.' },
      { title: '«Алтын белгі»', desc: 'Награждена золотой медалью за успехи в учёбе.' },
      { title: 'Кулинария и выпечка', desc: 'Люблю готовить домашний малиновый сметанный пирог.' },
    ],
    projectItems: [
      { title: 'Учебное портфолио', desc: 'Подборка учебных достижений и выполненных работ.' },
      { title: 'Проект по веб-разработке', desc: 'Практическая работа по дисциплине веб-разработки.' },
      { title: 'Курсовая по программированию', desc: 'Академический проект по основам программирования.' },
    ],
    planItems: [
      { title: 'Поездка в Южную Корею', desc: 'Хочу увидеть страну и познакомиться с её культурой.' },
      { title: 'Магистратура за рубежом', desc: 'Планирую продолжить обучение в магистратуре за границей.' },
      { title: 'Собственное дело', desc: 'Мечтаю в будущем открыть собственный бизнес.' },
      { title: 'Стать полиглотом', desc: 'Хочу выучить несколько иностранных языков.' },
      { title: 'Работа по специальности', desc: 'Хочу начать карьеру в области информационных систем.' },
    ],
    semesterData: [
      [
        { name: 'LAN1196 Иностранный язык (английский, A2)', code: 'LAN1196' },
        { name: 'INFT1101 ИКТ', code: 'INFT1101' },
        { name: 'HUM1101 История Казахстана', code: 'HUM1101' },
        { name: 'MAT1245 Математический анализ I', code: 'MAT1245' },
        { name: 'MATH1203 Линейная алгебра для инженеров', code: 'MATH1203' },
        { name: 'CSCI1103 Основы программирования I', code: 'CSCI1103' },
      ],
      [
        { name: 'CSCI1102 Дискретные структуры', code: 'CSCI1102' },
        { name: 'LAN1196 Иностранный язык (английский, A2)', code: 'LAN1196' },
        { name: 'MAT1246 Математический анализ II', code: 'MAT1246' },
        { name: 'HUM1141 Социально-политический образовательный модуль (Политология, Социология, Культурология, Психология)', code: 'HUM1141' },
        { name: 'CSCI1204 Основы программирования II', code: 'CSCI1204' },
      ],
      [
        { name: 'CSCI2105 Алгоритмы и структуры данных', code: 'CSCI2105' },
        { name: 'CSCI3115 Архитектура компьютерных систем', code: 'CSCI3115' },
        { name: 'CSCI2104 Базы данных', code: 'CSCI2104' },
        { name: 'LAN1119 Русский язык', code: 'LAN1119' },
        { name: 'STAT2201 Статистика', code: 'STAT2201' },
        { name: 'PHE108 Физическая культура', code: 'PHE108' },
      ],
      [
        { name: 'INFS1203 Этический цифровой дизайн', code: 'INFS1203' },
        { name: 'INFT2205 Веб-разработка', code: 'INFT2205' },
        { name: 'INFT2102 ИТ-инфраструктура и компьютерные сети', code: 'INFT2102' },
        { name: 'CSCI2106 Объектно-ориентированное программирование и дизайн', code: 'CSCI2106' },
        { name: 'LAN1176 Профессиональный казахский язык (C2)', code: 'LAN1176' },
        { name: 'PHE108 Физическая культура', code: 'PHE108' },
      ],
      [
        { name: 'INFS4140 Введение в цифровую криминалистику', code: 'INFS4140' },
        { name: 'CSCI2208 Инструменты разработки ПО', code: 'CSCI2208' },
        { name: 'INFT4111 Основы кибербезопасности', code: 'INFT4111' },
        { name: 'INFT3106 Бизнес-основы для информационных систем', code: 'INFT3106' },
        { name: 'INFT3107 Основы информационных систем', code: 'INFT3107' },
        { name: 'LAN11117 Испанский язык', code: 'LAN11117' },
      ],
    ],
  },
  en: {
    nav: {
      intro: 'Intro',
      education: 'Education',
      subjects: 'Subjects',
      activities: 'Activities',
      projects: 'Projects',
      plans: 'Plans',
      contact: 'Contact',
    },
    heroRole: 'Aspiring IT & Information Systems specialist',
    heroTagline:
      "Hi, I'm Laura Maratkyzy. I study Information Systems at the Kazakh-British Technical University. Technology, web development, and cybersecurity open up a fascinating world for me — I love learning and building new things.",
    ctaContact: 'Get in touch',
    ctaSubjects: 'View subjects',
    langLabel: 'Language',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    studentId: 'Student ID',
    since: 'since 2024',
    education: {
      heading: 'Education',
      badge: 'Top honours',
      badgeText: "Recipient of the 'Altyn Belgi' gold medal",
      university: 'Kazakh-British Technical University (KBTU)',
      faculty: 'School of Information Technology and Engineering',
      program: 'Information Systems',
      admitted: 'Admitted to the programme in 2024',
      fullGrant: 'Studying on a full grant',
      school: 'Secondary School No. 1 in Alatau, Zarechnoye village',
      schoolPeriod: '2013–2024',
      medal: "Graduated with the 'Altyn Belgi' gold medal",
    },
    subjects: {
      heading: 'Subjects',
      subtitle: 'Completed courses by semester',
      all: 'All',
      label: 'Select a semester',
      semester: 'Semester',
    },
    activities: {
      heading: 'Activities',
      subtitle: 'What I do outside of classes',
    },
    projects: {
      heading: 'Projects',
      subtitle: 'Learning portfolio and academic projects',
      view: 'Open',
      note: 'All links open over a secure HTTPS connection.',
    },
    plans: {
      heading: 'Plans',
      subtitle: 'My goals for the future',
    },
    contact: {
      heading: 'Contact',
      subtitle: 'Convenient ways to reach me',
      emailLabel: 'Email',
      note: 'No phone number or home address is published here.',
    },
    privacy: {
      heading: 'Privacy',
      body: "This site does not publish any sensitive personal data, grades, phone numbers, home addresses, private documents, or personal photos. Only information related to studies and professional contact is shown.",
    },
    footer: 'All rights reserved.',
    activityItems: [
      { title: 'Watching theater', desc: 'I love going to performances and following stage art.' },
      { title: 'Volunteering at FC Kairat', desc: 'I help fans and support the club as a volunteer.' },
      { title: 'Drawing', desc: 'Drawing is my favourite creative pastime.' },
      { title: 'Hiking & nature', desc: 'I love going to the mountains and spending time in nature.' },
      { title: 'Watching doramas', desc: 'I enjoy watching doramas and quality series in my free time.' },
      { title: "'Altyn Belgi' gold medal", desc: 'Awarded a gold medal for outstanding academic results.' },
      { title: 'Cooking & baking', desc: 'I enjoy baking a homemade raspberry sour cream pie.' },
    ],
    projectItems: [
      { title: 'Learning portfolio', desc: 'A collection of my academic achievements and coursework.' },
      { title: 'Web development project', desc: 'Practical work from the web development course.' },
      { title: 'Programming coursework', desc: 'An academic project on programming principles.' },
    ],
    planItems: [
      { title: 'Travelling to South Korea', desc: 'I want to see the country and explore its culture.' },
      { title: "Master's degree abroad", desc: 'I plan to continue my studies with a master’s abroad.' },
      { title: 'Starting my own business', desc: 'I dream of launching my own business in the future.' },
      { title: 'Becoming a polyglot', desc: 'I want to learn several foreign languages.' },
      { title: 'Career in my profession', desc: 'I want to build a career in Information Systems and IT.' },
    ],
    semesterData: [
      [
        { name: 'LAN1196 Foreign Language (English, A2)', code: 'LAN1196' },
        { name: 'INFT1101 ICT', code: 'INFT1101' },
        { name: 'HUM1101 History of Kazakhstan', code: 'HUM1101' },
        { name: 'MAT1245 Calculus I', code: 'MAT1245' },
        { name: 'MATH1203 Linear Algebra for Engineers', code: 'MATH1203' },
        { name: 'CSCI1103 Programming Principles I', code: 'CSCI1103' },
      ],
      [
        { name: 'CSCI1102 Discrete Structures', code: 'CSCI1102' },
        { name: 'LAN1196 Foreign Language (English, A2)', code: 'LAN1196' },
        { name: 'MAT1246 Calculus II', code: 'MAT1246' },
        { name: 'HUM1141 Socio-Political Education Module (Political Science, Sociology, Cultural Studies, Psychology)', code: 'HUM1141' },
        { name: 'CSCI1204 Programming Principles II', code: 'CSCI1204' },
      ],
      [
        { name: 'CSCI2105 Algorithms and Data Structures', code: 'CSCI2105' },
        { name: 'CSCI3115 Computer Systems Architecture', code: 'CSCI3115' },
        { name: 'CSCI2104 Databases', code: 'CSCI2104' },
        { name: 'LAN1119 Russian Language', code: 'LAN1119' },
        { name: 'STAT2201 Statistics', code: 'STAT2201' },
        { name: 'PHE108 Physical Education', code: 'PHE108' },
      ],
      [
        { name: 'INFS1203 Ethical Digital Design', code: 'INFS1203' },
        { name: 'INFT2205 Web Development', code: 'INFT2205' },
        { name: 'INFT2102 IT Infrastructure and Computer Networks', code: 'INFT2102' },
        { name: 'CSCI2106 Object-Oriented Programming and Design', code: 'CSCI2106' },
        { name: 'LAN1176 Professional Kazakh (C2)', code: 'LAN1176' },
        { name: 'PHE108 Physical Education', code: 'PHE108' },
      ],
      [
        { name: 'INFS4140 Introduction to Digital Forensics', code: 'INFS4140' },
        { name: 'CSCI2208 Software Development Tools', code: 'CSCI2208' },
        { name: 'INFT4111 Fundamentals of Cybersecurity', code: 'INFT4111' },
        { name: 'INFT3106 Business Foundations for Information Systems', code: 'INFT3106' },
        { name: 'INFT3107 Fundamentals of Information Systems', code: 'INFT3107' },
        { name: 'LAN11117 Spanish Language', code: 'LAN11117' },
      ],
    ],
  },
};
