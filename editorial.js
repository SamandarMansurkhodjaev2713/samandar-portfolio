// Narrative copy: verified responsibilities and the scope of collaboration.
// Forge is not presented as an owner product following the owner's correction.
// Written plainly: concrete facts, no slogans, no em-dash pairs, no rhythmic triads.
export const editorial = {
  ru: {
    aboutKicker: 'Обо мне',
    aboutTitle: 'Самандар,\nинженер из Ташкента.',
    aboutLead: 'Я Software / Product Engineer. Делаю сайты и full-stack продукты, а ещё автоматизирую рутинную работу с помощью AI.',
    aboutParagraphs: [
      'Мне одинаково важно, как экран выглядит и что происходит после нажатия кнопки. Поэтому дизайн, код и план релиза я держу в голове одновременно. Могу собрать проект в одиночку или прийти в команду и забрать на себя часть продукта до самого релиза.',
      'В TTYL я отвечаю за full-stack разработку, интеграции и тестирование командной платформы. В Klawis работаю над поиском источников и проверкой ссылок в ответах AI. Softly, мой собственный продукт, веду от первого сценария до финальной проверки.'
    ],
    aboutFacts: [
      { label: 'Город', value: 'Ташкент, Узбекистан' },
      { label: 'Учёба', value: 'Software Engineering, IT Park University' },
      { label: 'Языки', value: 'Русский, узбекский, английский (B1)' },
      { label: 'Формат', value: 'Проект или роль в команде' }
    ],
    approachKicker: 'Как я работаю',
    approachTitle: 'Что происходит\nпосле клика?',
    approachLead: 'Красивый первый экран сделать несложно. Я начинаю с другого вопроса: что человек увидит через минуту и что останется в системе, если в этот момент пропадёт связь.',
    approachSteps: [
      { title: 'Путь человека', question: 'Ясно ли, куда нажать дальше?', answer: 'Каждый экран собираю вокруг одной задачи. Отклик на действие и анимация подсказывают следующий шаг, так что до результата человек доходит без инструкции.', text: 'Каждый экран собираю вокруг одной задачи. Отклик на действие и анимация подсказывают следующий шаг, так что до результата человек доходит без инструкции.', check: 'Проверяю на телефоне и на компьютере.' },
      { title: 'Поведение системы', question: 'Что будет, если действие сорвётся?', answer: 'Заранее решаю, как выглядит загрузка, у кого какие права, где хранятся данные и можно ли повторить запрос. Если что-то пошло не так, сделанная работа не пропадает.', text: 'Заранее решаю, как выглядит загрузка, у кого какие права, где хранятся данные и можно ли повторить запрос. Если что-то пошло не так, сделанная работа не пропадает.', check: 'Специально проверяю сбои и восстановление.' },
      { title: 'Решение о выпуске', question: 'Когда версия считается готовой?', answer: 'Границы версии и критерии готовности мы записываем до начала работы. Перед запуском я показываю, что уже работает, и прямо говорю об ограничениях.', text: 'Границы версии и критерии готовности мы записываем до начала работы. Перед запуском я показываю, что уже работает, и прямо говорю об ограничениях.', check: 'Вы получаете сборку, исходники и список приоритетов.' }
    ],
    experienceKicker: 'Опыт',
    experienceTitle: 'Компании\nи свои продукты.',
    experienceLead: 'Командный опыт у меня в TTYL и BOMOND. Softly и Therio я делаю сам.',
    experienceContexts: ['Командная разработка', 'AI для бизнеса', 'Свои продукты'],
    experienceKinds: ['Компания', 'Компания', 'Свои продукты'],
    experienceAction: 'Мои задачи',
    experienceLinks: ['Работа над платформой', 'AI и интеграции', 'Кейс Softly'],
    experienceItems: [
      { company: 'TTYL', role: 'Product / Project · Full-stack · QA', description: 'Платформа для команд, где в одном месте собраны проекты, задачи, чаты, файлы и права доступа.', points: ['Требования, приоритеты, релизы', 'Модули и интеграции', 'Права доступа и критичные сценарии'], linkSlug: 'ttyl' },
      { company: 'BOMOND', role: 'AI Automation Specialist', description: 'Нахожу задачи, которые сотрудники делают руками, и превращаю их в автоматизации на AI и интеграциях. Каждую из них можно проверить.', points: ['Поиск ручной работы', 'AI-инструменты и интеграции', 'Проверка автоматизаций'] },
      { company: 'Softly · Therio', role: 'Свои продукты · Product / Full-stack', description: 'Softly сделан для пар. Внутри вопросы друг другу, общие привычки и воспоминания, которые видят только двое.', points: ['Сценарии и UX', 'Архитектура и разработка', 'Приватность и QA'], linkSlug: 'softly' }
    ],
    deliveryKicker: 'Совместная работа',
    deliveryTitle: 'Что остаётся\nу вас.',
    deliveryLead: 'После каждого этапа у вас на руках есть результат, который можно открыть и проверить самому.',
    deliverySteps: [
      { title: 'До разработки', text: 'Договариваемся, какие сценарии войдут в первую версию, а какие подождут. Ключевые экраны обсуждаем до того, как я начну писать основной код.', outputs: ['Карта сценариев', 'Прототип ключевых экранов', 'Объём и критерии приёмки'] },
      { title: 'Рабочая версия', text: 'Интерфейс подключается к настоящим данным и интеграциям. На демо мы нажимаем реальные кнопки и правим детали, пока это стоит недорого.', outputs: ['Рабочий интерфейс', 'Сервер, данные, интеграции', 'Демо и результаты проверок'] },
      { title: 'Запуск и передача', text: 'Готовлю релиз и оставляю проект в таком виде, чтобы следующий разработчик сразу видел, что сделано, что проверено и откуда продолжать.', outputs: ['Код и инструкции запуска', 'Документация и ограничения', 'Приоритеты следующей версии'] }
    ],
    hiringKicker: 'Формат',
    hiringTitle: 'Можно на проект,\nможно в команду.',
    hiringLead: 'Начать можно с одной конкретной задачи, а можно сразу обсудить постоянную роль. В обоих случаях сначала договоримся, каким должен быть результат.',
    hiringModes: [
      { title: 'Есть задача', text: 'Подключусь к существующему продукту или соберу первую версию с нуля.', points: ['Сайт с выразительным интерфейсом и анимацией', 'Full-stack продукт с данными и интеграциями', 'AI-автоматизация рабочего процесса'] },
      { title: 'Есть команда', text: 'Возьму на себя часть продукта и встроюсь в ваши процессы.', points: ['Software / Product Engineering', 'QA и подготовка релизов', 'Product / Project Management'] }
    ],
    resumeLabel: 'Скачать резюме',
    resumeHint: 'PDF с опытом, навыками и избранными проектами',
    resumeURL: '/samandar-portfolio/resume/samandar-ru.pdf'
  },
  en: {
    aboutKicker: 'About me',
    aboutTitle: 'Samandar,\nan engineer from Tashkent.',
    aboutLead: 'I’m a Software / Product Engineer. I build websites and full-stack products, and I use AI to automate the routine parts of people’s work.',
    aboutParagraphs: [
      'I care as much about how a screen looks as about what happens after someone presses the button. So I keep the design, the code and the release plan in my head at the same time. I can build a project on my own, or join a team and take a part of the product all the way to release.',
      'At TTYL I’m responsible for full-stack development, integrations and testing on a team platform. At Klawis I work on source retrieval and on checking the citations in AI answers. Softly is my own product, and I run it from the first user flow to the final check.'
    ],
    aboutFacts: [
      { label: 'City', value: 'Tashkent, Uzbekistan' },
      { label: 'Education', value: 'Software Engineering, IT Park University' },
      { label: 'Languages', value: 'Russian, Uzbek, English (B1)' },
      { label: 'Format', value: 'A project or a team role' }
    ],
    approachKicker: 'How I work',
    approachTitle: 'What happens\nafter the click?',
    approachLead: 'A good-looking first screen is the easy part. I start with a different question: what will this person see a minute from now, and what stays in the system if the connection drops right then?',
    approachSteps: [
      { title: 'The person’s path', question: 'Is it obvious where to tap next?', answer: 'I build every screen around one task. Feedback and motion point to the next step, so people reach the result without instructions.', text: 'I build every screen around one task. Feedback and motion point to the next step, so people reach the result without instructions.', check: 'Checked on phones and on computers.' },
      { title: 'How the system behaves', question: 'What if the action fails?', answer: 'I decide early how loading looks, who can do what, where data is stored and whether a request can be retried. If something goes wrong, the work already done is not lost.', text: 'I decide early how loading looks, who can do what, where data is stored and whether a request can be retried. If something goes wrong, the work already done is not lost.', check: 'I break things on purpose and test recovery.' },
      { title: 'Deciding to ship', question: 'When is a version done?', answer: 'We write down the scope and the acceptance criteria before work starts. Before launch I show what already works and say plainly what the limits are.', text: 'We write down the scope and the acceptance criteria before work starts. Before launch I show what already works and say plainly what the limits are.', check: 'You get the build, the source and a priority list.' }
    ],
    experienceKicker: 'Experience',
    experienceTitle: 'Companies\nand my own products.',
    experienceLead: 'My team experience comes from TTYL and BOMOND. Softly and Therio I build myself.',
    experienceContexts: ['Team development', 'AI for business', 'My own products'],
    experienceKinds: ['Company', 'Company', 'My own products'],
    experienceAction: 'What I do there',
    experienceLinks: ['Work on the platform', 'AI and integrations', 'The Softly case'],
    experienceItems: [
      { company: 'TTYL', role: 'Product / Project · Full-stack · QA', description: 'A platform for teams that keeps projects, tasks, chat, files and permissions in one place.', points: ['Requirements, priorities, releases', 'Modules and integrations', 'Permissions and critical journeys'], linkSlug: 'ttyl' },
      { company: 'BOMOND', role: 'AI Automation Specialist', description: 'I find tasks people still do by hand and turn them into automations built on AI and integrations. Every one of them can be tested.', points: ['Finding manual work', 'AI tools and integrations', 'Testing automations'] },
      { company: 'Softly · Therio', role: 'My own products · Product / Full-stack', description: 'Softly is made for couples. Inside are questions for each other, shared habits and memories that only the two of them can see.', points: ['Flows and UX', 'Architecture and build', 'Privacy and QA'], linkSlug: 'softly' }
    ],
    deliveryKicker: 'Working together',
    deliveryTitle: 'What you\nkeep.',
    deliveryLead: 'At the end of every stage you have something you can open and check for yourself.',
    deliverySteps: [
      { title: 'Before the build', text: 'We agree which user flows go into the first version and which can wait. Key screens are discussed before I write the main code.', outputs: ['User-journey map', 'Key-screen prototype', 'Scope and acceptance criteria'] },
      { title: 'A working version', text: 'The interface is wired to real data and integrations. In demos we press the real buttons and fix details while that is still cheap.', outputs: ['Working interface', 'Backend, data, integrations', 'Demos and check results'] },
      { title: 'Launch and handover', text: 'I prepare the release and leave the project so the next developer can see straight away what is built, what is checked and where to pick up.', outputs: ['Code and setup instructions', 'Docs and known limitations', 'Next-release priorities'] }
    ],
    hiringKicker: 'Format',
    hiringTitle: 'For a project,\nor for your team.',
    hiringLead: 'We can start with one specific task, or talk about a permanent role straight away. Either way, we agree on the result first.',
    hiringModes: [
      { title: 'You have a project', text: 'I can join an existing product or build the first version from scratch.', points: ['A website with an expressive interface and motion', 'A full-stack product with data and integrations', 'AI automation for a work process'] },
      { title: 'You have a team', text: 'I can take on part of the product and fit into the way you already work.', points: ['Software / Product Engineering', 'QA and release preparation', 'Product / Project Management'] }
    ],
    resumeLabel: 'Download résumé',
    resumeHint: 'PDF with experience, skills and selected projects',
    resumeURL: '/samandar-portfolio/resume/samandar-en.pdf'
  },
  uz: {
    aboutKicker: 'Men haqimda',
    aboutTitle: 'Samandar,\ntoshkentlik muhandis.',
    aboutLead: 'Men Software / Product Engineerman. Saytlar va full-stack mahsulotlar yarataman, odamlarning kundalik qo‘l mehnatini esa AI yordamida avtomatlashtiraman.',
    aboutParagraphs: [
      'Men uchun ekranning ko‘rinishi ham, tugma bosilgandan keyin nima bo‘lishi ham birdek muhim. Shuning uchun dizayn, kod va reliz rejasini bir vaqtda o‘ylayman. Loyihani yakka o‘zim qura olaman yoki jamoaga qo‘shilib, mahsulotning bir qismini relizgacha olib boraman.',
      'TTYL’da jamoaviy platformaning full-stack dasturlashi, integratsiyalari va testlanishi uchun javob beraman. Klawis’da manbalarni qidirish va AI javoblaridagi havolalarni tekshirish ustida ishlayman. O‘zimning Softly mahsulotimni birinchi ssenariydan oxirgi tekshiruvgacha o‘zim olib boraman.'
    ],
    aboutFacts: [
      { label: 'Shahar', value: 'Toshkent, O‘zbekiston' },
      { label: 'Ta’lim', value: 'Software Engineering, IT Park University' },
      { label: 'Tillar', value: 'Rus, o‘zbek, ingliz (B1)' },
      { label: 'Format', value: 'Loyiha yoki jamoadagi rol' }
    ],
    approachKicker: 'Qanday ishlayman',
    approachTitle: 'Bosilgandan keyin\nnima bo‘ladi?',
    approachLead: 'Chiroyli birinchi ekranni qilish qiyin emas. Men boshqa savoldan boshlayman: bir daqiqadan keyin foydalanuvchi nimani ko‘radi va aynan shu payt aloqa uzilsa, tizimda nima qoladi?',
    approachSteps: [
      { title: 'Foydalanuvchi yo‘li', question: 'Keyin qayerni bosish kerakligi ko‘rinib turibdimi?', answer: 'Har bir ekranni bitta vazifa atrofida quraman. Amalga javob va animatsiya keyingi qadamni ko‘rsatadi, shuning uchun foydalanuvchi natijaga yo‘riqnomasiz yetib boradi.', text: 'Har bir ekranni bitta vazifa atrofida quraman. Amalga javob va animatsiya keyingi qadamni ko‘rsatadi, shuning uchun foydalanuvchi natijaga yo‘riqnomasiz yetib boradi.', check: 'Telefonda ham, kompyuterda ham tekshiraman.' },
      { title: 'Tizimning ishlashi', question: 'Amal bajarilmasa nima bo‘ladi?', answer: 'Yuklanish qanday ko‘rinishi, kimda qanday ruxsat borligi, ma’lumot qayerda saqlanishi va so‘rovni qaytarish mumkinligini oldindan hal qilaman. Biror narsa buzilsa, qilingan ish yo‘qolmaydi.', text: 'Yuklanish qanday ko‘rinishi, kimda qanday ruxsat borligi, ma’lumot qayerda saqlanishi va so‘rovni qaytarish mumkinligini oldindan hal qilaman. Biror narsa buzilsa, qilingan ish yo‘qolmaydi.', check: 'Xatolar va tiklanishni ataylab tekshiraman.' },
      { title: 'Reliz qarori', question: 'Versiya qachon tayyor hisoblanadi?', answer: 'Versiya chegaralari va qabul mezonlarini ish boshlanishidan oldin yozib qo‘yamiz. Ishga tushirishdan oldin nima ishlayotganini ko‘rsataman va cheklovlarni ochiq aytaman.', text: 'Versiya chegaralari va qabul mezonlarini ish boshlanishidan oldin yozib qo‘yamiz. Ishga tushirishdan oldin nima ishlayotganini ko‘rsataman va cheklovlarni ochiq aytaman.', check: 'Siz yig‘ilgan versiya, manba kodi va ustuvorliklar ro‘yxatini olasiz.' }
    ],
    experienceKicker: 'Tajriba',
    experienceTitle: 'Kompaniyalar\nva o‘z mahsulotlarim.',
    experienceLead: 'Jamoadagi tajribam TTYL va BOMOND’da. Softly va Therio’ni o‘zim yarataman.',
    experienceContexts: ['Jamoaviy dasturlash', 'Biznes uchun AI', 'O‘z mahsulotlarim'],
    experienceKinds: ['Kompaniya', 'Kompaniya', 'O‘z mahsulotlarim'],
    experienceAction: 'Vazifalarim',
    experienceLinks: ['Platformadagi ishim', 'AI va integratsiyalar', 'Softly loyihasi'],
    experienceItems: [
      { company: 'TTYL', role: 'Product / Project · Full-stack · QA', description: 'Jamoalar uchun platforma. Loyihalar, vazifalar, chatlar, fayllar va ruxsatlar bir joyda jamlangan.', points: ['Talablar, ustuvorliklar, relizlar', 'Modullar va integratsiyalar', 'Ruxsatlar va muhim ssenariylar'], linkSlug: 'ttyl' },
      { company: 'BOMOND', role: 'AI Automation Specialist', description: 'Xodimlar hali qo‘lda bajarayotgan vazifalarni topaman va ularni AI hamda integratsiyalar asosidagi avtomatlashtirishga aylantiraman. Har birini tekshirish mumkin.', points: ['Qo‘l mehnatini aniqlash', 'AI vositalari va integratsiyalar', 'Avtomatlashtirishni tekshirish'] },
      { company: 'Softly · Therio', role: 'O‘z mahsulotlarim · Product / Full-stack', description: 'Softly juftliklar uchun yaratilgan. Ichida bir-biringizga savollar, umumiy odatlar va faqat ikkingiz ko‘radigan xotiralar bor.', points: ['Ssenariylar va UX', 'Arxitektura va dasturlash', 'Maxfiylik va QA'], linkSlug: 'softly' }
    ],
    deliveryKicker: 'Birgalikdagi ish',
    deliveryTitle: 'Sizda nima\nqoladi.',
    deliveryLead: 'Har bir bosqich oxirida qo‘lingizda o‘zingiz ochib tekshira oladigan natija bo‘ladi.',
    deliverySteps: [
      { title: 'Ishdan oldin', text: 'Birinchi versiyaga qaysi ssenariylar kirishi va qaysilari kutib turishini kelishib olamiz. Asosiy ekranlarni men asosiy kodni yozishdan oldin muhokama qilamiz.', outputs: ['Foydalanuvchi yo‘llari xaritasi', 'Asosiy ekranlar prototipi', 'Hajm va qabul mezonlari'] },
      { title: 'Ishlaydigan versiya', text: 'Interfeys haqiqiy ma’lumotlar va integratsiyalarga ulanadi. Namoyishlarda haqiqiy tugmalarni bosamiz va tafsilotlarni hali arzon paytda tuzatamiz.', outputs: ['Ishlaydigan interfeys', 'Server, ma’lumotlar, integratsiyalar', 'Namoyish va tekshiruv natijalari'] },
      { title: 'Ishga tushirish va topshirish', text: 'Relizni tayyorlayman va loyihani shunday qoldiraman: keyingi dasturchi nima qilingani, nima tekshirilgani va qayerdan davom etishni darhol ko‘radi.', outputs: ['Kod va ishga tushirish yo‘riqnomasi', 'Hujjatlar va cheklovlar', 'Keyingi versiya ustuvorliklari'] }
    ],
    hiringKicker: 'Format',
    hiringTitle: 'Loyihaga ham,\njamoangizga ham.',
    hiringLead: 'Bitta aniq vazifadan boshlash yoki darhol doimiy rolni muhokama qilish mumkin. Ikkala holatda ham avval natija qanday bo‘lishini kelishamiz.',
    hiringModes: [
      { title: 'Loyihangiz bor', text: 'Mavjud mahsulotingizga qo‘shilaman yoki birinchi versiyani noldan yarataman.', points: ['Ta’sirli interfeys va animatsiyali sayt', 'Ma’lumotlar va integratsiyalarga ega full-stack mahsulot', 'Ish jarayonini AI bilan avtomatlashtirish'] },
      { title: 'Jamoangiz bor', text: 'Mahsulotning bir qismini o‘z zimmamga olaman va ish tartibingizga moslashaman.', points: ['Software / Product Engineering', 'QA va relizga tayyorgarlik', 'Product / Project Management'] }
    ],
    resumeLabel: 'Rezyumeni yuklab olish',
    resumeHint: 'Tajriba, ko‘nikmalar va tanlangan loyihalar jamlangan PDF',
    resumeURL: '/samandar-portfolio/resume/samandar-uz.pdf'
  }
};
