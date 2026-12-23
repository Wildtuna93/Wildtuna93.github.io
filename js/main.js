(function () {
  var STORAGE_KEY = "uk-portfolio-redesign-lang";

  var copy = {
    en: {
      metaTitle: "Uladzislau Krasko — Mobile games and apps",
      nameFirst: "Uladzislau",
      nameLast: "Krasko",
      nameFull: "Uladzislau Krasko",
      metaDesc: "Game producer and game designer. Mobile games and apps since 2019. 200+ projects with developers and 100+ solo with AI.",
      skip: "Skip to content",
      langGroup: "Language",
      spine: "Portfolio · 2026",
      navAbout: "About",
      navWork: "Experience",
      navProjects: "Projects",
      navSkills: "Skills",
      navContact: "Contact",
      heroKicker: "Who I am",
      place: "I live in Warsaw and work remotely",
      role1: "Game producer",
      role2: "Game designer",
      role3: "Creator",
      statTeam: "games and apps with a team of developers",
      statTeamWhen: "2019–2025",
      statSolo: "games and apps, just me and AI",
      statSoloWhen: "since 2025",
      cta: "Write to me",
      genresLabel: "Game genres",
      marquee: "Puzzles  ·  Card games  ·  Word games  ·  Sports games  ·  Casual games  ·  Brain teasers  ·  Arcade  ·  Action  ·  Runners  ·  Match-3  ·  Quizzes  ·  Simulators  ·  Idle games  ·  Utilities  ·  Trackers  ·  Board games  ·  Educational games  ·  Hyper-casual  ·",
      aboutLabel: "About me",
      aboutHello: "Hello",
      aboutP1: "I make mobile games and apps. Since 2019 I take a product from the idea through to release: concept, mechanics, specification, schedule and quality.",
      aboutP2: "For the last year I have worked solo, AI-first. Cursor and Claude Code cover development and design, so a game reaches release without a separate team.",
      workLabel: "Work experience",
      workTitle: "With a team and with AI",
      eraTeamWhen: "November 2019 — 2025 · MakeApp",
      eraTeamTitle: "With a team",
      eraTeamP: "I came up with concepts for small games and apps: puzzles, brain teasers, card and word games, sports, arcade, utilities, trackers and other genres. I wrote the specs, found contractors on Upwork, managed external and in-house developers, and kept schedule and quality. I communicated with contractors in English.",
      eraSoloWhen: "2025 — now · MakeApp",
      eraSoloTitle: "Me and AI",
      eraSoloP: "Now I walk the same path from idea to release on my own. AI writes the code and draws the graphics; I set the direction, write the specs and check every build. My tools are Cursor, Claude Code and ChatGPT.",
      skillsLabel: "What I can do",
      skill1t: "Game design",
      skill1p: "Core loop, mechanics, progression and levels. I can make games in almost any genre.",
      skill2t: "Producing",
      skill2p: "From concept to release. Schedule, quality, plans and reports at the level a team actually needs.",
      skill3t: "Solo building",
      skill3p: "Cursor, Claude Code and ChatGPT. A prototype quickly becomes a finished app — no hand-written code and no development team costs.",
      skill4t: "People",
      skill4p: "Finding and leading Upwork freelancers and in-house teams. Strong communicator: clear briefs, smooth negotiations, everyone kept in the loop. Languages: Russian, English, Polish.",
      skill5t: "Idea and prompt library",
      skill5p: "Over the years I took apart a great many mechanics of mobile games and apps — my own, colleagues’ and ones from the market. Out of that I keep a catalog of ideas, prompts, skills and building blocks for new games. With it, AI builds games faster and better, and spends far fewer tokens on the way.",
      toolsLabel: "I can work with these",
      tools: "Cursor  ·  Claude Code  ·  ChatGPT  ·  Jira  ·  Confluence  ·  Figma  ·  Illustrator  ·  Google Sheets  ·  Slack  ·  Trello  ·  Unity  ·",
      vvSound: "Trailer sound",
      vvApk: "Download APK",
      vvDevT: "Look around with the DEV button",
      vvDev: "It is on the left in the game. Open any of the 65 rooms, start with or without upgrades, add 5000 coins or 10 levels.",
      vvTime: "Made in 8–16 hours",
      vvSlogan: "Clean. Shoot. Survive.",
      vvN1: "rooms",
      vvN2: "enemies",
      vvN3: "upgrades",
      vvN4: "robot skins",
      vvPlay: "Play in browser (WebGL)",
      vvGenre: "3D action roguelike",
      llSlogan: "Pour. Serve. Enjoy.",
      llN1: "levels",
      llN2: "drinks",
      llN3: "guests",
      llN4: "guest items",
      llN5: "Endless mode",
      llN6: "2-minute shifts",
      llGenre: "Cozy pouring puzzle",
      moreTime: "Less than 8 hours",
      projectsLabel: "Work examples with AI",
      projectsLead: "Every game here is made from start to finish by me together with AI: idea, specs, code, graphics and store assets.",
      projectsTitle: "Games and apps",
      projectsNote: "Cook Crusade is the first. The other frames are waiting for the next games.",
      g1slogan: "Match ingredients, defeat chefs!",
      g1desc: "A match-3 roguelike set in a cooking show. A young cook challenges nine master chefs: climb each chef's pantry row by row, open covered dishes and grow stronger before the final duel.",
      g1f1: "9 chefs, each with a signature ability",
      g1f2: "Turn-based match-3 battles against AI",
      g1f3: "Roguelike map with rewards and traps",
      g1f4: "Master Mode: play with any chef's ability",
      factGenre: "Genre",
      factPlatform: "Platform",
      factMade: "Made",
      factRole: "My role",
      g1genre: "Match-3 roguelike",
      g2slogan: "Roll, dodge, score!",
      g2desc: "A 3D obstacle course in the spirit of American Ninja Warrior, starring a football. Roll the ball past windmills, sliding walls, pits, cannons and swinging hammers while a red laser wall chases you, then cross the finish line to score.",
      g2genre: "3D obstacle course",
      g3slogan: "Keep the ball. Beat the defense.",
      g3desc: "An endless pixel-art football runner focused on speed and skill. Jump over cones and obstacles, slide under them, fake out defenders, pick the perfect moment to attack and finish with a goal — then do it again, faster and with style.",
      g3genre: "Endless football runner",
      g4slogan: "Stop every wave!",
      g4desc: "A comedy tower defense on sports arenas. Grumpy beach balls, crazy ping-pong balls, disco balls and giant wrecking balls roll toward the goal, and you stop them with sports towers: football, tennis, basketball and many more. 50 levels, tower upgrades and a training center.",
      g4genre: "Sports tower defense",
      g5slogan: "Find any country on the map",
      g5desc: "A geography quiz with an interactive world map. The game gives you a country name or a flag, and your task is to find it on the map. Countries, flags and mixed quizzes, every region of the world, lives and time modes.",
      g5genre: "Geography quiz",
      g6slogan: "Who was alone with the Baron?",
      g6desc: "A cozy murder-mystery logic puzzle. Read the suspects' statements, place everyone in the house so each row and column holds exactly one person, and the culprit is the only suspect left in the room with the sleepy Baron. 50 cases, notes, hints and a comic reveal of every motive.",
      g6genre: "Murder-mystery logic puzzle",
      g7slogan: "Learn to type fast while you play",
      g7desc: "A game and a typing trainer in one: useful and fun. Several game modes, from falling words to races and laser battles, a daily challenge, five languages and juicy neon animations. Achievements, ranks and customization keep players coming back for one more round.",
      g7genre: "Typing arcade",
      g1made: "Solo with AI",
      g1role: "Idea, game design, spec, art direction, AI build",
      reelGamesLabel: "Games",
      reelScreenshotsLabel: "Screenshots",
      reelPrev: "Previous game",
      reelNext: "Next game",
      zoomHint: "Tap to enlarge",
      zoomOpen: "Enlarge",
      zoomClose: "Close",
      shotPrev: "Previous screenshot",
      shotNext: "Next screenshot",
      g1: "Puzzle",
      g2: "Word",
      g3: "Card",
      g4: "Sports",
      g5: "Casual",
      g6: "Tracker",
      soon: "Soon",
      shot: "Screenshot goes here",
      contactLabel: "Contact",
      contactTitle: "Get in touch",
      contactLead: "",
      footer: "Mobile games and apps · Warsaw"
    },
    ru: {
      metaTitle: "Владислав Красько — мобильные игры и приложения",
      nameFirst: "Владислав",
      nameLast: "Красько",
      nameFull: "Владислав Красько",
      metaDesc: "Гейм-продюсер и гейм-дизайнер. Мобильные игры и приложения с 2019 года. 200+ проектов с разработчиками и 100+ соло с AI.",
      skip: "К содержанию",
      langGroup: "Язык",
      spine: "Портфолио · 2026",
      navAbout: "Обо мне",
      navWork: "Опыт",
      navProjects: "Проекты",
      navSkills: "Что я умею",
      navContact: "Контакт",
      heroKicker: "Кто я",
      place: "Живу в Варшаве, работаю удалённо",
      role1: "Гейм-продюсер",
      role2: "Гейм-дизайнер",
      role3: "Креатор",
      statTeam: "игр и приложений с командой разработчиков",
      statTeamWhen: "2019–2025",
      statSolo: "игр и приложений, только я и AI",
      statSoloWhen: "с 2025",
      cta: "Написать",
      genresLabel: "Жанры игр",
      marquee: "Пазлы  ·  Карточные игры  ·  Словесные игры  ·  Спортивные игры  ·  Казуальные игры  ·  Головоломки  ·  Аркады  ·  Экшен  ·  Раннеры  ·  Матч-3  ·  Викторины  ·  Симуляторы  ·  Кликеры  ·  Утилиты  ·  Трекеры  ·  Настольные игры  ·  Обучающие игры  ·  Гиперказуал  ·",
      aboutLabel: "Обо мне",
      aboutHello: "Привет",
      aboutP1: "Я делаю мобильные игры и приложения с 2019 года. Веду продукт от идеи до релиза: концепт, механика, техническое задание, сроки и качество.",
      aboutP2: "Последний год работаю один, в модели AI-first. Cursor и Claude Code закрывают разработку и дизайн, поэтому игра доходит до релиза без отдельной команды.",
      workLabel: "Опыт работы",
      workTitle: "С командой и с AI",
      eraTeamWhen: "Ноябрь 2019 — 2025 · MakeApp",
      eraTeamTitle: "С командой",
      eraTeamP: "Придумывал концепты небольших игр и приложений: пазлы, головоломки, карточные и словесные игры, спорт, аркады, утилиты, трекеры и другие жанры. Писал ТЗ, находил исполнителей на Upwork, вёл внешних и внутренних разработчиков, держал сроки и качество. С подрядчиками коммуницировал на английском языке.",
      eraSoloWhen: "2025 — сейчас · MakeApp",
      eraSoloTitle: "Я и AI",
      eraSoloP: "Теперь тот же путь от идеи до релиза я прохожу сам. Код и графику делает AI, а я задаю направление, пишу ТЗ и проверяю каждую сборку. Мои инструменты — Cursor, Claude Code и ChatGPT.",
      skillsLabel: "Что я умею",
      skill1t: "Геймдизайн",
      skill1p: "Core loop, механики, прогрессия и уровни. Делаю игры практически любых жанров.",
      skill2t: "Продюсирование",
      skill2p: "От концепта до релиза. Сроки, качество, планы и отчётность в том объёме, который нужен команде.",
      skill3t: "Соло-сборка",
      skill3p: "Cursor, Claude Code и ChatGPT. Прототип быстро становится готовым приложением — без ручного кода и без затрат на команду разработки.",
      skill4t: "Люди",
      skill4p: "Поиск и ведение фрилансеров на Upwork и внутренних команд. Сильные навыки коммуникации: понятные задачи, лёгкие договорённости, все в курсе дела. Языки: русский, английский, польский.",
      skill5t: "Библиотека механик и промптов",
      skill5p: "За годы работы разобрал множество механик мобильных игр и приложений — своих, коллег и с рынка. Из этого собрался каталог идей, промптов, скиллов и заготовок, из которых собираются новые игры. С ним AI делает игры быстрее и качественнее и тратит заметно меньше токенов.",
      toolsLabel: "Умею работать с этим",
      tools: "Cursor  ·  Claude Code  ·  ChatGPT  ·  Jira  ·  Confluence  ·  Figma  ·  Illustrator  ·  Google Sheets  ·  Slack  ·  Trello  ·  Unity  ·",
      vvSound: "Звук трейлера",
      vvApk: "Скачать APK",
      vvDevT: "Осмотрись с кнопкой DEV",
      vvDev: "Она слева на экране игры. Открывай любую из 65 комнат, начинай с улучшениями или без, добавляй 5000 монет или 10 уровней.",
      vvTime: "Сделано за 8–16 часов",
      vvSlogan: "Убирай. Стреляй. Выживай.",
      vvN1: "комнат",
      vvN2: "врагов",
      vvN3: "улучшений",
      vvN4: "скинов робота",
      vvPlay: "Играть в браузере (WebGL)",
      vvGenre: "3D-экшен, roguelike",
      llSlogan: "Наливай. Подавай. Наслаждайся.",
      llN1: "уровней",
      llN2: "напитков",
      llN3: "гостей",
      llN4: "предметов гостей",
      llN5: "Бесконечный режим",
      llN6: "Смены по 2 минуты",
      llGenre: "Уютная головоломка",
      moreTime: "Меньше 8 часов",
      projectsLabel: "Примеры работ с AI",
      projectsLead: "Каждая игра здесь сделана от начала до конца мной вместе с AI: идея, ТЗ, код, графика и материалы для стора.",
      projectsTitle: "Игры и приложения",
      projectsNote: "Первая — Cook Crusade. Остальные рамки ждут следующие игры.",
      g1slogan: "Соединяй ингредиенты, побеждай шефов!",
      g1desc: "Match-3 roguelike в стиле кулинарного шоу. Молодой повар бросает вызов девяти великим шефам: поднимается по кладовой шефа ряд за рядом, открывает закрытые блюда и становится сильнее перед финальной дуэлью.",
      g1f1: "9 шефов, у каждого своя способность",
      g1f2: "Пошаговые бои Match-3 против ИИ",
      g1f3: "Карта-roguelike с наградами и ловушками",
      g1f4: "Master Mode: играй со способностью любого шефа",
      factGenre: "Жанр",
      factPlatform: "Платформа",
      factMade: "Сделано",
      factRole: "Моя роль",
      g1genre: "Match-3 roguelike",
      g2slogan: "Катись, уворачивайся, забивай!",
      g2desc: "3D-полоса препятствий в духе шоу «Американский ниндзя», только главный герой — футбольный мяч. Катишь мяч мимо мельниц, движущихся стен, ям, пушек и молотов, а сзади догоняет красная лазерная стена. Пересеки финиш — и забей гол.",
      g2genre: "3D-полоса препятствий",
      g3slogan: "Держи мяч. Обыгрывай защиту.",
      g3desc: "Бесконечный футбольный раннер в пиксель-арте с упором на скорость и технику. Перепрыгивай конусы и препятствия, скользи под ними, обманывай защитников, выбирай идеальный момент для атаки и забивай голы — и снова в путь, ещё быстрее и красивее.",
      g3genre: "Бесконечный футбольный раннер",
      g4slogan: "Останавливай волны безумных мячей!",
      g4desc: "Комедийный tower defense на спортивных аренах. К воротам катятся ворчливые пляжные мячи, безумные шарики для пинг-понга, диско-шары и гигантские ядра, а ты останавливаешь их спортивными башнями: футбольными, теннисными, баскетбольными и многими другими. 50 уровней, прокачка башен и тренировочный центр.",
      g4genre: "Спортивный tower defense",
      g5slogan: "Найди любую страну на карте",
      g5desc: "Географический квиз с интерактивной картой мира. Игра даёт задание — название страны или её флаг, а твоя задача — найти эту страну на карте. Квизы по странам, флагам и смешанные, все регионы мира, режимы на жизни и на время.",
      g5genre: "Географический квиз",
      g6slogan: "Кто остался наедине с бароном?",
      g6desc: "Уютная детективная головоломка. Читаешь показания подозреваемых и расставляешь всех по дому так, чтобы в каждой строке и столбце был ровно один человек. Убийца — единственный, кто оказался в одной комнате с сонным бароном. 50 дел, заметки, подсказки и смешное раскрытие мотива.",
      g6genre: "Детективная логическая головоломка",
      g7slogan: "Учись печатать быстро — играючи",
      g7desc: "Игра и тренажёр печати в одном: полезно и весело. Несколько игровых режимов — от падающих слов до гонок и лазерных сражений, ежедневный челлендж, пять языков и сочные неоновые анимации. Ачивки, ранги и кастомизация мотивируют сыграть ещё один раунд.",
      g7genre: "Аркада-тренажёр печати",
      g1made: "Соло с AI",
      g1role: "Идея, геймдизайн, ТЗ, арт-дирекшн, сборка с AI",
      reelGamesLabel: "Игры",
      reelScreenshotsLabel: "Скриншоты",
      reelPrev: "Предыдущая игра",
      reelNext: "Следующая игра",
      zoomHint: "Нажми, чтобы увеличить",
      zoomOpen: "Увеличить",
      zoomClose: "Закрыть",
      shotPrev: "Предыдущий скриншот",
      shotNext: "Следующий скриншот",
      g1: "Пазл",
      g2: "Слова",
      g3: "Карты",
      g4: "Спорт",
      g5: "Казуал",
      g6: "Трекер",
      soon: "Скоро",
      shot: "Здесь будет скрин",
      contactLabel: "Контакт",
      contactTitle: "Свяжитесь со мной",
      contactLead: "",
      footer: "Мобильные игры и приложения · Варшава"
    },
    pl: {
      metaTitle: "Uladzislau Krasko — gry i aplikacje mobilne",
      nameFirst: "Uladzislau",
      nameLast: "Krasko",
      nameFull: "Uladzislau Krasko",
      metaDesc: "Producent i projektant gier. Gry i aplikacje mobilne od 2019 roku. 200+ projektów z deweloperami i 100+ solo z AI.",
      skip: "Przejdź do treści",
      langGroup: "Język",
      spine: "Portfolio · 2026",
      navAbout: "O mnie",
      navWork: "Doświadczenie",
      navProjects: "Projekty",
      navSkills: "Umiejętności",
      navContact: "Kontakt",
      heroKicker: "Kim jestem",
      place: "Mieszkam w Warszawie, pracuję zdalnie",
      role1: "Game producer",
      role2: "Game designer",
      role3: "Creator",
      statTeam: "gier i aplikacji z zespołem deweloperów",
      statTeamWhen: "2019–2025",
      statSolo: "gier i aplikacji, tylko ja i AI",
      statSoloWhen: "od 2025",
      cta: "Napisz",
      genresLabel: "Gatunki gier",
      marquee: "Puzzle  ·  Gry karciane  ·  Gry słowne  ·  Gry sportowe  ·  Gry casualowe  ·  Łamigłówki  ·  Arcade  ·  Akcja  ·  Runnery  ·  Match-3  ·  Quizy  ·  Symulatory  ·  Idle  ·  Narzędzia  ·  Trackery  ·  Gry planszowe  ·  Gry edukacyjne  ·  Hyper-casual  ·",
      aboutLabel: "O mnie",
      aboutHello: "Cześć",
      aboutP1: "Robię gry i aplikacje mobilne. Od 2019 roku prowadzę produkt od pomysłu do wydania: koncept, mechanika, specyfikacja, terminy i jakość.",
      aboutP2: "Od zeszłego roku pracuję sam, w modelu AI-first. Cursor i Claude Code biorą na siebie programowanie i design, więc gra dochodzi do wydania bez osobnego zespołu.",
      workLabel: "Doświadczenie",
      workTitle: "Z zespołem i z AI",
      eraTeamWhen: "Listopad 2019 — 2025 · MakeApp",
      eraTeamTitle: "Z zespołem",
      eraTeamP: "Wymyślałem koncepty niewielkich gier i aplikacji: puzzle, łamigłówki, gry karciane i słowne, sport, arcade, narzędzia, trackery i inne gatunki. Pisałem specyfikacje, znajdowałem wykonawców na Upworku, prowadziłem zewnętrznych i wewnętrznych deweloperów, pilnowałem terminów i jakości. Z wykonawcami komunikowałem się po angielsku.",
      eraSoloWhen: "2025 — teraz · MakeApp",
      eraSoloTitle: "Ja i AI",
      eraSoloP: "Teraz tę samą drogę od pomysłu do wydania przechodzę sam. Kod i grafikę robi AI, a ja wyznaczam kierunek, piszę specyfikacje i sprawdzam każdy build. Moje narzędzia to Cursor, Claude Code i ChatGPT.",
      skillsLabel: "Co potrafię",
      skill1t: "Projektowanie gier",
      skill1p: "Core loop, mechaniki, progresja i poziomy. Tworzę gry niemal w każdym gatunku.",
      skill2t: "Produkcja",
      skill2p: "Od konceptu do wydania. Terminy, jakość, plany i raporty w takim zakresie, jakiego potrzebuje zespół.",
      skill3t: "Budowanie solo",
      skill3p: "Cursor, Claude Code i ChatGPT. Prototyp szybko staje się gotową aplikacją — bez ręcznego kodu i bez kosztów zespołu deweloperskiego.",
      skill4t: "Ludzie",
      skill4p: "Szukam i prowadzę freelancerów z Upworka oraz zespoły wewnętrzne. Mocne umiejętności komunikacyjne: jasne zadania, sprawne ustalenia, wszyscy na bieżąco. Języki: rosyjski, angielski, polski.",
      skill5t: "Biblioteka mechanik i promptów",
      skill5p: "Przez lata rozkładałem na części mnóstwo mechanik gier i aplikacji mobilnych — własnych, kolegów i z rynku. Z tego powstał katalog pomysłów, promptów, skilli i klocków, z których składają się nowe gry. Dzięki niemu AI tworzy gry szybciej i lepiej, zużywając przy tym dużo mniej tokenów.",
      toolsLabel: "Umiem z tym pracować",
      tools: "Cursor  ·  Claude Code  ·  ChatGPT  ·  Jira  ·  Confluence  ·  Figma  ·  Illustrator  ·  Google Sheets  ·  Slack  ·  Trello  ·  Unity  ·",
      vvSound: "Dźwięk zwiastuna",
      vvApk: "Pobierz APK",
      vvDevT: "Rozejrzyj się z przyciskiem DEV",
      vvDev: "Jest po lewej stronie ekranu gry. Otwórz dowolny z 65 pokoi, zacznij z ulepszeniami lub bez, dodaj 5000 monet albo 10 poziomów.",
      vvTime: "Zrobione w 8–16 godzin",
      vvSlogan: "Sprzątaj. Strzelaj. Przetrwaj.",
      vvN1: "pokoi",
      vvN2: "wrogów",
      vvN3: "ulepszeń",
      vvN4: "skórek robota",
      vvPlay: "Zagraj w przeglądarce (WebGL)",
      vvGenre: "Roguelike akcji 3D",
      llSlogan: "Nalewaj. Podawaj. Ciesz się.",
      llN1: "poziomów",
      llN2: "napojów",
      llN3: "gości",
      llN4: "przedmiotów gości",
      llN5: "Tryb bez końca",
      llN6: "2-minutowe zmiany",
      llGenre: "Przytulna gra logiczna",
      moreTime: "Mniej niż 8 godzin",
      projectsLabel: "Przykłady prac z AI",
      projectsLead: "Każda gra tutaj powstała od początku do końca dzięki mnie i AI: pomysł, specyfikacja, kod, grafika i materiały do sklepu.",
      projectsTitle: "Gry i aplikacje",
      projectsNote: "Pierwsza to Cook Crusade. Pozostałe ramki czekają na kolejne gry.",
      g1slogan: "Łącz składniki, pokonuj szefów kuchni!",
      g1desc: "Roguelike match-3 w klimacie kulinarnego show. Młody kucharz rzuca wyzwanie dziewięciu mistrzom kuchni: wspina się rząd po rzędzie przez spiżarnię szefa, odkrywa zakryte dania i rośnie w siłę przed finałowym pojedynkiem.",
      g1f1: "9 szefów kuchni, każdy z własną umiejętnością",
      g1f2: "Turowe walki match-3 z AI",
      g1f3: "Mapa roguelike z nagrodami i pułapkami",
      g1f4: "Master Mode: graj umiejętnością dowolnego szefa",
      factGenre: "Gatunek",
      factPlatform: "Platforma",
      factMade: "Jak powstała",
      factRole: "Moja rola",
      g1genre: "Roguelike match-3",
      g2slogan: "Tocz się, unikaj, strzelaj!",
      g2desc: "Tor przeszkód 3D w duchu American Ninja Warrior, a głównym bohaterem jest piłka. Prowadzisz ją obok wiatraków, ruchomych ścian, dziur, armat i wahadłowych młotów, a z tyłu goni cię czerwona ściana lasera. Przekrocz linię mety, by strzelić gola.",
      g2genre: "Tor przeszkód 3D",
      g3slogan: "Trzymaj piłkę. Ograj obronę.",
      g3desc: "Niekończący się piłkarski runner w stylu pixel art z naciskiem na szybkość i technikę. Przeskakuj pachołki i przeszkody, wślizguj się pod nimi, kiwaj obrońców, wybieraj idealny moment ataku i strzelaj gole — a potem jeszcze raz, szybciej i efektowniej.",
      g3genre: "Niekończący się runner piłkarski",
      g4slogan: "Zatrzymaj każdą falę!",
      g4desc: "Komediowy tower defense na sportowych arenach. W stronę bramki toczą się marudne piłki plażowe, szalone piłeczki do ping-ponga, kule disco i gigantyczne kule burzące, a ty zatrzymujesz je sportowymi wieżami: piłkarskimi, tenisowymi, koszykarskimi i wieloma innymi. 50 poziomów, ulepszanie wież i centrum treningowe.",
      g4genre: "Sportowy tower defense",
      g5slogan: "Znajdź każdy kraj na mapie",
      g5desc: "Quiz geograficzny z interaktywną mapą świata. Gra podaje nazwę kraju albo pokazuje jego flagę, a twoim zadaniem jest znaleźć go na mapie. Quizy z krajów, flag i mieszane, wszystkie regiony świata, tryb na życia i na czas.",
      g5genre: "Quiz geograficzny",
      g6slogan: "Kto został sam na sam z baronem?",
      g6desc: "Przytulna detektywistyczna łamigłówka logiczna. Czytasz zeznania podejrzanych i rozstawiasz wszystkich po domu tak, by w każdym wierszu i kolumnie była dokładnie jedna osoba. Zabójca to jedyny podejrzany w pokoju ze śpiącym baronem. 50 spraw, notatki, podpowiedzi i zabawne ujawnienie motywu.",
      g6genre: "Detektywistyczna łamigłówka logiczna",
      g7slogan: "Ucz się szybko pisać, grając",
      g7desc: "Gra i trener pisania w jednym: pożytecznie i zabawnie. Kilka trybów gry — od spadających słów po wyścigi i laserowe bitwy, codzienne wyzwanie, pięć języków i soczyste neonowe animacje. Osiągnięcia, rangi i personalizacja sprawiają, że chce się zagrać jeszcze jedną rundę.",
      g7genre: "Arcade do nauki pisania",
      g1made: "Solo z AI",
      g1role: "Pomysł, game design, specyfikacja, kierunek artystyczny, budowa z AI",
      reelGamesLabel: "Gry",
      reelScreenshotsLabel: "Zrzuty ekranu",
      reelPrev: "Poprzednia gra",
      reelNext: "Następna gra",
      zoomHint: "Kliknij, aby powiększyć",
      zoomOpen: "Powiększ",
      zoomClose: "Zamknij",
      shotPrev: "Poprzedni zrzut",
      shotNext: "Następny zrzut",
      g1: "Puzzle",
      g2: "Słowa",
      g3: "Karty",
      g4: "Sport",
      g5: "Casual",
      g6: "Tracker",
      soon: "Wkrótce",
      shot: "Tu będzie zrzut ekranu",
      contactLabel: "Kontakt",
      contactTitle: "Skontaktuj się",
      contactLead: "",
      footer: "Gry i aplikacje mobilne · Warszawa"
    }
  };

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var galleryLabels = { en: "Gallery", ru: "Галерея", pl: "Galeria" };

  function readLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ru" || saved === "pl") return saved;
    } catch (e) {}
    return null;
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function detectLang() {
    var saved = readLang();
    if (saved) return saved;
    var n = (navigator.language || "en").toLowerCase();
    if (n.indexOf("pl") === 0) return "pl";
    if (n.indexOf("ru") === 0 || n.indexOf("be") === 0) return "ru";
    return "en";
  }

  function apply(lang) {
    var dict = copy[lang];
    if (!dict) return;
    document.documentElement.lang = lang;
    document.title = dict.metaTitle;
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (dict[key] != null) node.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-alt");
      if (dict[key] != null) node.setAttribute("alt", dict[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      var key = node.getAttribute("data-i18n-aria");
      var label = key === "galleryLabel" ? galleryLabels[lang] : dict[key];
      if (label != null) node.setAttribute("aria-label", label);
    });

    document.querySelectorAll(".lang-switch button").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang") === lang ? "true" : "false");
    });

    document.documentElement.classList.remove("i18n-pending");
  }

  document.querySelectorAll(".lang-switch button").forEach(function (button) {
    button.addEventListener("click", function () {
      var lang = button.getAttribute("data-lang");
      saveLang(lang);
      apply(lang);
    });
  });

  function setupStatCounters() {
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    document.querySelectorAll("[data-count]").forEach(function (counter) {
      var target = Number(counter.dataset.count);
      var animationFrame;
      var replay;

      function stop() {
        cancelAnimationFrame(animationFrame);
        clearTimeout(replay);
        counter.textContent = String(target);
      }

      function count() {
        if (reducedMotion.matches) return;
        replay = setTimeout(count, 8000);
        if (document.hidden) return;
        var started = performance.now();
        counter.textContent = "0";

        function animate(now) {
          var progress = Math.min(1, (now - started) / 2600);
          var eased = progress * progress * (3 - 2 * progress);
          counter.textContent = String(Math.round(target * eased));
          if (progress < 1) animationFrame = requestAnimationFrame(animate);
        }
        animationFrame = requestAnimationFrame(animate);
      }

      var observer = new IntersectionObserver(function (entries) {
        var entry = entries[entries.length - 1];
        stop();
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) count();
      }, { threshold: 0.5 });
      observer.observe(counter);
      reducedMotion.addEventListener("change", function (event) {
        if (event.matches) stop();
      });
    });
  }

  function setupDecorativeMotion() {
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    if ("IntersectionObserver" in window) {
      var reveal = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.06 });

      document.querySelectorAll(".reveal").forEach(function (element) {
        reveal.observe(element);
      });
    }

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var portrait = document.querySelector(".hero-photo");
    if (portrait) {
      portrait.addEventListener("pointermove", function (event) {
        if (reducedMotion.matches || event.pointerType !== "mouse") return;
        var bounds = portrait.getBoundingClientRect();
        portrait.classList.add("is-tracking");
        portrait.style.setProperty("--aura-x", ((event.clientX - bounds.left) / bounds.width - 0.5) * 32 + "px");
        portrait.style.setProperty("--aura-y", ((event.clientY - bounds.top) / bounds.height - 0.5) * 24 + "px");
      });
      portrait.addEventListener("pointerleave", function () {
        portrait.style.removeProperty("--aura-x");
        portrait.style.removeProperty("--aura-y");
      });
    }

    document.querySelectorAll(".game-info").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        if (reducedMotion.matches || event.pointerType !== "mouse") return;
        var bounds = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", event.clientX - bounds.left + "px");
        card.style.setProperty("--spot-y", event.clientY - bounds.top + "px");
      });
      card.addEventListener("pointerleave", function () {
        card.style.removeProperty("--spot-x");
        card.style.removeProperty("--spot-y");
      });
    });
  }

  function setupInteractions() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var sections = ["top", "work", "projects", "practice", "contact"]
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);
    var links = document.querySelectorAll(".nav-links a");

    var navBox = document.querySelector(".nav-links");
    var lastCurrent = null;
    function setCurrent(id) {
      links.forEach(function (link) {
        if (id && link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      if (id !== lastCurrent && navBox && navBox.scrollWidth > navBox.clientWidth + 2) {
        var active = navBox.querySelector("a[aria-current]");
        if (active) navBox.scrollTo({ left: Math.max(0, active.offsetLeft - navBox.offsetLeft - 16), behavior: reduce ? "auto" : "smooth" });
      }
      lastCurrent = id;
    }

    function updateNav() {
      var line = window.innerHeight * 0.4;
      var current = null;
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      });
      var atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (atEnd && sections.length) current = sections[sections.length - 1].id;
      setCurrent(current);
    }

    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    window.addEventListener("resize", updateNav);

    var activeGameVideo = null;

    function startVideo(video) {
      if (!video) return;
      var play = video.play();
      if (play && play.catch) play.catch(function () {});
    }

    var reel = document.querySelector(".reel");
    if (reel) {
      var track = reel.querySelector(".reel-track");
      var slides = track.querySelectorAll(".reel-slide");
      var reelIndex = 0;
      var reelPrevBtns = document.querySelectorAll("[data-reel='prev']");
      var reelNextBtns = document.querySelectorAll("[data-reel='next']");
      var reelCounts = document.querySelectorAll(".reel-count");

      function showSlide(nextIndex) {
        var total = slides.length;
        if (!total) return;
        reelIndex = (nextIndex + total) % total;
        track.style.transform = "translateX(" + (-reelIndex * 100) + "%)";
        reelCounts.forEach(function (c) { c.textContent = (reelIndex + 1) + " / " + total; });
        var single = total < 2;
        reelPrevBtns.forEach(function (b) { b.setAttribute("aria-disabled", single ? "true" : "false"); b.hidden = single; });
        reelNextBtns.forEach(function (b) { b.setAttribute("aria-disabled", single ? "true" : "false"); b.hidden = single; });
        slides.forEach(function (slide, i) {
          var active = i === reelIndex;
          slide.setAttribute("aria-hidden", active ? "false" : "true");
          slide.inert = !active;
          var video = slide.querySelector("video");
          if (!video) return;
          video.autoplay = active;
          if (active) {
            activeGameVideo = video;
            video.muted = true;
            startVideo(video);
          } else {
            video.pause();
          }
        });
      }

      function step(dir) {
        if (slides.length < 2) return;
        showSlide(reelIndex + dir);
      }

      reelPrevBtns.forEach(function (b) { b.addEventListener("click", function () { step(-1); }); });
      reelNextBtns.forEach(function (b) { b.addEventListener("click", function () { step(1); }); });
      document.addEventListener("keydown", function (event) {
        if (!event.target.closest(".reel-games")) return;
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      });
      showSlide(0);
    }

    var site = document.getElementById("site");
    // Трейлер идёт без звука, пока он на экране; звук включает кнопка
    var trailers = Array.prototype.slice.call(document.querySelectorAll(".play-video")).map(function (video) {
      return { video: video, button: video.parentNode.querySelector(".sound-btn") };
    });
    function runTrailer(video) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    function setSound(trailer, on) {
      trailer.video.muted = !on;
      trailer.button.setAttribute("aria-pressed", on ? "true" : "false");
    }
    trailers.forEach(function (trailer) {
      var video = trailer.video;
      trailer.button.addEventListener("click", function () {
        var on = video.muted;
        trailers.forEach(function (other) { setSound(other, false); });
        setSound(trailer, on);
        if (on) { video.currentTime = 0; runTrailer(video); }
      });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { video.autoplay = false; video.pause(); }
      else if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (items) {
          if (items[items.length - 1].isIntersecting) runTrailer(video); else video.pause();
        }).observe(video);
      }
    });

    // Большие игры листаются стрелками по краям, кнопкой с названием соседней игры и пальцем
    var featureReel = document.querySelector(".feature-reel");
    if (featureReel) {
      var featureView = featureReel.querySelector(".feature-view");
      var featureTrack = featureReel.querySelector(".feature-track");
      var features = Array.prototype.slice.call(featureTrack.children);
      var edgePrev = featureReel.querySelector(".edge-prev");
      var edgeNext = featureReel.querySelector(".edge-next");
      var nextGame = document.querySelector(".next-game");
      var featureIndex = 0;

      var fitFeature = function () { featureView.style.height = features[featureIndex].offsetHeight + "px"; };
      var showFeature = function (index) {
        featureIndex = Math.max(0, Math.min(features.length - 1, index));
        featureTrack.style.transform = featureIndex ? "translateX(calc(" + (-100 * featureIndex) + "% - " + (24 * featureIndex) + "px))" : "";
        features.forEach(function (card, i) {
          card.inert = i !== featureIndex;
          card.setAttribute("aria-hidden", i === featureIndex ? "false" : "true");
        });
        trailers.forEach(function (trailer) { setSound(trailer, false); });
        edgePrev.hidden = featureIndex === 0;
        edgeNext.hidden = featureIndex === features.length - 1;
        var back = featureIndex === features.length - 1;
        var other = features[featureIndex + (back ? -1 : 1)];
        nextGame.classList.toggle("is-back", back);
        nextGame.querySelector("img").src = other.querySelector(".feature-icon").getAttribute("src");
        nextGame.querySelector("b").textContent = other.querySelector(".feature-title").textContent;
        var key = back ? "reelPrev" : "reelNext";
        var small = nextGame.querySelector("small");
        small.setAttribute("data-i18n", key);
        small.textContent = (back ? edgePrev : edgeNext).getAttribute("aria-label");
        fitFeature();
      };
      var showFeatureFromHash = function () {
        features.forEach(function (card, i) { if (window.location.hash === "#" + card.id) showFeature(i); });
      };
      edgePrev.addEventListener("click", function () { showFeature(featureIndex - 1); nextGame.focus({ preventScroll: true }); });
      edgeNext.addEventListener("click", function () { showFeature(featureIndex + 1); nextGame.focus({ preventScroll: true }); });
      nextGame.addEventListener("click", function () { showFeature(featureIndex + (nextGame.classList.contains("is-back") ? -1 : 1)); });
      var swipe = null;
      featureView.addEventListener("touchstart", function (event) { swipe = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null; }, { passive: true });
      featureView.addEventListener("touchend", function (event) {
        if (!swipe) return;
        var dx = event.changedTouches[0].clientX - swipe.x, dy = event.changedTouches[0].clientY - swipe.y;
        swipe = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) showFeature(featureIndex + (dx < 0 ? 1 : -1));
      }, { passive: true });
      if ("ResizeObserver" in window) { var sizes = new ResizeObserver(fitFeature); features.forEach(function (card) { sizes.observe(card); }); }
      window.addEventListener("hashchange", showFeatureFromHash);
      showFeature(0);
      showFeatureFromHash();
      featureView.scrollLeft = 0;
    }

    var lightbox = document.querySelector(".lightbox");
    var lightboxStage = lightbox ? lightbox.querySelector(".lightbox-stage") : null;
    var zoomOpener = null;

    function closeZoom() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      site.inert = false;
      document.body.classList.remove("lightbox-open");
      var zoomedVideo = lightboxStage.querySelector("video");
      if (zoomedVideo) zoomedVideo.pause();
      lightboxStage.replaceChildren();
      startVideo(activeGameVideo);
      if (zoomOpener) zoomOpener.focus();
    }

    function openZoom(button) {
      if (!lightbox || !lightboxStage) return;
      zoomOpener = button;
      lightboxStage.replaceChildren();
      if (button.getAttribute("data-zoom") === "video") {
        var src = button.querySelector("video");
        if (activeGameVideo) activeGameVideo.pause();
        var video = document.createElement("video");
        video.className = "lightbox-video";
        var source = src ? src.querySelector("source") : null;
        video.poster = src ? src.getAttribute("poster") : "";
        video.src = source ? source.getAttribute("src") : "";
        video.muted = true;
        video.controls = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute("aria-label", src ? (src.getAttribute("aria-label") || "") : "");
        lightboxStage.appendChild(video);
        startVideo(video);
      } else {
        var image = document.createElement("img");
        image.src = button.getAttribute("data-zoom");
        var shotImg = button.querySelector("img");
        image.alt = shotImg ? shotImg.alt : "";
        lightboxStage.appendChild(image);
      }
      lightbox.hidden = false;
      site.inert = true;
      document.body.classList.add("lightbox-open");
      var closeBtn = lightbox.querySelector(".lightbox-close");
      if (closeBtn) closeBtn.focus();
    }

    document.querySelectorAll(".shot-btn").forEach(function (button) {
      button.addEventListener("click", function () { openZoom(button); });
    });
    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeZoom();
      });
      var closeBtn = lightbox.querySelector(".lightbox-close");
      if (closeBtn) closeBtn.addEventListener("click", closeZoom);
      document.addEventListener("keydown", function (event) {
        if (lightbox.hidden) return;
        if (event.key === "Escape") closeZoom();
        if (event.key === "Tab") {
          var video = lightboxStage.querySelector("video");
          if (event.shiftKey && document.activeElement === closeBtn) {
            event.preventDefault();
            (video || closeBtn).focus();
          } else if (!video || (!event.shiftKey && document.activeElement === video)) {
            event.preventDefault();
            closeBtn.focus();
          }
        }
      });
    }

    document.querySelectorAll(".game-gallery").forEach(function (gallery) {
    var shotStage = gallery.querySelector(".reel-stage");
    var shotPrev = gallery.querySelector("[data-shots='prev']");
    var shotNext = gallery.querySelector("[data-shots='next']");
    var shotDots = gallery.querySelector(".shot-dots");
    if (shotStage && shotPrev && shotNext) {
      var shotItems = shotStage.querySelectorAll(".shot-btn");
      var shotIndex = 0;
      function shotPositions() {
        var base = shotItems.length ? shotItems[0].offsetLeft : 0;
        return Array.prototype.map.call(shotItems, function (item) { return item.offsetLeft - base; });
      }
      function shotMax() {
        var pos = shotPositions();
        var limit = shotStage.scrollWidth - shotStage.clientWidth;
        for (var i = 0; i < pos.length; i++) if (pos[i] >= limit - 2) return i;
        return Math.max(0, pos.length - 1);
      }
      function renderDots() {
        if (!shotDots) return;
        var count = shotMax() + 1;
        if (shotDots.children.length !== count) {
          shotDots.innerHTML = "";
          for (var d = 0; d < count; d++) shotDots.appendChild(document.createElement("span"));
        }
        Array.prototype.forEach.call(shotDots.children, function (dot, i) {
          dot.classList.toggle("is-on", i === shotIndex);
        });
      }
      function setArrows(max) {
        shotPrev.setAttribute("aria-disabled", shotIndex <= 0 ? "true" : "false");
        shotNext.setAttribute("aria-disabled", shotIndex >= max ? "true" : "false");
      }
      function updateShots() {
        var pos = shotPositions();
        var max = shotMax();
        var left = shotStage.scrollLeft;
        var limit = shotStage.scrollWidth - shotStage.clientWidth;
        var best = 0;
        if (left >= limit - 2) best = max;
        else pos.forEach(function (p, i) { if (Math.abs(p - left) < Math.abs(pos[best] - left)) best = i; });
        shotIndex = Math.min(max, best);
        setArrows(max);
        renderDots();
      }
      function goShot(index) {
        var max = shotMax();
        shotIndex = Math.min(max, Math.max(0, index));
        var pos = shotPositions();
        shotStage.scrollTo({ left: pos[shotIndex] || 0, behavior: reduce ? "auto" : "smooth" });
        setArrows(max);
        renderDots();
      }
      shotPrev.addEventListener("click", function () { if (shotPrev.getAttribute("aria-disabled") !== "true") goShot(shotIndex - 1); });
      shotNext.addEventListener("click", function () { if (shotNext.getAttribute("aria-disabled") !== "true") goShot(shotIndex + 1); });
      var shotTimer = null;
      shotStage.addEventListener("scroll", function () {
        clearTimeout(shotTimer);
        shotTimer = setTimeout(updateShots, 80);
      }, { passive: true });
      window.addEventListener("resize", function () { goShot(shotIndex); });
      updateShots();
    }
    });

    if (document.querySelectorAll(".reel-slide").length < 2) {
      document.querySelectorAll(".reel-games").forEach(function (el) { el.hidden = true; });
    }

  }

  var fromUrl = null;
  try {
    fromUrl = new URLSearchParams(window.location.search).get("lang");
  } catch (e) {}

  var initial = (fromUrl === "en" || fromUrl === "ru" || fromUrl === "pl") ? fromUrl : detectLang();
  if (fromUrl === "en" || fromUrl === "ru" || fromUrl === "pl") saveLang(fromUrl);
  apply(initial);
  setupInteractions();
  setupStatCounters();
  setupDecorativeMotion();
  var reloaded = false;
  try {
    var navEntry = performance.getEntriesByType("navigation")[0];
    reloaded = !!(navEntry && navEntry.type === "reload");
  } catch (e) {}
  if (reloaded) {
    window.scrollTo(0, 0);
  } else if (window.location.hash) {
    var hash = window.location.hash;
    requestAnimationFrame(function () {
      var target = document.getElementById(hash.slice(1));
      if (target && !target.hidden && target.scrollIntoView) target.scrollIntoView();
    });
  }
})();
