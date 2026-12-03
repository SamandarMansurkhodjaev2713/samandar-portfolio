// Curated from public source code, published work and the owner's case studies.
// A published demo is not evidence of a commissioned project or production use.
const L = (ru, en, uz) => ({ ru, en, uz });
const GH = 'https://github.com/SamandarMansurkhodjaev2713/';
const LIVE = 'https://samandarmansurkhodjaev2713.github.io/';
const CARD = `${GH}private-projects-showcase/blob/main/cards/`;

export const profile = {
  name: 'Samandar Mansurkhodjaev',
  nameRu: 'Самандар Мансурходжаев',
  firstName: 'Samandar',
  title: 'Software / Product Engineer',
  email: 'sam4k27@gmail.com',
  telegram: 'https://t.me/KillAllOfThem13',
  telegramHandle: '@KillAllOfThem13',
  github: GH.slice(0, -1),
  linkedin: 'https://www.linkedin.com/in/samandar-mansurkhodjaev/',
  location: L('Ташкент, Узбекистан', 'Tashkent, Uzbekistan', 'Toshkent, O‘zbekiston'),
  bio: L(
    'Самандар, Software / Product Engineer из Ташкента. Делаю сайты и full-stack продукты и автоматизирую рутинную работу с помощью AI.',
    'Samandar, a Software / Product Engineer from Tashkent. I build websites and full-stack products and use AI to automate routine work.',
    'Samandar, toshkentlik Software / Product Engineer. Saytlar va full-stack mahsulotlar yarataman, kundalik ishni AI yordamida avtomatlashtiraman.'
  ),
};

export const projects = [
  {
    slug: 'byro', title: 'BYRO', category: 'web', featured: true,
    kind: L('Сайт продакшна событий', 'Event production website', 'Tadbirlar prodakshni sayti'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/byro.webp',
    liveURL: 'https://byro-cinematic-review-20261103.majorquail512.chatgpt.site/', sourceURL: `${GH}SamandarMansurkhodjaev2713.github.io`,
    tags: ['Static generator', 'Motion', 'RU / EN'],
    summary: L('Двуязычный сайт-портфолио команды BYRO, которая делает события, сценографию и культурные проекты.', 'A bilingual portfolio site for BYRO, a team that produces events, scenography and cultural projects.', 'Tadbirlar, ssenografiya va madaniy loyihalar bilan shug‘ullanadigan BYRO jamoasi uchun ikki tilli portfolio sayt.'),
    role: L('Арт-дирекшн, frontend и анимация', 'Art direction, frontend and motion', 'Art-direkshn, frontend va animatsiya'),
    challenge: L('Передать масштаб живых событий через реальные фотографии и видео и сохранить удобный архив проектов на двух языках.', 'Convey the scale of live events through real photographs and video while keeping the project archive easy to browse in two languages.', 'Jonli tadbirlar ko‘lamini haqiqiy suratlar va video orqali ko‘rsatish hamda ikki tilda qulay loyihalar arxivini saqlash.'),
    solution: [
      L('Главная собрана как последовательность сцен: жест прокрутки переводит к следующему эпизоду события.', 'The homepage is a sequence of scenes: a scroll gesture moves to the next episode of an event.', 'Bosh sahifa sahnalar ketma-ketligi sifatida qurilgan: aylantirish keyingi epizodga o‘tkazadi.'),
      L('Собственный генератор выпускает 16 кейсов на каждом языке с адаптивными изображениями.', 'A custom generator builds 16 case pages per language with responsive images.', 'Maxsus generator har bir tilda adaptiv rasmli 16 ta loyiha sahifasini yaratadi.'),
      L('Узкий контрастный антиквенный шрифт и реальные материалы задают тон, а проекты без фотографий получают типографические обложки.', 'A narrow high-contrast serif and authentic material set the tone; projects without photos get typographic covers.', 'Tor kontrastli serif shrift va haqiqiy materiallar ohangni belgilaydi; suratsiz loyihalarga tipografik muqovalar berilgan.')
    ],
    evidence: [
      { title: L('Опубликованный сайт', 'Published website', 'Nashr etilgan sayt'), text: L('Главная, архив и страницы кейсов на русском и английском.', 'The homepage, archive and case pages in Russian and English.', 'Bosh sahifa, arxiv va loyiha sahifalari rus va ingliz tillarida.'), url: 'https://byro-cinematic-review-20261103.majorquail512.chatgpt.site/' },
      { title: L('Исходный код', 'Source code', 'Manba kodi'), text: L('Открыты генератор, сцены, проверки маршрутов и документация.', 'The generator, scenes, route checks and documentation are public.', 'Generator, sahnalar, marshrut tekshiruvlari va hujjatlar ochiq.'), url: `${GH}SamandarMansurkhodjaev2713.github.io` }
    ],
    note: L('Фотографии, видео и названия проектов принадлежат BYRO.', 'Photographs, video and project names belong to BYRO.', 'Suratlar, video va loyiha nomlari BYRO’ga tegishli.')
  },
  {
    slug: 'button', title: 'BUTTON', category: 'web', featured: true,
    kind: L('Сайт агентства', 'Agency website', 'Agentlik sayti'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/button.webp',
    liveURL: `${LIVE}button-agency/en/`, sourceURL: `${GH}button-agency`,
    tags: ['Frontend', 'Motion', 'RU / EN'],
    summary: L('Маркетинговое агентство с предметной кнопкой в центре визуального языка.', 'A marketing agency website built around a tactile button.', 'Vizual uslub markazida hajmli tugma bo‘lgan marketing agentligi sayti.'),
    role: L('Концепт, интерфейс и frontend', 'Concept, interface and frontend', 'Konsept, interfeys va frontend'),
    challenge: L('Связать услуги, проекты и обращение в агентство в один выразительный маршрут по сайту.', 'Link services, selected work and getting in touch into one distinctive route through the site.', 'Xizmatlar, loyihalar va agentlikka murojaatni sayt bo‘ylab yagona o‘ziga xos yo‘lga bog‘lash.'),
    solution: [
      L('Предметная кнопка связывает первый экран и действия посетителя.', 'A tactile button connects the opening scene with visitor actions.', 'Hajmli tugma ilk ekran va foydalanuvchi harakatlarini bog‘laydi.'),
      L('Услуги и работы получают собственный ритм, сохраняя общую систему навигации.', 'Services and work have their own visual rhythm within a shared navigation system.', 'Xizmatlar va ishlar umumiy navigatsiyada o‘z vizual ritmiga ega.')
    ],
    evidence: [
      { title: L('Опубликованная версия', 'Published website', 'Nashr etilgan sayt'), text: L('Сайт доступен для просмотра в браузере.', 'The website is available to explore in the browser.', 'Saytni brauzerda ko‘rish mumkin.'), url: `${LIVE}button-agency/en/` },
      { title: L('Публичная сборка', 'Public build', 'Ochiq yig‘ilma'), text: L('Опубликованные файлы доступны в GitHub.', 'The published site files are available on GitHub.', 'Saytning nashr qilingan fayllari GitHub’da mavjud.'), url: `${GH}button-agency` }
    ]
  },
  {
    slug: 'stones', title: 'STONES', category: 'web', featured: true,
    kind: L('Авторский концепт', 'Independent concept', 'Mualliflik konsepti'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/stones.webp',
    liveURL: `${LIVE}stones/`, sourceURL: `${GH}stones`,
    tags: ['React', 'TypeScript', 'Scroll storytelling'],
    summary: L('Путешествие в геологическое время, где прокрутка становится погружением.', 'A journey through geological time, with scrolling as a descent.', 'Sahifani aylantirish geologik vaqt qa’riga sayohatga aylanadi.'),
    role: L('Концепт, frontend и анимация', 'Concept, frontend and motion', 'Konsept, frontend va animatsiya'),
    challenge: L('Передать масштаб времени через движение, материал и типографику.', 'Express the scale of time through motion, material and typography.', 'Vaqt ko‘lamini harakat, material va tipografika orqali ifodalash.'),
    solution: [
      L('Монохромная палитра и слои породы формируют единую сцену.', 'A monochrome palette and geological layers form one continuous scene.', 'Monoxrom palitra va tog‘ jinsi qatlamlari yaxlit sahna yaratadi.'),
      L('Шкала глубины, контекстный курсор и раскрытие секций поддерживают сюжет.', 'A depth rail, contextual cursor and section reveals support the narrative.', 'Chuqurlik shkalasi, kontekstli kursor va bo‘limlarning ochilishi hikoyani davom ettiradi.')
    ],
    evidence: [
      { title: L('Интерактивный сайт', 'Interactive website', 'Interaktiv sayt'), text: L('Доступны русская и узбекская версии.', 'Russian and Uzbek versions are available.', 'Rus va o‘zbek tilidagi versiyalar mavjud.'), url: `${LIVE}stones/` },
      { title: L('Код движения', 'Motion source', 'Animatsiya kodi'), text: L('В репозитории разделены курсор, прокрутка и обработка reduced motion.', 'The repository separates cursor, scrolling and reduced-motion behavior.', 'Repozitoriyda kursor, aylantirish va kamaytirilgan animatsiya alohida boshqariladi.'), url: `${GH}stones/tree/main/src` }
    ],
    note: L('Портфолио-концепт вымышленного бренда геологических экспедиций.', 'A portfolio concept for a fictional geological expedition brand.', 'Xayoliy geologik ekspeditsiya brendi uchun portfolio konsepti.')
  },
  {
    slug: 'darcha', title: 'Darcha', category: 'web', featured: true,
    kind: L('Сайт пространства', 'Place-led website', 'Makon sayti'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/darcha.webp',
    liveURL: 'https://darcha-inner-courtyard.majorquail512.chatgpt.site/', sourceURL: null,
    tags: ['Art direction', 'Frontend', 'Motion'],
    summary: L('Сайт собирает двор, кухню и жизнь дома ICHKARI в одном цифровом пространстве.', 'The site brings the courtyard, kitchen and everyday life of ICHKARI into one digital space.', 'Sayt ICHKARI hovlisi, oshxonasi va uy hayotini bitta raqamli makonda jamlaydi.'),
    role: L('Дизайн, frontend и анимация', 'Design, frontend and motion', 'Dizayn, frontend va animatsiya'),
    challenge: L('Показать характер места через людей, предметы и фотографии, сохранив удобную навигацию для гостя.', 'Bring out the character of a place through people, objects and photography while making a visit easy to plan.', 'Makon ruhini odamlar, buyumlar va suratlar orqali ochish, tashrifni rejalashni qulay qilish.'),
    solution: [
      L('История кухни переходит в прогулку по двору, библиотеке и комнатам.', 'The kitchen story opens into a walk through the courtyard, library and rooms.', 'Oshxona hikoyasi hovli, kutubxona va xonalar bo‘ylab sayrga ulanadi.'),
      L('Галерея, программа и адрес включены в общий маршрут по сайту.', 'The gallery, programme and address belong to the same browsing journey.', 'Galereya, dastur va manzil saytning umumiy yo‘nalishiga kiritilgan.')
    ],
    evidence: [
      { title: L('Живая версия', 'Live website', 'Jonli sayt'), text: L('Кухня, пространства, фотографии и информация для визита доступны на сайте.', 'The site presents the kitchen, spaces, photographs and visitor information.', 'Saytda oshxona, makonlar, suratlar va tashrif ma’lumotlari berilgan.'), url: 'https://darcha-inner-courtyard.majorquail512.chatgpt.site/' }
    ]
  },
  {
    slug: 'baburism', title: 'Baburism', category: 'web', featured: true,
    kind: L('Арт-пространство', 'Art-space website', 'San’at makoni sayti'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/baburism.webp',
    liveURL: 'https://baburism-art-space.majorquail512.chatgpt.site/ru', sourceURL: null,
    tags: ['Art direction', 'Frontend', 'Image exploration'],
    summary: L('Живопись Бабура Исмаилова как основа композиции и движения сайта.', 'Babur Ismailov’s paintings shape the composition and movement of the website.', 'Bobur Ismoilovning asarlari sayt kompozitsiyasi va harakatiga asos bo‘ladi.'),
    role: L('Дизайн, frontend и анимация', 'Design, frontend and motion', 'Dizayn, frontend va animatsiya'),
    challenge: L('Дать произведениям достаточно пространства и превратить просмотр в внимательное рассматривание.', 'Give the artwork room to breathe and invite visitors to look closely.', 'Asarlarga yetarli joy berish va tashrifchini tafsilotlarni sinchiklab ko‘rishga undash.'),
    solution: [
      L('Крупные фрагменты полотен соединены с возможностью увидеть работу целиком.', 'Large painting details connect to views of each complete work.', 'Asarlarning yirik parchalari ularni to‘liq ko‘rish imkoniyati bilan bog‘langan.'),
      L('Каталог, история художника и пространство получают разные композиционные роли.', 'The catalogue, artist’s story and physical space each have a distinct compositional role.', 'Katalog, rassom hikoyasi va makon kompozitsiyada alohida o‘rin egallaydi.')
    ],
    evidence: [
      { title: L('Опубликованный проект', 'Published project', 'Nashr etilgan loyiha'), text: L('Сайт содержит каталог, просмотр деталей и историю пространства.', 'The site includes a catalogue, detail exploration and the story of the space.', 'Saytda katalog, tafsilotlarni ko‘rish va makon hikoyasi mavjud.'), url: 'https://baburism-art-space.majorquail512.chatgpt.site/ru' }
    ]
  },
  {
    slug: 'klawis', title: 'Klawis', category: 'product', featured: false,
    kind: L('Legal AI', 'Legal AI', 'Huquqiy AI'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/klawis.webp',
    liveURL: 'https://klawis.uz', sourceURL: `${GH}Klawis-PAA`,
    tags: ['Next.js', 'FastAPI', 'RAG'],
    summary: L('Правовой навигатор связывает вопрос пользователя с источниками закона и подсказывает следующий шаг.', 'A legal navigator that links a user’s question to legal sources and suggests the next step.', 'Navigator foydalanuvchi savolini huquqiy manbalar bilan bog‘laydi va keyingi qadamni taklif qiladi.'),
    role: L('Full-stack и прикладной AI', 'Full-stack and applied AI', 'Full-stack va amaliy AI'),
    challenge: L('Связать свободный вопрос с источниками и отделить правила маршрутизации от генерации текста.', 'Connect an open-ended question to sources while keeping routing rules separate from generated text.', 'Erkin savolni manbalar bilan bog‘lash va yo‘naltirish qoidalarini matn yaratishdan ajratish.'),
    solution: [
      L('Поиск по корпусу законов и фильтр ссылок работают рядом с генерацией ответа.', 'Legal-corpus retrieval and a citation filter accompany answer generation.', 'Qonunlar korpusidan qidirish va havola filtri javob yaratish bilan birga ishlaydi.'),
      L('Подсудность определяется отдельным движком правил с обработкой неоднозначных случаев.', 'A separate rules engine resolves jurisdiction and handles ambiguous cases.', 'Alohida qoidalar mexanizmi sudlovga taalluqlilikni aniqlaydi va noaniq holatlarni hisobga oladi.')
    ],
    evidence: [
      { title: L('Доступный продукт', 'Available product', 'Mavjud mahsulot'), text: L('Публичный сайт с консультацией, навигатором и документами.', 'A public website with consultation, navigation and document flows.', 'Maslahat, yo‘naltirish va hujjat jarayonlari bo‘lgan ochiq sayt.'), url: 'https://klawis.uz' },
      { title: L('Проверка ссылок', 'Citation checks', 'Havolalarni tekshirish'), text: L('Код и тесты фильтра цитат опубликованы в репозитории.', 'Citation-filter code and tests are published in the repository.', 'Iqtibos filtri kodi va testlari repozitoriyda ochiq.'), url: `${GH}Klawis-PAA/blob/main/apps/api/app/domain/consult/citation_guard.py` }
    ],
    note: L('Сервис предоставляет правовую информацию. Он не заменяет юридическую консультацию.', 'The service provides legal information and does not replace legal advice.', 'Xizmat huquqiy axborot beradi; u yurist maslahatini almashtirmaydi.')
  },
  {
    slug: 'meetingflow', title: 'MeetingFlow', category: 'automation', featured: false,
    kind: L('Приватная автоматизация', 'Private automation', 'Yopiq avtomatlashtirish'),
    color: '#111111', ink: '#f4f4ed', image: null,
    liveURL: null, sourceURL: `${CARD}meetingflow.md`,
    tags: ['Telegram', 'Google Workspace', 'Cloudflare Workers'],
    summary: L('От встречи в Telegram до расшифровки и отчёта в рабочей группе.', 'From scheduling in Telegram to a transcript and report for the team.', 'Telegram’da uchrashuv belgilashdan jamoaga transkript va hisobot yetkazishgacha.'),
    role: L('Архитектура и автоматизация', 'Architecture and automation', 'Arxitektura va avtomatlashtirish'),
    challenge: L('Связать календарь, запись, распознавание и доставку результата в управляемый процесс.', 'Connect scheduling, recording, transcription and delivery into a manageable workflow.', 'Taqvim, yozuv, nutqni matnga aylantirish va yetkazishni boshqariladigan jarayonga birlashtirish.'),
    solution: [
      L('Cloudflare Workers и Apps Script соединяют Telegram, Calendar/Meet, tl;dv, ElevenLabs и Drive.', 'Cloudflare Workers and Apps Script connect Telegram, Calendar/Meet, tl;dv, ElevenLabs and Drive.', 'Cloudflare Workers va Apps Script Telegram, Calendar/Meet, tl;dv, ElevenLabs va Drive’ni bog‘laydi.'),
      L('Состояния доставки, повторные попытки и резервный опрос предусмотрены в архитектуре.', 'Delivery states, retries and polling fallback are part of the architecture.', 'Arxitekturada yetkazish holatlari, qayta urinishlar va zaxira so‘rovlari ko‘zda tutilgan.')
    ],
    evidence: [
      { title: L('Открытый разбор', 'Public case study', 'Ochiq loyiha tahlili'), text: L('Интеграционная схема и ограничения раскрыты без корпоративных данных.', 'The integration design and limitations are documented without exposing company data.', 'Integratsiya sxemasi va cheklovlar korporativ ma’lumotlarsiz hujjatlashtirilgan.'), url: `${CARD}meetingflow.md` }
    ],
    note: L('Исходный код и рабочие данные приватны. Публично доступен архитектурный кейс.', 'Source code and operational data are private. An architecture case study is public.', 'Manba kodi va ish ma’lumotlari yopiq. Arxitektura bo‘yicha loyiha tahlili ochiq.')
  },
  {
    slug: 'smilemax', title: 'SmileMax', category: 'product', featured: false,
    kind: L('Инженерная beta', 'Engineering beta', 'Muhandislik beta-versiyasi'),
    color: '#111111', ink: '#f4f4ed', image: null,
    liveURL: null, sourceURL: `${CARD}dentforma.md`,
    tags: ['Three.js', 'React', 'NestJS'],
    summary: L('Стоматологические 3D-модели согласуются прямо в браузере, с ролями, правками и версиями.', 'Dental 3D models are reviewed right in the browser, with roles, edits and revisions.', 'Stomatologik 3D-modellar brauzerning o‘zida rollar, tahrirlar va versiyalar bilan kelishiladi.'),
    role: L('Продуктовая и full-stack разработка', 'Product and full-stack engineering', 'Mahsulot va full-stack ishlab chiqish'),
    challenge: L('Объединить работу с геометрией и согласование между техником, врачом и пациентом.', 'Bring geometry editing and technician, doctor and patient review into one workflow.', 'Geometriyani tahrirlash va texnik, shifokor hamda bemor o‘rtasidagi kelishishni bir jarayonga birlashtirish.'),
    solution: [
      L('Редактор геометрии отделён от интерфейса; тяжёлая обработка вынесена в Web Worker.', 'The geometry editor is separated from the interface, with heavy processing in a Web Worker.', 'Geometriya muharriri interfeysdan ajratilgan; og‘ir hisoblash Web Worker’da bajariladi.'),
      L('Ролевые сценарии, приватное хранилище и версии модели формируют основу согласования.', 'Role-based flows, private storage and model revisions underpin the review process.', 'Rollar, yopiq saqlash va model versiyalari kelishish jarayonining asosini tashkil etadi.')
    ],
    evidence: [
      { title: L('Архитектурный кейс', 'Architecture case study', 'Arxitektura tahlili'), text: L('Открыто описаны роли, обработка STL, хранение и границы готовности.', 'Roles, STL processing, storage and readiness boundaries are documented publicly.', 'Rollar, STL bilan ishlash, saqlash va tayyorlik chegaralari ochiq tavsiflangan.'), url: `${CARD}dentforma.md` }
    ],
    note: L('В документации также используется имя DentForma. Приватная инженерная beta; клиническая готовность и медицинская сертификация не заявлены.', 'Also documented as DentForma. A private engineering beta; clinical readiness and medical certification are not claimed.', 'Hujjatlarda DentForma nomi ham ishlatiladi. Yopiq muhandislik beta-versiyasi; klinik tayyorlik yoki tibbiy sertifikat da’vo qilinmaydi.')
  },
  {
    slug: 'ttyl', title: 'TTYL', category: 'product', featured: false,
    kind: L('Приватная платформа', 'Private platform', 'Yopiq platforma'),
    color: '#111111', ink: '#f4f4ed', image: null,
    liveURL: null, sourceURL: `${CARD}ttyl-platform.md`,
    tags: ['NestJS', 'Next.js', 'Realtime'],
    summary: L('Рабочее пространство для проектов, задач, чатов и файлов внутри инфраструктуры команды.', 'Projects, tasks, chat and files inside a team’s own infrastructure.', 'Jamoaning o‘z infratuzilmasida loyihalar, vazifalar, chatlar va fayllar uchun ish maydoni.'),
    role: L('Full-stack, интеграции и release QA', 'Full-stack, integrations and release QA', 'Full-stack, integratsiyalar va reliz QA'),
    challenge: L('Согласовать права доступа, realtime и файловые операции между модулями платформы.', 'Keep permissions, realtime updates and file operations consistent across platform modules.', 'Platforma modullari orasida ruxsatlar, real vaqt yangilanishlari va fayl amallarini uyg‘unlashtirish.'),
    solution: [
      L('Проекты, сообщения, файлы, поиск и аудит разделены по доменам.', 'Projects, messaging, files, search and audit are separated into domains.', 'Loyihalar, xabarlar, fayllar, qidiruv va audit alohida domenlarga ajratilgan.'),
      L('Роли и границы рабочих пространств связаны с серверной проверкой действий.', 'Roles and workspace boundaries are tied to server-side action checks.', 'Rollar va ish maydoni chegaralari serverdagi amal tekshiruvlari bilan bog‘langan.')
    ],
    evidence: [
      { title: L('Безопасный разбор', 'Code-safe case study', 'Xavfsiz loyiha tahlili'), text: L('Публично раскрыты модули, роль и подход к качеству, без клиентского кода.', 'Modules, responsibilities and the quality approach are public; client code remains private.', 'Modullar, mas’uliyat va sifat yondashuvi ochiq; mijoz kodi yopiq qoladi.'), url: `${CARD}ttyl-platform.md` }
    ],
    note: L('Приватный проект. На сайте показано архитектурное описание, а не рабочие данные команды.', 'A private project. The case presents architecture, not the team’s operational data.', 'Yopiq loyiha. Bu yerda jamoaning ish ma’lumotlari emas, arxitektura tavsifi berilgan.')
  },
  {
    slug: 'chat', title: 'ChAT', category: 'product', featured: false,
    kind: L('Мобильный прототип', 'Mobile prototype', 'Mobil prototip'),
    color: '#111111', ink: '#f4f4ed', image: null,
    liveURL: null, sourceURL: `${GH}ChAT-app`,
    tags: ['React Native', 'SQLite', 'Offline-first'],
    summary: L('Мессенджер, который сохраняет очередь сообщений при потере сети.', 'A messenger that keeps its send queue when the connection drops.', 'Aloqa uzilganda yuborish navbatini saqlaydigan messenjer.'),
    role: L('Мобильная разработка и QA', 'Mobile engineering and QA', 'Mobil ishlab chiqish va QA'),
    challenge: L('Сохранить сообщения после перезапуска и избежать повторной отправки при восстановлении сети.', 'Keep messages after a restart and avoid duplicate sends when connectivity returns.', 'Qayta ishga tushganda xabarlarni saqlash va aloqa tiklanganda takroriy yuborishni oldini olish.'),
    solution: [
      L('SQLite хранит outbox; атомарный захват сообщения управляет отправкой.', 'SQLite persists the outbox; atomic claiming controls delivery.', 'SQLite yuborish navbatini saqlaydi; atomar band qilish yetkazishni boshqaradi.'),
      L('Тесты проверяют конкурентную отправку, повторные попытки и восстановление соединения.', 'Tests cover concurrent sending, retry behavior and reconnects.', 'Testlar parallel yuborish, qayta urinishlar va aloqani tiklashni qamrab oladi.')
    ],
    evidence: [
      { title: L('Outbox в коде', 'Outbox implementation', 'Outbox kodi'), text: L('Хранение очереди и worker доступны для изучения.', 'The queue store and delivery worker are available to inspect.', 'Navbat saqlash va yetkazish worker kodini ko‘rish mumkin.'), url: `${GH}ChAT-app/tree/main/src/services/outbox` }
    ],
    note: L('Учебный engineering-проект. Развёрнутый production backend не заявлен.', 'An engineering learning project with no deployed production backend claimed.', 'Muhandislik o‘quv loyihasi; production backend joylashtirilgani da’vo qilinmaydi.')
  },
  {
    slug: 'echelon', title: 'Echelon', category: 'web', featured: false,
    kind: L('Продуктовый сторителлинг', 'Product storytelling', 'Mahsulot hikoyasi'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/echelon.webp',
    liveURL: `${LIVE}echelon-site-main/`, sourceURL: `${GH}echelon-site-main`,
    tags: ['Astro', 'Interaction', 'RU / EN / UZ'],
    summary: L('Сайт показывает рабочую смену AI-помощника и запоминает выбор посетителя.', 'A website that plays out an AI assistant’s workday and remembers a visitor’s choices.', 'AI-yordamchi ish kunini ko‘rsatadigan va tashrifchi tanlovlarini eslab qoladigan sayt.'),
    role: L('Frontend и интерактивная режиссура', 'Frontend and interaction design', 'Frontend va interaktiv dizayn'),
    challenge: L('Объяснить продукт через действия, которые посетитель может увидеть и проверить.', 'Explain a product through actions visitors can observe and try.', 'Mahsulotni tashrifchi ko‘rib, sinab ko‘ra oladigan harakatlar orqali tushuntirish.'),
    solution: [
      L('Выбранное правило сохраняется в локальной сессии и появляется в следующих сценах.', 'A chosen rule is kept in the local session and appears in later scenes.', 'Tanlangan qoida lokal seansda saqlanadi va keyingi sahnalarda namoyon bo‘ladi.'),
      L('Сценарная прокрутка сочетается с доступной навигацией и демонстрационными панелями продукта.', 'Scroll-led scenes combine with accessible navigation and interactive product demonstrations.', 'Aylantirishga bog‘langan sahnalar qulay navigatsiya va mahsulot namoyishlari bilan uyg‘unlashadi.')
    ],
    evidence: [
      { title: L('Три языка', 'Three languages', 'Uch til'), text: L('Опубликованы RU, EN и UZ версии сайта.', 'RU, EN and UZ versions are published.', 'Saytning RU, EN va UZ versiyalari nashr etilgan.'), url: `${LIVE}echelon-site-main/` },
      { title: L('Проверяемые сценарии', 'Testable journeys', 'Tekshiriladigan ssenariylar'), text: L('Репозиторий содержит E2E, accessibility и визуальные проверки.', 'The repository includes E2E, accessibility and visual checks.', 'Repozitoriyda E2E, qulaylik va vizual tekshiruvlar mavjud.'), url: `${GH}echelon-site-main/tree/main/tests` }
    ],
    note: L('Этот кейс посвящён сайту и интерактивной демонстрации продукта.', 'This case covers the website and its interactive product demonstration.', 'Bu loyiha tahlili sayt va mahsulotning interaktiv namoyishiga bag‘ishlangan.')
  },
  {
    slug: 'polus', title: 'POLUS', category: 'experiment', featured: false,
    kind: L('3D-концепт', '3D concept', '3D konsept'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/polus.webp',
    liveURL: `${LIVE}3d-landing/`, sourceURL: `${GH}3d-landing`,
    tags: ['Three.js', 'WebGL', 'Camera choreography'],
    summary: L('Архив лунной миссии показывает восстановление ровера, движение камеры и инженерную разборку.', 'A lunar mission archive that shows the rover’s reconstruction, camera choreography and an exploded view.', 'Oy missiyasi arxivi roverni tiklash, kamera harakati va qismlarga ajratilgan ko‘rinishni namoyish etadi.'),
    role: L('3D frontend и анимация', '3D frontend and motion', '3D frontend va animatsiya'),
    challenge: L('Соединить 3D-сцену, редакционный интерфейс и управляемый прокруткой рассказ.', 'Connect a 3D scene, an editorial interface and a scroll-driven story.', '3D sahna, tahririy interfeys va aylantirish orqali hikoyani birlashtirish.'),
    solution: [
      L('Камера проходит последовательность глав с отдельными настройками для мобильных экранов.', 'The camera moves through authored chapters with separate mobile settings.', 'Kamera mobil ekranlar uchun alohida sozlamalar bilan boblar bo‘ylab harakatlanadi.'),
      L('Сцена, интерфейс и конфигурация разделены; анимация работает в общем render loop.', 'Scene, interface and configuration are separated, sharing one render loop.', 'Sahna, interfeys va sozlamalar ajratilgan; animatsiya umumiy render siklida ishlaydi.')
    ],
    evidence: [
      { title: L('WebGL в браузере', 'WebGL in the browser', 'Brauzerdagi WebGL'), text: L('Доступны демо, исходники сцены и описание архитектуры.', 'The demo, scene source and architecture notes are available.', 'Demo, sahna kodi va arxitektura tavsifi mavjud.'), url: `${LIVE}3d-landing/` }
    ],
    note: L('Авторский портфолио-проект. Миссия и техника вымышлены.', 'An independent portfolio project. The mission and hardware are fictional.', 'Mualliflik portfolio loyihasi. Missiya va texnika xayoliy.')
  },
  {
    slug: 'task-manager', title: 'Task Manager', category: 'automation', featured: false,
    kind: L('Telegram workflow', 'Telegram workflow', 'Telegram ish jarayoni'),
    color: '#111111', ink: '#f4f4ed', image: null,
    liveURL: null, sourceURL: `${GH}Task-manager`,
    tags: ['Rust', 'Telegram', 'Workflow'],
    summary: L('Задачи, исполнители и напоминания ведутся прямо в Telegram.', 'Tasks, assignees and reminders are managed right inside Telegram.', 'Vazifalar, mas’ullar va eslatmalar to‘g‘ridan-to‘g‘ri Telegram ichida yuritiladi.'),
    role: L('Backend и автоматизация', 'Backend and automation', 'Backend va avtomatlashtirish'),
    challenge: L('Управлять задачами через сообщения и надёжно обрабатывать доставку уведомлений.', 'Manage tasks through messages and handle notification delivery reliably.', 'Xabarlar orqali vazifalarni boshqarish va bildirishnoma yetkazishni ishonchli tashkil etish.'),
    solution: [
      L('Use cases, доменная логика и интеграции разделены портами и репозиториями.', 'Use cases, domain logic and integrations are separated through ports and repositories.', 'Foydalanish holatlari, domen mantig‘i va integratsiyalar portlar hamda repozitoriylar orqali ajratilgan.'),
      L('Временные и постоянные ошибки доставки обрабатываются по-разному; предусмотрены retry и аудит.', 'Transient and permanent delivery failures have separate handling, with retries and audit records.', 'Vaqtinchalik va doimiy yetkazish xatolari alohida boshqariladi; qayta urinish va audit mavjud.')
    ],
    evidence: [
      { title: L('Публичная реализация', 'Public implementation', 'Ochiq amalga oshirish'), text: L('Код Rust, миграции, Docker-конфигурация и тесты находятся в репозитории.', 'Rust source, migrations, Docker configuration and tests are in the repository.', 'Rust kodi, migratsiyalar, Docker sozlamalari va testlar repozitoriyda.'), url: `${GH}Task-manager` }
    ]
  },
  {
    slug: 'gorilla', title: 'Five Signals', category: 'experiment', featured: false,
    kind: L('Независимый концепт', 'Independent concept', 'Mustaqil konsept'),
    color: '#111111', ink: '#f4f4ed', image: '/samandar-portfolio/assets/projects/gorilla.webp',
    liveURL: `${LIVE}gorilla-five-signals-concept/`, sourceURL: `${GH}gorilla-five-signals-concept`,
    tags: ['Astro', 'Motion systems', 'Product worlds'],
    summary: L('Каждый из пяти продуктов Gorilla Energy получает собственный визуальный мир.', 'Each of the five Gorilla Energy products gets its own visual world.', 'Gorilla Energy’ning besh mahsulotidan har biri o‘z vizual olamiga ega.'),
    role: L('Концепт и frontend', 'Concept and frontend', 'Konsept va frontend'),
    challenge: L('Сохранить характер каждого продукта внутри общей интерактивной системы.', 'Give each product its own character within one interactive system.', 'Har bir mahsulotning xarakterini yagona interaktiv tizimda saqlash.'),
    solution: [
      L('Типографика, материал и движение меняются вместе с продуктовым миром.', 'Typography, material and motion change with each product world.', 'Tipografika, material va harakat mahsulot olami bilan birga o‘zgaradi.'),
      L('Полная, облегчённая и reduced-motion версии описаны общей системой возможностей.', 'Full, lite and reduced-motion modes follow a shared capability policy.', 'To‘liq, yengil va kamaytirilgan animatsiya rejimlari yagona siyosat bilan boshqariladi.')
    ],
    evidence: [
      { title: L('Опубликованный концепт', 'Published concept', 'Nashr etilgan konsept'), text: L('Открыты сайт, код и документация motion-системы.', 'The website, code and motion-system documentation are public.', 'Sayt, kod va animatsiya tizimi hujjatlari ochiq.'), url: `${LIVE}gorilla-five-signals-concept/` }
    ],
    note: L('Независимая портфолио-работа. Не заказана Gorilla Energy и не является официальным сайтом бренда.', 'An independent portfolio study, not commissioned by Gorilla Energy or an official brand website.', 'Mustaqil portfolio ishi. Gorilla Energy buyurtmasi emas va brendning rasmiy sayti hisoblanmaydi.')
  },
  {
    slug: 'tayvero', title: 'Tayvero', category: 'product', featured: false,
    kind: L('В разработке', 'In development', 'Ishlab chiqilmoqda'),
    color: '#111111', ink: '#f4f4ed', image: null,
    liveURL: null, sourceURL: `${GH}tayvero`,
    tags: ['CRM', 'TypeScript', 'Agent workflows'],
    summary: L('CRM, в которой AI-процессы опираются на общий контекст, действуют через подтверждения и сохраняют историю.', 'A CRM where AI workflows draw on shared context, act through approvals and keep a history.', 'AI jarayonlari umumiy kontekstga tayanadigan, tasdiq orqali ishlaydigan va tarixni saqlaydigan CRM.'),
    role: L('Продуктовая и full-stack разработка', 'Product and full-stack engineering', 'Mahsulot va full-stack ishlab chiqish'),
    challenge: L('Связать работу с клиентами и действия AI с ответственными, правилами и проверяемым результатом.', 'Connect customer work and AI actions to owners, policies and observable outcomes.', 'Mijozlar bilan ish va AI amallarini mas’ullar, qoidalar va tekshiriladigan natijalar bilan bog‘lash.'),
    solution: [
      L('Контакты, компании, сделки и задачи формируют общий рабочий контекст.', 'Contacts, companies, deals and tasks form a shared working context.', 'Kontaktlar, kompaniyalar, bitimlar va vazifalar umumiy ish kontekstini yaratadi.'),
      L('Значимые действия связаны с политиками подтверждения и журналом результатов.', 'Consequential actions are connected to approval policies and result records.', 'Muhim amallar tasdiqlash qoidalari va natijalar jurnali bilan bog‘langan.')
    ],
    evidence: [
      { title: L('Открытый репозиторий', 'Open repository', 'Ochiq repozitoriy'), text: L('Код, архитектура и текущие ограничения описаны публично.', 'Code, architecture and current limitations are documented publicly.', 'Kod, arxitektura va joriy cheklovlar ochiq hujjatlashtirilgan.'), url: `${GH}tayvero` }
    ],
    note: L('Активная разработка. Полная эксплуатационная готовность продукта пока не заявлена.', 'In active development. Whole-product production readiness is not claimed.', 'Faol ishlab chiqilmoqda. Mahsulotning to‘liq foydalanishga tayyorligi hali da’vo qilinmaydi.')
  },
  {
    slug: 'sentinel', title: 'Sentinel Edge', category: 'experiment', featured: false,
    kind: L('Embedded-прототип', 'Embedded prototype', 'Embedded prototip'),
    color: '#111111', ink: '#f4f4ed', image: null,
    liveURL: `${LIVE}sentinel-edge-smart-system/`, sourceURL: `${GH}sentinel-edge-smart-system`,
    tags: ['C++', 'Node.js', 'React'],
    summary: L('От датчиков и прошивки до телеметрии в браузере.', 'From sensors and firmware to telemetry in the browser.', 'Datchiklar va mikrodasturdan brauzerdagi telemetriyagacha.'),
    role: L('Embedded и full-stack', 'Embedded and full-stack', 'Embedded va full-stack'),
    challenge: L('Показывать изменения среды и объяснять состояния системы без облачной обработки.', 'Show environmental changes and explain system states without cloud processing.', 'Muhit o‘zgarishlarini ko‘rsatish va tizim holatlarini bulutli qayta ishlashsiz tushuntirish.'),
    solution: [
      L('Прошивка использует baseline и конечный автомат; Node.js связывает serial с WebSocket.', 'Firmware uses a baseline and state machine; Node.js bridges serial data to WebSocket.', 'Mikrodastur bazaviy model va holatlar avtomatidan foydalanadi; Node.js serial ma’lumotni WebSocket’ga uzatadi.'),
      L('React-панель показывает телеметрию, события и диагностические состояния.', 'A React dashboard displays telemetry, events and diagnostic states.', 'React paneli telemetriya, hodisalar va diagnostika holatlarini ko‘rsatadi.')
    ],
    evidence: [
      { title: L('От устройства до UI', 'From device to UI', 'Qurilmadan interfeysgacha'), text: L('Открыты firmware, bridge, dashboard и документация протокола.', 'Firmware, bridge, dashboard and protocol documentation are public.', 'Mikrodastur, ko‘prik, panel va protokol hujjatlari ochiq.'), url: `${GH}sentinel-edge-smart-system` }
    ],
    note: L('Публичное демо показывает панель. Живая телеметрия требует локального устройства и serial bridge.', 'The public demo shows the dashboard. Live telemetry requires a local device and serial bridge.', 'Ochiq demo panelni ko‘rsatadi. Jonli telemetriya uchun lokal qurilma va serial ko‘prik kerak.')
  }
];

// Additional documented portfolio work; see research/supplement-data.js for provenance.
projects.push(...[
  {
    "featured": false,
    "image": null,
    "liveURL": "https://softlylove.uz",
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "softly",
    "title": "Softly / CoupleOS",
    "category": "product",
    "kind": {
      "ru": "Личный продукт",
      "en": "Founder-led product",
      "uz": "Shaxsiy mahsulot"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/coupleos.md",
    "tags": [
      "Next.js",
      "PWA",
      "Product design"
    ],
    "summary": {
      "ru": "Приватное пространство, где пара отвечает на вопросы, ведёт общие привычки и хранит воспоминания.",
      "en": "A private space where a couple answers questions, keeps up shared habits and saves memories.",
      "uz": "Juftlik savollarga javob beradigan, umumiy odatlarni yuritadigan va xotiralarni saqlaydigan shaxsiy makon."
    },
    "role": {
      "ru": "Основатель, продукт, UX, full-stack и QA",
      "en": "Founder, product, UX, full-stack and QA",
      "uz": "Asoschi, mahsulot, UX, full-stack va QA"
    },
    "challenge": {
      "ru": "Сделать повседневные сценарии для двоих простыми в использовании и бережно работать с личными данными.",
      "en": "Make everyday interactions for two people easy to use while handling personal data carefully.",
      "uz": "Ikki kishining kundalik muloqotini foydalanishga oson qilish va shaxsiy ma’lumotlarga ehtiyotkor munosabatda bo‘lish."
    },
    "solution": [
      {
        "ru": "Сценарии знакомства с продуктом, объединения в пару и ежедневных вопросов разделены на модули.",
        "en": "Onboarding, pairing and daily questions are separated into product modules.",
        "uz": "Tanishuv, juftlikka ulanish va kundalik savollar alohida modullarga ajratilgan."
      },
      {
        "ru": "Mobile-first интерфейс связан с авторизацией и изоляцией данных пары.",
        "en": "The mobile-first interface is connected to authentication and couple-level data isolation.",
        "uz": "Mobil interfeys autentifikatsiya va juftlik ma’lumotlarini ajratish bilan bog‘langan."
      }
    ],
    "note": {
      "ru": "Сайт доступен; исходный код приватный. CoupleOS и SoftlyApp относятся к одной продуктовой линии.",
      "en": "The site is available; source code is private. CoupleOS and SoftlyApp belong to the same product line.",
      "uz": "Sayt ochiq; manba kodi yopiq. CoupleOS va SoftlyApp bitta mahsulot yo‘nalishiga kiradi."
    },
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/coupleos.md",
      "liveHTTPStatus": 200,
      "aliases": [
        "CoupleOS",
        "SoftlyApp"
      ],
      "roleBasis": "Owner-authored public case"
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/coupleos.md"
      }
    ]
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "wedding-invitations",
    "title": "Wedding Invitations",
    "category": "product",
    "kind": {
      "ru": "Продукт в разработке",
      "en": "Product in development",
      "uz": "Ishlab chiqilayotgan mahsulot"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/wedding-invitations-uz.md",
    "tags": [
      "TypeScript",
      "PostgreSQL",
      "RU / UZ"
    ],
    "summary": {
      "ru": "Сервис свадебных сайтов для Узбекистана с редактором, списком гостей, приватной публикацией и RSVP.",
      "en": "A wedding-website service for Uzbekistan with an editor, guest list, private publishing and RSVP.",
      "uz": "Muharrir, mehmonlar ro‘yxati, yopiq nashr va RSVP’ga ega O‘zbekiston uchun to‘y saytlari xizmati."
    },
    "role": {
      "ru": "Требования, информационная архитектура, API-контракт, локализация и QA",
      "en": "Requirements, information architecture, API contracts, localisation and QA",
      "uz": "Talablar, axborot arxitekturasi, API shartnomalari, mahalliylashtirish va QA"
    },
    "challenge": {
      "ru": "Согласовать визуальную свободу приглашения с совместным редактированием и приватностью гостей.",
      "en": "Balance an invitation’s visual freedom with collaborative editing and guest privacy.",
      "uz": "Taklifnomaning vizual erkinligini hamkorlikdagi tahrir va mehmonlar maxfiyligi bilan uyg‘unlashtirish."
    },
    "solution": [
      {
        "ru": "Редактор, публикации и ответы гостей связаны единым контрактом данных.",
        "en": "The editor, publications and guest responses share one data contract.",
        "uz": "Muharrir, nashrlar va mehmon javoblari yagona ma’lumotlar shartnomasiga bog‘langan."
      },
      {
        "ru": "Русский, узбекская латиница и кириллица предусмотрены в модели контента.",
        "en": "The content model supports Russian, Uzbek Latin and Uzbek Cyrillic.",
        "uz": "Kontent modeli rus tili, o‘zbek lotin va kirill yozuvlarini qo‘llaydi."
      }
    ],
    "note": {
      "ru": "Локальная демонстрация отделена от непроверенных внешних платежей, рассылок и wildcard-доменов.",
      "en": "The local demonstration is separate from unverified external payments, delivery and wildcard domains.",
      "uz": "Lokal namoyish tashqi to‘lovlar, jo‘natmalar va wildcard domenlarining tekshirilmagan imkoniyatlaridan ajratilgan."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/wedding-invitations-uz.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/wedding-invitations-uz.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "telegram-sheets",
    "title": "Telegram × Sheets",
    "category": "automation",
    "kind": {
      "ru": "Release candidate",
      "en": "Release candidate",
      "uz": "Relizga nomzod"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/telegram-google-sheets-task-bot.md",
    "tags": [
      "Apps Script",
      "Google Sheets",
      "Telegram"
    ],
    "summary": {
      "ru": "Управление задачами в Telegram с Google Sheets как постоянным хранилищем.",
      "en": "Task management in Telegram with Google Sheets as persistent storage.",
      "uz": "Doimiy saqlash uchun Google Sheets’dan foydalanuvchi Telegram vazifalar tizimi."
    },
    "role": {
      "ru": "Архитектура, автоматизация и QA",
      "en": "Architecture, automation and QA",
      "uz": "Arxitektura, avtomatlashtirish va QA"
    },
    "challenge": {
      "ru": "Дать небольшой команде управляемый workflow без отдельного сервера и случайных правок в таблице.",
      "en": "Give a small team a controlled workflow without a standalone server or untracked spreadsheet edits.",
      "uz": "Kichik jamoaga alohida serversiz va nazoratsiz jadval tahrirlarisiz boshqariladigan ish jarayonini berish."
    },
    "solution": [
      {
        "ru": "Задачи, журнал, исходящие события и Telegram offset входят в атомарный план записи.",
        "en": "Tasks, audit, outgoing events and the Telegram offset are included in one atomic write plan.",
        "uz": "Vazifalar, audit, chiquvchi hodisalar va Telegram offset atomar yozish rejasiga kiradi."
      },
      {
        "ru": "AI-интерпретация показывается перед подтверждением; callback-кнопки подписаны и версионируются.",
        "en": "AI interpretations are previewed before confirmation; callback actions are signed and versioned.",
        "uz": "AI talqini tasdiqlashdan oldin ko‘rsatiladi; callback amallari imzolangan va versiyalangan."
      }
    ],
    "note": {
      "ru": "Локальный release candidate. Live-проверка Apps Script, Telegram и голосовых провайдеров в публичной карточке остаётся открытой.",
      "en": "A local release candidate. Live Apps Script, Telegram and voice-provider acceptance remains open in the public case.",
      "uz": "Lokal relizga nomzod. Ochiq tahlilda Apps Script, Telegram va ovoz provayderlarini jonli tekshirish hali yakunlanmagan."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/telegram-google-sheets-task-bot.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/telegram-google-sheets-task-bot.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "growthops",
    "title": "GrowthOps AI",
    "category": "automation",
    "kind": {
      "ru": "Каталог решений",
      "en": "Solution catalogue",
      "uz": "Yechimlar katalogi"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/growthops-ai",
    "sourceType": "public_catalog",
    "tags": [
      "Business workflows",
      "AI",
      "PostgreSQL"
    ],
    "summary": {
      "ru": "Семейство прикладных автоматизаций для записи, поддержки, продаж и операционного контроля.",
      "en": "A family of practical automations for booking, support, sales and operational control.",
      "uz": "Yozilish, yordam, savdo va operatsion nazorat uchun amaliy avtomatlashtirish yechimlari oilasi."
    },
    "role": {
      "ru": "Архитектура решений и продуктовая декомпозиция",
      "en": "Solution architecture and product decomposition",
      "uz": "Yechimlar arxitekturasi va mahsulotni qismlarga ajratish"
    },
    "challenge": {
      "ru": "Разделить широкий запрос на AI-автоматизацию на конкретные бизнес-процессы с явными границами.",
      "en": "Turn a broad AI-automation request into specific business workflows with explicit boundaries.",
      "uz": "Keng AI-avtomatlashtirish talabini aniq chegarali biznes jarayonlariga ajratish."
    },
    "solution": [
      {
        "ru": "Расчёты, резервы и подтверждения принадлежат детерминированной логике; модель готовит черновик.",
        "en": "Calculations, reservations and approvals stay in deterministic logic; the model prepares a draft.",
        "uz": "Hisob-kitob, band qilish va tasdiqlar deterministik mantiqda qoladi; model qoralama tayyorlaydi."
      },
      {
        "ru": "Для сценариев описаны ограничения, стадии поставки и дальнейший порядок разработки.",
        "en": "Scenarios document their limitations, delivery stages and development order.",
        "uz": "Ssenariylar uchun cheklovlar, yetkazish bosqichlari va keyingi ishlab chiqish tartibi tavsiflangan."
      }
    ],
    "note": {
      "ru": "Это одна коллекция решений. Публичный репозиторий содержит каталог; код продуктов закрыт.",
      "en": "This is one solution collection. The public repository contains a catalogue; product source code is private.",
      "uz": "Bu bitta yechimlar to‘plami. Ochiq repozitoriyda katalog bor; mahsulot kodi yopiq."
    },
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_catalog",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/growthops-ai",
      "inventoryUnit": "family",
      "publicRepoFiles": [
        "README.md"
      ],
      "unverifiedClaimsOmitted": [
        "31 shipped products",
        "1023 tests",
        "50 concurrency checks"
      ]
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/growthops-ai"
      }
    ]
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "ai-classroom",
    "title": "AI Classroom",
    "category": "product",
    "kind": {
      "ru": "Инженерная основа",
      "en": "Engineering foundation",
      "uz": "Muhandislik asosi"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/ai-classroom.md",
    "tags": [
      "FastAPI",
      "Python workers",
      "React"
    ],
    "summary": {
      "ru": "Аналитика учебной аудитории с источником каждого вывода и проверкой человеком.",
      "en": "Classroom analytics with a source for each conclusion and human review.",
      "uz": "Har bir xulosaning manbasi va inson tekshiruvi bo‘lgan auditoriya tahlili."
    },
    "role": {
      "ru": "Архитектура, доменная модель, AI/backend, dashboard и QA",
      "en": "Architecture, domain model, AI/backend, dashboard and QA",
      "uz": "Arxitektura, domen modeli, AI/backend, panel va QA"
    },
    "challenge": {
      "ru": "Сделать вывод AI прослеживаемым до события, качества данных и решения проверяющего.",
      "en": "Trace an AI conclusion back to an event, data quality and a reviewer’s decision.",
      "uz": "AI xulosasini hodisa, ma’lumot sifati va tekshiruvchi qarorigacha kuzatish."
    },
    "solution": [
      {
        "ru": "Событие содержит временной диапазон, источник, уверенность и статус ручной проверки.",
        "en": "Each event records a time range, source, confidence and review status.",
        "uz": "Har bir hodisa vaqt oralig‘i, manba, ishonchlilik va tekshiruv holatini saqlaydi."
      },
      {
        "ru": "Локальная обработка медиа и воспроизводимые демонстрации отделены от установки в реальной аудитории.",
        "en": "Local media processing and reproducible demos are separated from deployment in a real classroom.",
        "uz": "Lokal media qayta ishlash va takrorlanuvchi demolar haqiqiy auditoriyaga o‘rnatishdan ajratilgan."
      }
    ],
    "note": {
      "ru": "Приватная инженерная основа. Внедрение в учебном заведении и результативность модели не заявлены.",
      "en": "A private engineering foundation; institutional deployment and model effectiveness are not claimed.",
      "uz": "Yopiq muhandislik asosi; ta’lim muassasasida joriy etish va model samaradorligi da’vo qilinmaydi."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/ai-classroom.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/ai-classroom.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "car-superapp",
    "title": "CarSuperApp",
    "category": "product",
    "kind": {
      "ru": "Платформа в разработке",
      "en": "Platform in development",
      "uz": "Ishlab chiqilayotgan platforma"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/carsuperapp.md",
    "tags": [
      "PWA",
      "NestJS",
      "PostgreSQL"
    ],
    "summary": {
      "ru": "Платформа, в которой автосервис ведёт клиентов, автомобили, заказ-наряды и филиалы.",
      "en": "A platform where a service centre manages customers, vehicles, work orders and branches.",
      "uz": "Avtoservis mijozlar, avtomobillar, buyurtma-naryadlar va filiallarni yuritadigan platforma."
    },
    "role": {
      "ru": "Product/system architecture, backend и quality engineering",
      "en": "Product/system architecture, backend and quality engineering",
      "uz": "Mahsulot va tizim arxitekturasi, backend va sifat muhandisligi"
    },
    "challenge": {
      "ru": "Спроектировать процессы автосервиса с изоляцией организаций, филиалов и прав доступа.",
      "en": "Design service-centre workflows with organisation, branch and permission boundaries.",
      "uz": "Tashkilot, filial va ruxsat chegaralari bilan avtoservis ish jarayonlarini loyihalash."
    },
    "solution": [
      {
        "ru": "Модульный монолит объединяет PWA, API, очередь задач и хранилище файлов.",
        "en": "A modular monolith connects the PWA, API, job queue and file storage.",
        "uz": "Modulli monolit PWA, API, vazifalar navbati va fayl saqlashni bog‘laydi."
      },
      {
        "ru": "Границы арендаторов, аудит и восстановление выделены в отдельные правила и проверки.",
        "en": "Tenant boundaries, audit and recovery have explicit rules and checks.",
        "uz": "Mijoz tashkilotlari chegaralari, audit va tiklash uchun alohida qoidalar va tekshiruvlar bor."
      }
    ],
    "note": {
      "ru": "Реализованная foundation-стадия описана в карточке. Полный запущенный SaaS не заявлен.",
      "en": "The public case describes an implemented foundation stage, not a fully launched SaaS.",
      "uz": "Ochiq tahlil amalga oshirilgan asos bosqichini tavsiflaydi; to‘liq ishga tushgan SaaS da’vo qilinmaydi."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/carsuperapp.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/carsuperapp.md"
    }
  },
  {
    "featured": false,
    "image": "/samandar-portfolio/assets/projects/helion.webp",
    "liveURL": "https://samandarmansurkhodjaev2713.github.io/helion/",
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "helion",
    "title": "Helion",
    "category": "web",
    "sourceType": "public_source",
    "kind": {
      "ru": "Кинематографичный концепт",
      "en": "Cinematic concept",
      "uz": "Kinematografik konsept"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/helion",
    "tags": [
      "React",
      "TypeScript",
      "Video / Canvas"
    ],
    "summary": {
      "ru": "Космический туризм как последовательность управляемых прокруткой сцен.",
      "en": "Space tourism as a sequence of scroll-directed scenes.",
      "uz": "Aylantirish bilan boshqariladigan sahnalar orqali kosmik turizm."
    },
    "role": {
      "ru": "Концепт, frontend и motion",
      "en": "Concept, frontend and motion",
      "uz": "Konsept, frontend va animatsiya"
    },
    "challenge": {
      "ru": "Сохранить характер видеоистории на desktop и телефоне с разными возможностями воспроизведения.",
      "en": "Keep the character of a video-led story across desktop and mobile playback constraints.",
      "uz": "Video hikoya xarakterini desktop va mobil ijro cheklovlari orasida saqlash."
    },
    "solution": [
      {
        "ru": "Desktop управляет видео прокруткой; мобильная версия использует облегчённую покадровую подачу.",
        "en": "Desktop scrubs video with scroll; mobile uses a lighter frame-based presentation.",
        "uz": "Desktop’da video aylantirish bilan boshqariladi; mobil versiya yengil kadrli taqdimotdan foydalanadi."
      },
      {
        "ru": "Canvas-звёзды, курсор и переходы учитывают reduced motion и видимость вкладки.",
        "en": "Canvas stars, cursor and transitions account for reduced motion and tab visibility.",
        "uz": "Canvas yulduzlari, kursor va o‘tishlar kamaytirilgan animatsiya hamda sahifa ko‘rinishini hisobga oladi."
      }
    ],
    "note": {
      "ru": "Авторский сайт вымышленной программы космического туризма.",
      "en": "An independent website for a fictional space-tourism programme.",
      "uz": "Xayoliy kosmik turizm dasturi uchun mualliflik sayti."
    },
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_source",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/helion",
      "liveHTTPStatus": 200,
      "inspected": [
        "README",
        "public repository tree"
      ]
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/helion"
      }
    ]
  },
  {
    "featured": false,
    "image": null,
    "liveURL": "https://samandarmansurkhodjaev2713.github.io/cardioguard/",
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "cardioguard",
    "title": "CardioGuard",
    "category": "product",
    "sourceType": "public_source",
    "kind": {
      "ru": "Академический прототип",
      "en": "Academic prototype",
      "uz": "Akademik prototip"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/cardioguard",
    "tags": [
      "React Native",
      "Expo",
      "Domain logic"
    ],
    "summary": {
      "ru": "Мобильный мониторинг показателей с локальной аналитикой и отчётом для врача.",
      "en": "Mobile health-metric tracking with local analytics and a report for a doctor.",
      "uz": "Lokal tahlil va shifokor uchun hisobotli mobil ko‘rsatkichlar kuzatuvi."
    },
    "role": {
      "ru": "Кроссплатформенная архитектура, доменная логика, UX и QA",
      "en": "Cross-platform architecture, domain logic, UX and QA",
      "uz": "Kross-platforma arxitekturasi, domen mantig‘i, UX va QA"
    },
    "challenge": {
      "ru": "Разделить показатели, расчётные модели и пользовательский интерфейс, сохранив воспроизводимость результата.",
      "en": "Separate measurements, calculation models and the interface while keeping results reproducible.",
      "uz": "Natijani takrorlash imkonini saqlagan holda o‘lchovlar, hisoblash modellari va interfeysni ajratish."
    },
    "solution": [
      {
        "ru": "Чистые расчётные модули работают отдельно от UI, хранения и платформенных функций.",
        "en": "Pure calculation modules are separate from UI, persistence and platform services.",
        "uz": "Sof hisoblash modullari UI, saqlash va platforma xizmatlaridan ajratilgan."
      },
      {
        "ru": "Локальные данные, RU/UZ, отчёты и интерфейсы пациента и врача собраны в Expo-приложении.",
        "en": "Local data, RU/UZ, reports and patient/doctor views are composed in an Expo application.",
        "uz": "Lokal ma’lumotlar, RU/UZ, hisobotlar va bemor/shifokor ko‘rinishlari Expo ilovasida birlashtirilgan."
      }
    ],
    "note": {
      "ru": "Демонстрационные расчёты требуют клинической валидации. Это не сертифицированное медицинское ПО.",
      "en": "The demonstration calculations require clinical validation. This is not certified medical software.",
      "uz": "Namoyish hisoblari klinik tekshiruvni talab qiladi. Bu sertifikatlangan tibbiy dastur emas."
    },
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_source",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/cardioguard",
      "liveHTTPStatus": 200,
      "aliases": [
        "Kotlin prototype",
        "React Native application"
      ],
      "inspected": [
        "README",
        "domain/test tree"
      ]
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/cardioguard"
      }
    ]
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "marketbot",
    "title": "Marketbot",
    "category": "automation",
    "kind": {
      "ru": "Приватная система",
      "en": "Private system",
      "uz": "Yopiq tizim"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/marketbot.md",
    "tags": [
      "Python",
      "RabbitMQ",
      "Telegram"
    ],
    "summary": {
      "ru": "Система принимает офферы, ведёт подписки и доводит коммерческие события до уведомления пользователю.",
      "en": "A system that ingests offers, manages subscriptions and carries commercial events through to user notifications.",
      "uz": "Tizim takliflarni qabul qiladi, obunalarni yuritadi va savdo hodisalarini foydalanuvchiga bildirishnoma qilib yetkazadi."
    },
    "role": {
      "ru": "Backend-архитектура, интеграции и operational QA",
      "en": "Backend architecture, integrations and operational QA",
      "uz": "Backend arxitekturasi, integratsiyalar va operatsion QA"
    },
    "challenge": {
      "ru": "Согласовать поступление офферов, подписки и уведомления при сбоях внешних источников.",
      "en": "Coordinate offer ingestion, subscriptions and notifications when external sources fail.",
      "uz": "Tashqi manbalar ishlamay qolganda takliflarni olish, obunalar va bildirishnomalarni muvofiqlashtirish."
    },
    "solution": [
      {
        "ru": "Сбор, нормализация, подписки, партнёрские ссылки и доставка разделены на сервисы.",
        "en": "Ingestion, normalisation, subscriptions, affiliate links and delivery are separated into services.",
        "uz": "Yig‘ish, normallashtirish, obunalar, hamkorlik havolalari va yetkazish alohida xizmatlarga ajratilgan."
      },
      {
        "ru": "Очереди и административная панель дают контроль над задержками и повторной обработкой.",
        "en": "Queues and an admin interface expose delays and retry processing.",
        "uz": "Navbatlar va boshqaruv paneli kechikishlar hamda qayta ishlashni nazorat qilishga yordam beradi."
      }
    ],
    "note": {
      "ru": "Исходный код и коммерческие данные приватны; открыта архитектурная карточка.",
      "en": "Source code and commercial data are private; an architecture case is public.",
      "uz": "Manba kodi va tijoriy ma’lumotlar yopiq; arxitektura tahlili ochiq."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/marketbot.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/marketbot.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "izatullo",
    "title": "IZATULO / BEL ALMA",
    "category": "web",
    "kind": {
      "ru": "B2B-сайт",
      "en": "B2B website",
      "uz": "B2B sayt"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/izatulo-bel-alma.md",
    "tags": [
      "HTML / CSS / JS",
      "SEO",
      "RU / UZ / EN"
    ],
    "summary": {
      "ru": "Каталог поставщика угля, где покупатель сравнивает фракции по характеристикам и пишет в Telegram.",
      "en": "A coal supplier’s catalogue where buyers compare grades by specification and get in touch on Telegram.",
      "uz": "Xaridor fraksiyalarni xususiyatlari bo‘yicha taqqoslab, Telegram orqali murojaat qiladigan ko‘mir katalogi."
    },
    "role": {
      "ru": "Product/UX, frontend, структура контента, SEO и QA",
      "en": "Product/UX, frontend, content architecture, SEO and QA",
      "uz": "Mahsulot/UX, frontend, kontent tuzilmasi, SEO va QA"
    },
    "challenge": {
      "ru": "Помочь B2B-покупателю выбрать продукт по характеристикам и подготовить предметный запрос.",
      "en": "Help a B2B buyer choose by specification and prepare a specific enquiry.",
      "uz": "B2B xaridorga xususiyatlar bo‘yicha mahsulot tanlash va aniq so‘rov tayyorlashda yordam berish."
    },
    "solution": [
      {
        "ru": "Товары и переводы вынесены в отдельный слой данных с проверками структуры и ресурсов.",
        "en": "Products and translations live in a separate data layer with structure and asset checks.",
        "uz": "Mahsulotlar va tarjimalar tuzilma hamda resurs tekshiruvlari bilan alohida ma’lumotlar qatlamida."
      },
      {
        "ru": "Статические языковые страницы, canonical, hreflang и Telegram-черновик поддерживают путь к обращению.",
        "en": "Static locale pages, canonical/hreflang and a Telegram draft support the enquiry journey.",
        "uz": "Statik til sahifalari, canonical/hreflang va Telegram qoralamasi murojaat yo‘lini qo‘llaydi."
      }
    ],
    "note": {
      "ru": "Действующая ссылка на сайт требует повторной проверки; архитектурное описание доступно.",
      "en": "The live website URL needs rechecking; the architecture description is available.",
      "uz": "Jonli sayt havolasini qayta tekshirish kerak; arxitektura tavsifi mavjud."
    },
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/izatulo-bel-alma.md",
      "documentedLiveURL": "https://izzatullo.uz/",
      "liveHTTPStatus": 503,
      "doNotPresentAsCurrentOutage": true,
      "privateRepoCurrent": true
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/izatulo-bel-alma.md"
      }
    ]
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "forge",
    "title": "Forge / Learning OS",
    "category": "product",
    "kind": {
      "ru": "Платформа обучения в разработке",
      "en": "Learning platform in development",
      "uz": "Ishlab chiqilayotgan ta’lim platformasi"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/forge-learning-os.md",
    "tags": [
      "Next.js",
      "Prisma",
      "Product architecture"
    ],
    "summary": {
      "ru": "Платформа, где учатся на проектных заданиях, проходят проверки и собирают артефакты в портфолио.",
      "en": "A platform where people learn through project missions, pass checks and collect artifacts into a portfolio.",
      "uz": "Loyiha topshiriqlari orqali o‘rganib, tekshiruvlardan o‘tib, natijalarni portfolioga yig‘adigan platforma."
    },
    "role": {
      "ru": "Продуктовая архитектура, UX и full-stack",
      "en": "Product architecture, UX and full-stack",
      "uz": "Mahsulot arxitekturasi, UX va full-stack"
    },
    "challenge": {
      "ru": "Связать учебный прогресс с тем, что человек действительно создал и может показать.",
      "en": "Connect learning progress to what someone has built and can demonstrate.",
      "uz": "O‘rganishdagi rivojlanishni inson yaratgan va namoyish eta oladigan natija bilan bog‘lash."
    },
    "solution": [
      {
        "ru": "Модель содержит tracks, missions, gates, evidence и portfolio cases.",
        "en": "The model includes tracks, missions, gates, evidence and portfolio cases.",
        "uz": "Model yo‘nalishlar, topshiriqlar, tekshiruv bosqichlari, dalillar va portfolio loyihalarini o‘z ichiga oladi."
      },
      {
        "ru": "Учебный сценарий, проверка и подготовка кейса отделены от UI бизнес-слоем.",
        "en": "Learning, review and case preparation are separated from the UI by a business layer.",
        "uz": "O‘qish, tekshirish va loyiha tahlilini tayyorlash biznes qatlami orqali UI’dan ajratilgan."
      }
    ],
    "note": {
      "ru": "Приватная активная разработка. Публичный production и завершённая автоматизация проверки не заявлены.",
      "en": "Private active development. Public production and complete automated assessment are not claimed.",
      "uz": "Yopiq faol ishlab chiqish. Ochiq production va to‘liq avtomatik baholash da’vo qilinmaydi."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/forge-learning-os.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/forge-learning-os.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "belfproctor",
    "title": "BelfProctor",
    "category": "product",
    "kind": {
      "ru": "Приватная desktop-система",
      "en": "Private desktop system",
      "uz": "Yopiq desktop tizimi"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/belfproctor.md",
    "tags": [
      "C#",
      "Node.js",
      "React"
    ],
    "summary": {
      "ru": "Windows-агент передаёт телеметрию на сервер, а проверяющий разбирает события в своём рабочем месте.",
      "en": "A Windows agent sends telemetry for ingestion, and a reviewer works through events in a dedicated workspace.",
      "uz": "Windows agenti telemetriyani yuboradi, tekshiruvchi esa hodisalarni o‘z ish maydonida ko‘rib chiqadi."
    },
    "role": {
      "ru": "Backend, доменная логика, интеграции и QA",
      "en": "Backend, domain logic, integrations and QA",
      "uz": "Backend, domen mantig‘i, integratsiyalar va QA"
    },
    "challenge": {
      "ru": "Согласовать состояние desktop-агента, передачу материалов и ручную проверку событий.",
      "en": "Coordinate desktop-agent state, material uploads and manual event review.",
      "uz": "Desktop agent holati, materiallarni yuborish va hodisalarni qo‘lda tekshirishni muvofiqlashtirish."
    },
    "solution": [
      {
        "ru": "Агент, ingestion API и административный интерфейс имеют отдельные границы ответственности.",
        "en": "The agent, ingestion API and admin interface have separate responsibilities.",
        "uz": "Agent, qabul qilish API’si va boshqaruv interfeysi alohida mas’uliyatga ega."
      },
      {
        "ru": "Политики, файловые операции и передача отчёта проверяются через изолированные зависимости.",
        "en": "Policies, file operations and report transmission are checked through isolated dependencies.",
        "uz": "Siyosatlar, fayl amallari va hisobot uzatish izolyatsiyalangan bog‘liqliklar orqali tekshiriladi."
      }
    ],
    "note": {
      "ru": "Публично доступно описание архитектуры. Реальные события и данные проверяемых не раскрываются.",
      "en": "An architecture description is public; real events and participant data are not exposed.",
      "uz": "Arxitektura tavsifi ochiq; haqiqiy hodisalar va ishtirokchilar ma’lumotlari oshkor etilmaydi."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/belfproctor.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/belfproctor.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "laplacefx",
    "title": "LaplaceFX",
    "category": "experiment",
    "kind": {
      "ru": "Исследовательский прототип",
      "en": "Research prototype",
      "uz": "Tadqiqot prototipi"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/laplacefx.md",
    "tags": [
      "Python",
      "Time-series data",
      "Observability"
    ],
    "summary": {
      "ru": "Прототип для проверки торговых гипотез с риск-контролем и наблюдаемой demo-логикой.",
      "en": "A prototype for researching trading hypotheses, with risk controls and observable demo logic.",
      "uz": "Xavf nazorati va kuzatiladigan demo mantig‘i bilan savdo gipotezalarini tadqiq qiladigan prototip."
    },
    "role": {
      "ru": "Архитектура исследовательского workflow и Telegram-интерфейс",
      "en": "Research-workflow architecture and Telegram interface",
      "uz": "Tadqiqot ish jarayoni arxitekturasi va Telegram interfeysi"
    },
    "challenge": {
      "ru": "Разделить рыночные данные, сигнал, риск и demo-исполнение, сохранив объяснение решения.",
      "en": "Separate market data, signals, risk and demo execution while preserving the rationale.",
      "uz": "Qaror izohini saqlagan holda bozor ma’lumotlari, signal, xavf va demo ijroni ajratish."
    },
    "solution": [
      {
        "ru": "Python-приложение разделяет Telegram UX, исследование, состояние позиций и мониторинг.",
        "en": "The Python application separates Telegram UX, research, position state and monitoring.",
        "uz": "Python ilovasi Telegram UX, tadqiqot, pozitsiya holati va monitoringni ajratadi."
      },
      {
        "ru": "Оценка стратегии описана через временные проверки устойчивости и видимые ограничения выборки.",
        "en": "Strategy assessment is framed around time-based robustness checks and visible sample limits.",
        "uz": "Strategiyani baholash vaqt bo‘yicha barqarorlik tekshiruvlari va tanlanma cheklovlariga asoslanadi."
      }
    ],
    "note": {
      "ru": "Исследование на demo-счёте. Доходность и точность сигналов не обещаются.",
      "en": "Research on a demo account. No return or signal-accuracy claim is made.",
      "uz": "Demo hisobdagi tadqiqot. Daromad yoki signal aniqligi va’da qilinmaydi."
    },
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/laplacefx.md",
      "possibleRelatedWork": "tg-bot-trading",
      "identityRelationshipUnconfirmed": true
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/laplacefx.md"
      }
    ]
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "bioflux",
    "title": "BioFlux Observer",
    "category": "product",
    "sourceType": "public_source",
    "kind": {
      "ru": "Dashboard-прототип",
      "en": "Dashboard prototype",
      "uz": "Panel prototipi"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/bioflux-observer",
    "tags": [
      "React",
      "TypeScript",
      "Telemetry UX"
    ],
    "summary": {
      "ru": "Операторская панель биогазовой станции показывает ход процесса, тревоги и качество данных.",
      "en": "A biogas-plant operator dashboard that shows process state, alarms and data quality.",
      "uz": "Biogaz stansiyasi operator paneli jarayon holati, ogohlantirishlar va ma’lumot sifatini ko‘rsatadi."
    },
    "role": {
      "ru": "Доменная модель, dashboard UX и frontend",
      "en": "Domain model, dashboard UX and frontend",
      "uz": "Domen modeli, panel UX’i va frontend"
    },
    "challenge": {
      "ru": "Помочь оператору отличить отклонение процесса от ненадёжных показаний датчиков.",
      "en": "Help an operator distinguish a process deviation from unreliable sensor readings.",
      "uz": "Operatorga jarayon og‘ishini ishonchsiz datchik ko‘rsatkichlaridan ajratishda yordam berish."
    },
    "solution": [
      {
        "ru": "Состояния, severity, роли и качество сигнала описаны типизированной моделью.",
        "en": "States, severity, roles and signal quality are represented in a typed model.",
        "uz": "Holatlar, jiddiylik, rollar va signal sifati tiplashtirilgan modelda ifodalangan."
      },
      {
        "ru": "Mock API и сценарии позволяют проверять normal, drift, poor-data и alarm-поведение до подключения оборудования.",
        "en": "A mock API and scenarios support normal, drift, poor-data and alarm states before hardware integration.",
        "uz": "Mock API va ssenariylar uskunani ulashdan oldin normal, og‘ish, sifatsiz ma’lumot va ogohlantirish holatlarini tekshirishga yordam beradi."
      }
    ],
    "note": {
      "ru": "Read-only прототип на сценарных данных. Подключение к промышленной станции не заявлено.",
      "en": "A read-only prototype using scenario data. Industrial deployment is not claimed.",
      "uz": "Ssenariy ma’lumotlaridagi faqat ko‘rish prototipi. Sanoat stansiyasiga ulanish da’vo qilinmaydi."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/bioflux-observer"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_source",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/bioflux-observer"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "vfs-automation",
    "title": "VFS Workflow",
    "category": "automation",
    "kind": {
      "ru": "Архивный приватный кейс",
      "en": "Archived private case",
      "uz": "Arxivdagi yopiq loyiha"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/vfs-killer-main.md",
    "tags": [
      "Python",
      "Playwright",
      "Diagnostics"
    ],
    "summary": {
      "ru": "Управляемый браузерный workflow с Telegram-статусами и диагностикой ошибок.",
      "en": "A controlled browser workflow with Telegram status and failure diagnostics.",
      "uz": "Telegram holatlari va xato diagnostikasiga ega boshqariladigan brauzer jarayoni."
    },
    "role": {
      "ru": "Automation architecture, browser workflow и QA",
      "en": "Automation architecture, browser workflow and QA",
      "uz": "Avtomatlashtirish arxitekturasi, brauzer jarayoni va QA"
    },
    "challenge": {
      "ru": "Не терять состояние многошагового сценария при сетевых сбоях и изменениях внешней страницы.",
      "en": "Keep track of state across a multi-step flow when the network fails or the external page changes.",
      "uz": "Tarmoq uzilganda yoki tashqi sahifa o‘zgarganda ko‘p bosqichli jarayon holatini yo‘qotmaslik."
    },
    "solution": [
      {
        "ru": "Шаги workflow, браузер и операторское управление разделены.",
        "en": "Workflow steps, browser control and operator interaction are separated.",
        "uz": "Jarayon qadamlari, brauzer boshqaruvi va operator muloqoti ajratilgan."
      },
      {
        "ru": "Логи, снимки состояния и повторные попытки используются для разбора сбоев.",
        "en": "Logs, state captures and retries support failure investigation.",
        "uz": "Jurnallar, holat tasvirlari va qayta urinishlar nosozlikni tahlil qilishga xizmat qiladi."
      }
    ],
    "note": {
      "ru": "Кейс описывает выполненную работу. В старом реестре текущая сохранность исходников отмечена как неполная; активный сервис не заявлен.",
      "en": "The case describes prior work. The older registry marks retained source as incomplete; no active service is claimed.",
      "uz": "Tahlil avval bajarilgan ishni tavsiflaydi. Eski reyestrda saqlangan kod to‘liq emasligi qayd etilgan; faol xizmat da’vo qilinmaydi."
    },
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/vfs-killer-main.md",
      "lifecycleConflict": "Public case says private commercial; old canonical registry says source_incomplete. Use archived case only."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/vfs-killer-main.md"
      }
    ]
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "med-exe",
    "title": "med-exe",
    "category": "product",
    "kind": {
      "ru": "Desktop-прототип",
      "en": "Desktop prototype",
      "uz": "Desktop prototipi"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/med-exe.md",
    "tags": [
      "Rust",
      "Tauri",
      "SQLite"
    ],
    "summary": {
      "ru": "Локальное Windows-приложение для исследовательских расчётов и отчётов.",
      "en": "A local Windows application for research calculations and reports.",
      "uz": "Tadqiqot hisoblari va hisobotlar uchun lokal Windows ilovasi."
    },
    "role": {
      "ru": "Архитектура, расчётный домен, desktop UX и валидация",
      "en": "Architecture, calculation domain, desktop UX and validation",
      "uz": "Arxitektura, hisoblash domeni, desktop UX va tekshirish"
    },
    "challenge": {
      "ru": "Сделать одинаковый вход воспроизводимым результатом и хранить чувствительные данные локально.",
      "en": "Turn identical inputs into reproducible results and keep sensitive data local.",
      "uz": "Bir xil kirishlardan takrorlanuvchi natija olish va nozik ma’lumotlarni lokal saqlash."
    },
    "solution": [
      {
        "ru": "Rust-ядро расчётов отделено от Tauri-интерфейса типизированной границей IPC.",
        "en": "A typed IPC boundary separates the Rust calculation core from the Tauri interface.",
        "uz": "Tiplashtirilgan IPC chegarasi Rust hisoblash yadrosini Tauri interfeysidan ajratadi."
      },
      {
        "ru": "SQLite, формы и отчёты поддерживают автономный рабочий сценарий.",
        "en": "SQLite, forms and reports support an offline workflow.",
        "uz": "SQLite, shakllar va hisobotlar oflayn ish jarayonini qo‘llaydi."
      }
    ],
    "note": {
      "ru": "Приватный исследовательский прототип. Клиническая сертификация не заявлена.",
      "en": "A private research prototype. Clinical certification is not claimed.",
      "uz": "Yopiq tadqiqot prototipi. Klinik sertifikat da’vo qilinmaydi."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/med-exe.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/med-exe.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "vacation-agent",
    "title": "Vacation Agent",
    "category": "automation",
    "kind": {
      "ru": "Приватная HR-автоматизация",
      "en": "Private HR automation",
      "uz": "Yopiq HR avtomatlashtirish"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/vacation-agent.md",
    "tags": [
      "Python",
      "PostgreSQL",
      "Telegram"
    ],
    "summary": {
      "ru": "Система ведёт отпуска и карточки сотрудников, работает с Excel и готовит кадровые документы.",
      "en": "A system that tracks leave schedules and employee records, works with Excel and prepares HR documents.",
      "uz": "Tizim ta’til jadvali va xodim kartochkalarini yuritadi, Excel bilan ishlaydi va kadrlar hujjatlarini tayyorlaydi."
    },
    "role": {
      "ru": "Backend, workflow и интеграции",
      "en": "Backend, workflow and integrations",
      "uz": "Backend, ish jarayoni va integratsiyalar"
    },
    "challenge": {
      "ru": "Перевести кадровые изменения в контролируемый процесс с ролями и подтверждением.",
      "en": "Turn HR changes into a controlled process with roles and confirmation.",
      "uz": "Kadrlar o‘zgarishlarini rollar va tasdiqlashli boshqariladigan jarayonga aylantirish."
    },
    "solution": [
      {
        "ru": "Импорт Excel сначала показывает diff; изменение применяется после подтверждения.",
        "en": "Excel import first shows a diff; changes are applied after confirmation.",
        "uz": "Excel importi avval farqlarni ko‘rsatadi; o‘zgarishlar tasdiqdan keyin qo‘llanadi."
      },
      {
        "ru": "Журнал, архив и восстановление после перезапуска поддерживают повседневную эксплуатацию.",
        "en": "Audit history, archiving and restart recovery support daily operation.",
        "uz": "Audit tarixi, arxiv va qayta ishga tushgandan keyin tiklash kundalik foydalanishni qo‘llaydi."
      }
    ],
    "note": {
      "ru": "Открыта архитектурная карточка; данные сотрудников и исходный код приватны.",
      "en": "The architecture case is public; employee data and source code are private.",
      "uz": "Arxitektura tahlili ochiq; xodim ma’lumotlari va manba kodi yopiq."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/vacation-agent.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/vacation-agent.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "b24-agent",
    "title": "B24 Sales Analyst",
    "category": "automation",
    "kind": {
      "ru": "Приватная интеграция",
      "en": "Private integration",
      "uz": "Yopiq integratsiya"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/b24agent.md",
    "tags": [
      "Bitrix24",
      "Python",
      "Reporting"
    ],
    "summary": {
      "ru": "Периодические отчёты по продажам Bitrix24 с происхождением каждого показателя.",
      "en": "Periodic Bitrix24 sales reports with the source behind each metric.",
      "uz": "Har bir ko‘rsatkich manbasi ko‘rsatilgan davriy Bitrix24 savdo hisobotlari."
    },
    "role": {
      "ru": "Интеграция CRM, обработка данных и QA",
      "en": "CRM integration, data processing and QA",
      "uz": "CRM integratsiyasi, ma’lumotlarni qayta ishlash va QA"
    },
    "challenge": {
      "ru": "Получать сравнимые отчёты за неделю и месяц с явными правилами расчёта.",
      "en": "Produce comparable weekly and monthly reports with explicit calculation rules.",
      "uz": "Aniq hisoblash qoidalari bilan solishtiriladigan haftalik va oylik hisobotlarni olish."
    },
    "solution": [
      {
        "ru": "Извлечение CRM-данных, доменная обработка и представление отчёта разделены.",
        "en": "CRM extraction, domain processing and report presentation are separated.",
        "uz": "CRM ma’lumotlarini olish, domen qayta ishlashi va hisobot taqdimoti ajratilgan."
      },
      {
        "ru": "Периоды, валюты, повторный запуск и источники фиксируются в интеграционном контуре.",
        "en": "Periods, currencies, repeat runs and sources are explicit in the integration workflow.",
        "uz": "Davrlar, valyutalar, qayta ishga tushirish va manbalar integratsiya jarayonida aniq belgilanadi."
      }
    ],
    "note": {
      "ru": "Рабочие данные CRM и ключи не публикуются; открыт обзор подхода.",
      "en": "Operational CRM data and keys are private; the approach is documented publicly.",
      "uz": "CRM ish ma’lumotlari va kalitlari yopiq; yondashuv ochiq tavsiflangan."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/b24agent.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/b24agent.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "birthday-agent",
    "title": "Birthday Agent",
    "category": "automation",
    "kind": {
      "ru": "Приватный корпоративный бот",
      "en": "Private company bot",
      "uz": "Yopiq korporativ bot"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/birthday-agent.md",
    "tags": [
      "Python",
      "Scheduler",
      "Telegram"
    ],
    "summary": {
      "ru": "Корпоративные поздравления с контролем дат, публикаций и персональных данных.",
      "en": "Company greetings with date, publication and personal-data controls.",
      "uz": "Sanalar, nashrlar va shaxsiy ma’lumotlar nazoratiga ega korporativ tabriklar."
    },
    "role": {
      "ru": "Backend, расписание, интеграции и QA",
      "en": "Backend, scheduling, integrations and QA",
      "uz": "Backend, jadval, integratsiyalar va QA"
    },
    "challenge": {
      "ru": "Запланировать публикацию на нужный день и избежать дублей или лишнего раскрытия данных.",
      "en": "Schedule publication for the right day without duplicates or unnecessary data exposure.",
      "uz": "Nashrni kerakli kunga belgilash, takrorlar va ortiqcha ma’lumot oshkor etilishining oldini olish."
    },
    "solution": [
      {
        "ru": "Календарная логика не зависит от Telegram, базы данных и системных часов.",
        "en": "Calendar logic is separated from Telegram, the database and the system clock.",
        "uz": "Taqvim mantig‘i Telegram, ma’lumotlar bazasi va tizim soatidan ajratilgan."
      },
      {
        "ru": "Предпросмотр импорта, архив, проверка прав канала и журнал сопровождают публикацию.",
        "en": "Import preview, archiving, channel-permission checks and audit accompany publication.",
        "uz": "Import ko‘rigi, arxiv, kanal ruxsatlarini tekshirish va audit nashrni kuzatib boradi."
      }
    ],
    "note": {
      "ru": "Приватный проект. Публичная карточка раскрывает процесс без списка сотрудников.",
      "en": "A private project. The public case documents the process without exposing employee lists.",
      "uz": "Yopiq loyiha. Ochiq tahlil xodimlar ro‘yxatisiz jarayonni tavsiflaydi."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/birthday-agent.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/birthday-agent.md"
    }
  },
  {
    "featured": false,
    "image": null,
    "liveURL": "https://samandarmansurkhodjaev2713.github.io/vamos-spanish/",
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "vamos",
    "title": "¡Vamos!",
    "category": "product",
    "sourceType": "public_source",
    "kind": {
      "ru": "Учебный web-продукт",
      "en": "Learning web product",
      "uz": "O‘quv web-mahsulot"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/vamos-spanish",
    "tags": [
      "JavaScript",
      "Local-first",
      "Audio UX"
    ],
    "summary": {
      "ru": "Веб-приложение, где начинающие учатся слышать, понимать, вспоминать и отвечать на разговорном испанском.",
      "en": "A web app where beginners practise listening, understanding, recalling and responding in conversational Spanish.",
      "uz": "Boshlovchilar so‘zlashuv ispan tilida tinglash, tushunish, eslash va javob berishni mashq qiladigan web-ilova."
    },
    "role": {
      "ru": "Продуктовая структура, frontend, аудио UX и сохранение прогресса",
      "en": "Product structure, frontend, audio UX and progress persistence",
      "uz": "Mahsulot tuzilmasi, frontend, audio UX va rivojlanishni saqlash"
    },
    "challenge": {
      "ru": "Собрать обучение в последовательный мобильный сценарий и сохранять незавершённую попытку.",
      "en": "Build a sequential mobile learning flow and preserve unfinished attempts.",
      "uz": "Ketma-ket mobil o‘quv jarayonini yaratish va tugallanmagan urinishni saqlash."
    },
    "solution": [
      {
        "ru": "Уроки, разговоры, повторение и словарь разделены на небольшие шаги с продолжением с места остановки.",
        "en": "Lessons, conversations, review and vocabulary use small steps with resume support.",
        "uz": "Darslar, suhbatlar, takrorlash va lug‘at davom ettirish imkoniyatli kichik qadamlarga ajratilgan."
      },
      {
        "ru": "Прогресс хранится локально; для записей голоса и офлайн-аудио есть отдельные явные действия.",
        "en": "Progress is local; voice recordings and offline audio have explicit, separate controls.",
        "uz": "Rivojlanish lokal saqlanadi; ovoz yozuvlari va oflayn audio uchun alohida, aniq boshqaruv bor."
      }
    ],
    "note": {
      "ru": "Без облачной синхронизации аккаунтов. Учебная эффективность продукта отдельно не исследована.",
      "en": "No account-based cloud sync. The product’s educational effectiveness has not been separately studied.",
      "uz": "Akkaunt orqali bulutli sinxronlash yo‘q. Mahsulotning ta’lim samaradorligi alohida tadqiq etilmagan."
    },
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_source",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/vamos-spanish",
      "liveHTTPStatus": 200,
      "inspected": [
        "Current README",
        "public live HTML",
        "existing repository tree"
      ]
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/vamos-spanish"
      }
    ]
  },
  {
    "featured": false,
    "image": null,
    "liveURL": null,
    "color": "#111111",
    "ink": "#f4f4ed",
    "slug": "gesture-mouse",
    "title": "Gesture Mouse",
    "category": "experiment",
    "kind": {
      "ru": "Computer vision прототип",
      "en": "Computer-vision prototype",
      "uz": "Kompyuter ko‘rishi prototipi"
    },
    "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/lazy-coding.md",
    "tags": [
      "Python",
      "OpenCV",
      "MediaPipe"
    ],
    "summary": {
      "ru": "Жесты руки с камеры преобразуются в движение курсора и команды ОС.",
      "en": "Camera-tracked hand gestures become cursor movement and operating-system actions.",
      "uz": "Kamera orqali kuzatilgan qo‘l ishoralari kursor harakati va tizim amallariga aylanadi."
    },
    "role": {
      "ru": "CV-пайплайн и системная интеграция",
      "en": "Computer-vision pipeline and system integration",
      "uz": "Kompyuter ko‘rishi zanjiri va tizim integratsiyasi"
    },
    "challenge": {
      "ru": "Превратить шумные координаты руки в управляемое realtime-взаимодействие.",
      "en": "Turn noisy hand coordinates into controlled realtime interaction.",
      "uz": "Shovqinli qo‘l koordinatalarini boshqariladigan real vaqt muloqotiga aylantirish."
    },
    "solution": [
      {
        "ru": "Захват кадра, landmarks, распознавание жеста и действие ОС разделены.",
        "en": "Frame capture, landmarks, gesture interpretation and OS actions are separated.",
        "uz": "Kadr olish, tayanch nuqtalar, ishora talqini va tizim amallari ajratilgan."
      },
      {
        "ru": "Сглаживание и калибровка отделены от адаптера PyAutoGUI.",
        "en": "Smoothing and calibration are separated from the PyAutoGUI adapter.",
        "uz": "Silliqlash va kalibrlash PyAutoGUI adapteridan ajratilgan."
      }
    ],
    "note": {
      "ru": "Исследовательский прототип; готовое accessibility-приложение не заявлено.",
      "en": "A research prototype; it is not presented as a finished accessibility application.",
      "uz": "Tadqiqot prototipi; tayyor qulaylik ilovasi sifatida taqdim etilmaydi."
    },
    "evidence": [
      {
        "title": {
          "ru": "Разбор проекта",
          "en": "Project case study",
          "uz": "Loyiha tahlili"
        },
        "text": {
          "ru": "Задача, архитектура и границы реализации описаны в открытой карточке.",
          "en": "The public case documents the problem, architecture and implementation boundaries.",
          "uz": "Ochiq tahlilda vazifa, arxitektura va amalga oshirish chegaralari tavsiflangan."
        },
        "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/lazy-coding.md"
      }
    ],
    "provenance": {
      "observedOn": "2026-10-30",
      "sourceType": "public_case",
      "sourceURL": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/lazy-coding.md"
    }
  }
]);

export const portfolioBackground = {
  "intro": {
    "ru": "Я Самандар Мансурходжаев, Software / Product Engineer из Ташкента. Развиваю собственные продукты и работаю над проектами для команд. Моя работа охватывает интерфейс, серверную логику, AI-интеграции и проверку качества.",
    "en": "I’m Samandar Mansurkhodjaev, a Software / Product Engineer based in Tashkent. I develop my own products and work on projects for teams. My work spans interfaces, backend logic, AI integrations and quality engineering.",
    "uz": "Men Samandar Mansurxo‘jayevman, Toshkentdagi Software / Product Engineer. Shaxsiy mahsulotlarimni rivojlantiraman va jamoalar uchun loyihalar yarataman. Ishim interfeys, server mantig‘i, AI integratsiyalari va sifatni tekshirishni qamrab oladi."
  },
  "paragraphs": [
    {
      "ru": "В выразительных сайтах работаю с типографикой, композицией и сценарием движения. BUTTON, Stones и Helion показывают этот подход. В продуктовых задачах внимание смещается к данным, правам доступа и поведению системы при сбоях: в TTYL это роли и взаимодействие модулей, а в Klawis поиск по правовым источникам и проверка ссылок в AI-ответе.",
      "en": "For expressive websites, I work with typography, composition and motion sequences. BUTTON, Stones and Helion show that approach. Product work brings data, permissions and failure behavior into focus: roles and connected modules in TTYL, and retrieving legal sources and checking citations in Klawis.",
      "uz": "Ta’sirli saytlarda tipografika, kompozitsiya va harakat ssenariylari bilan ishlayman. BUTTON, Stones va Helion shu yondashuvni ko‘rsatadi. Mahsulotlarda ma’lumotlar, ruxsatlar va nosozlikdagi xatti-harakatga e’tibor beraman: TTYL’da rollar va modullar aloqasi, Klawis’da huquqiy manbalarni qidirish va AI javobidagi havolalarni tekshirish."
    },
    {
      "ru": "В собственном продукте Softly отвечаю за продуктовые сценарии, UX и реализацию. Автоматизации проектирую вокруг конкретного процесса: встреч, задач, CRM или документов. Учитываю повторную доставку, подтверждение значимых действий, журнал событий и восстановление после ошибки.",
      "en": "In my own product, Softly, I own product flows, UX and implementation. I design automation around a specific workflow: meetings, tasks, CRM or documents. I account for delivery retries, approval of consequential actions, event records and recovery after errors.",
      "uz": "Shaxsiy Softly mahsulotimda ssenariylar, UX va amalga oshirish uchun javobgarman. Avtomatlashtirishni aniq jarayon atrofida quraman: uchrashuvlar, vazifalar, CRM yoki hujjatlar. Qayta yetkazish, muhim amallarni tasdiqlash, hodisalar jurnali va xatodan keyin tiklashni hisobga olaman."
    },
    {
      "ru": "В команде беру требования, декомпозицию, приоритеты и критерии приёмки. Проверки выбираю по риску: доменная логика, API, данные, интерфейс и критичные пользовательские маршруты. Открыт и к отдельному проекту с определённым результатом, и к работе в продуктовой команде.",
      "en": "In a team, I take on requirements, decomposition, priorities and acceptance criteria. I choose checks around risk: domain logic, APIs, data, interfaces and critical user journeys. I’m open both to a project with a defined outcome and to joining a product team.",
      "uz": "Jamoada talablar, vazifalarni qismlarga ajratish, ustuvorliklar va qabul mezonlari bilan ishlayman. Tekshiruvlarni xavfga qarab tanlayman: domen mantig‘i, API, ma’lumotlar, interfeys va muhim foydalanuvchi yo‘llari. Aniq natijali alohida loyiha hamda mahsulot jamoasidagi ishga ochiqman."
    }
  ],
  "facts": [
    {
      "label": {
        "ru": "Базирование",
        "en": "Based in",
        "uz": "Manzil"
      },
      "value": {
        "ru": "Ташкент, Узбекистан",
        "en": "Tashkent, Uzbekistan",
        "uz": "Toshkent, O‘zbekiston"
      }
    },
    {
      "label": {
        "ru": "Образование",
        "en": "Education",
        "uz": "Ta’lim"
      },
      "value": {
        "ru": "Software Engineering · IT Park University",
        "en": "Software Engineering · IT Park University",
        "uz": "Software Engineering · IT Park University"
      }
    },
    {
      "label": {
        "ru": "Среди собственных продуктов",
        "en": "Own products include",
        "uz": "Shaxsiy mahsulotlarimdan"
      },
      "value": {
        "ru": "Softly / CoupleOS",
        "en": "Softly / CoupleOS",
        "uz": "Softly / CoupleOS"
      }
    },
    {
      "label": {
        "ru": "Сотрудничество",
        "en": "Work together",
        "uz": "Hamkorlik"
      },
      "value": {
        "ru": "Проект / продуктовая команда",
        "en": "Project / product team",
        "uz": "Loyiha / mahsulot jamoasi"
      }
    }
  ],
  "proof": [
    {
      "label": {
        "ru": "AI с источниками",
        "en": "AI with sources",
        "uz": "Manbalarga tayangan AI"
      },
      "text": {
        "ru": "Поиск по законам и фильтрация ссылок в Klawis.",
        "en": "Legal-source retrieval and citation filtering in Klawis.",
        "uz": "Klawis’da huquqiy manbalarni qidirish va havolalarni filtrlash."
      },
      "projectSlug": "klawis",
      "url": "https://github.com/SamandarMansurkhodjaev2713/Klawis-PAA/tree/main/apps/api/app/domain"
    },
    {
      "label": {
        "ru": "Работа без сети",
        "en": "Offline behavior",
        "uz": "Oflayn ishlash"
      },
      "text": {
        "ru": "Постоянная очередь сообщений и восстановление доставки в ChAT.",
        "en": "A persistent message outbox and delivery recovery in ChAT.",
        "uz": "ChAT’da doimiy xabar navbati va yetkazishni tiklash."
      },
      "projectSlug": "chat",
      "url": "https://github.com/SamandarMansurkhodjaev2713/ChAT-app/tree/main/src/services/outbox"
    },
    {
      "label": {
        "ru": "Собственный продукт",
        "en": "Product ownership",
        "uz": "Shaxsiy mahsulot"
      },
      "text": {
        "ru": "Сценарии для пары, UX и реализация Softly.",
        "en": "Couple-focused flows, UX and implementation in Softly.",
        "uz": "Softly’da juftlik ssenariylari, UX va amalga oshirish."
      },
      "projectSlug": "softly",
      "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/coupleos.md"
    },
    {
      "label": {
        "ru": "Продуктовая архитектура",
        "en": "Product architecture",
        "uz": "Mahsulot arxitekturasi"
      },
      "text": {
        "ru": "Обучение через миссии, проверки и портфолио в Forge.",
        "en": "Learning through missions, gates and portfolio work in Forge.",
        "uz": "Forge’da missiyalar, tekshiruvlar va portfolio orqali o‘rganish."
      },
      "projectSlug": "forge",
      "url": "https://github.com/SamandarMansurkhodjaev2713/private-projects-showcase/blob/main/cards/forge-learning-os.md"
    },
    {
      "label": {
        "ru": "Quality engineering",
        "en": "Quality engineering",
        "uz": "Sifat muhandisligi"
      },
      "text": {
        "ru": "Проверки конкурентной отправки, повторных попыток и восстановления соединения в ChAT.",
        "en": "Checks for concurrent sending, retries and reconnects in ChAT.",
        "uz": "ChAT’da parallel yuborish, qayta urinishlar va aloqani tiklash tekshiruvlari."
      },
      "projectSlug": "chat",
      "url": "https://github.com/SamandarMansurkhodjaev2713/ChAT-app"
    }
  ]
};

export const capabilityEvidence = [
  {
    "title": {
      "ru": "Интерфейсы и движение",
      "en": "Interfaces and motion",
      "uz": "Interfeyslar va harakat"
    },
    "skills": [
      "React",
      "Next.js",
      "Astro",
      "TypeScript",
      "Three.js",
      "Motion"
    ],
    "specifics": {
      "ru": "Композиция, локализация, мобильные состояния, scroll-сцены и доступность.",
      "en": "Composition, localisation, mobile states, scroll scenes and accessibility.",
      "uz": "Kompozitsiya, mahalliylashtirish, mobil holatlar, aylantirish sahnalari va qulaylik."
    },
    "proofSlugs": [
      "button",
      "stones",
      "echelon",
      "helion"
    ]
  },
  {
    "title": {
      "ru": "Продуктовая инженерия",
      "en": "Product engineering",
      "uz": "Mahsulot muhandisligi"
    },
    "skills": [
      "FastAPI",
      "NestJS",
      "PostgreSQL",
      "Rust",
      "WebSocket"
    ],
    "specifics": {
      "ru": "Данные, роли, транзакции, очереди, offline-состояния и восстановление.",
      "en": "Data, roles, transactions, queues, offline states and recovery.",
      "uz": "Ma’lumotlar, rollar, tranzaksiyalar, navbatlar, oflayn holatlar va tiklash."
    },
    "proofSlugs": [
      "chat",
      "ttyl",
      "task-manager"
    ]
  },
  {
    "title": {
      "ru": "AI и автоматизация",
      "en": "AI and automation",
      "uz": "AI va avtomatlashtirish"
    },
    "skills": [
      "RAG",
      "Python",
      "Google Apps Script",
      "Telegram",
      "Cloudflare Workers"
    ],
    "specifics": {
      "ru": "Источники, валидация вывода, подтверждение действий, retry и диагностика.",
      "en": "Sources, output validation, action approval, retries and diagnostics.",
      "uz": "Manbalar, chiqishni tekshirish, amallarni tasdiqlash, qayta urinish va diagnostika."
    },
    "proofSlugs": [
      "klawis",
      "meetingflow",
      "telegram-sheets",
      "marketbot"
    ]
  },
  {
    "title": {
      "ru": "QA и выпуск",
      "en": "Quality and release",
      "uz": "Sifat va reliz"
    },
    "skills": [
      "Playwright",
      "pytest",
      "Vitest / Jest",
      "SQL",
      "GitHub Actions"
    ],
    "specifics": {
      "ru": "Риски, тест-дизайн, API, проверка прав и данных, UI/E2E и критерии приёмки.",
      "en": "Risks, test design, APIs, permissions and data checks, UI/E2E and acceptance criteria.",
      "uz": "Xavflar, test dizayni, API, ruxsat va ma’lumot tekshiruvlari, UI/E2E va qabul mezonlari."
    },
    "proofSlugs": [
      "chat",
      "cardioguard",
      "echelon"
    ]
  },
  {
    "title": {
      "ru": "Product / Project delivery",
      "en": "Product / Project delivery",
      "uz": "Mahsulot va loyiha yetkazish"
    },
    "skills": [
      "Scope",
      "User flows",
      "Prioritisation",
      "Acceptance",
      "Release planning"
    ],
    "specifics": {
      "ru": "Уточнение задачи, декомпозиция, зависимости, решения, демо и передача результата.",
      "en": "Problem definition, decomposition, dependencies, decisions, demos and handover.",
      "uz": "Vazifani aniqlash, qismlarga ajratish, bog‘liqliklar, qarorlar, demolar va natijani topshirish."
    },
    "proofSlugs": [
      "ttyl",
      "softly",
      "forge",
      "wedding-invitations"
    ]
  }
];

// Source-only means a case/repository is available, with no confirmed public demo.
// A public case is not the private implementation source code.
for (const project of projects) {
  project.sourceType ||= project.sourceURL ? (project.sourceURL.includes('/private-projects-showcase/') ? 'public_case' : 'public_source') : 'published_site';
  project.sourceOnly = !project.liveURL && Boolean(project.sourceURL);
  project.sourceLabel = !project.sourceURL ? null : project.sourceType === 'public_case' ? L('Разбор на GitHub', 'Case study on GitHub', 'GitHub’dagi tahlil') : project.sourceType === 'public_catalog' ? L('Каталог на GitHub', 'Catalogue on GitHub', 'GitHub’dagi katalog') : L('Код на GitHub', 'Source on GitHub', 'GitHub’dagi kod');
}
profile.extended = portfolioBackground;
