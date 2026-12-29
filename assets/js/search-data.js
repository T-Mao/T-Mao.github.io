// JSON string serialization keeps quotes and ampersands readable in search results.
(() => {
  const items = [
    { id: 'nav-about', title: 'About', section: 'Navigation', handler: () => { window.location.href = "/"; } },
    
    
    { id: "nav-/cv/", title: "CV", section: 'Navigation', handler: () => { window.location.href = "/cv/"; } },
    
    { id: "nav-/projects/", title: "Projects", section: 'Navigation', handler: () => { window.location.href = "/projects/"; } },
    
    { id: "nav-/blog/index.html", title: "Blog", section: 'Navigation', handler: () => { window.location.href = "/blog/index.html"; } },
    
    
    { id: "post-/blog/2026/Tarot-Layout-Tests/", title: "All Ten Buttons Were There", description: "A collapsed card diagram and a line of Chinese text changed what I measure in Playwright.", section: 'Writing', handler: () => { window.location.href = "/blog/2026/Tarot-Layout-Tests/"; } },

    { id: "post-/blog/2025/IaC/", title: "Infrastructure as Code: Make the Change Inspectable", description: "Notes from Eugene Meidinger’s introductory course, with reflections on drift, state, tool choice, and recovery.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/IaC/"; } },
    
    { id: "post-/blog/2025/Game-Development-Bootcamp/", title: "What a Game Development Course Taught Me About App Design", description: "Reflections on a 24-hour course covering game concepts, interfaces, production, testing, and publishing.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Game-Development-Bootcamp/"; } },
    
    { id: "post-/blog/2025/Certificate-in-Depression/", title: "Why I Studied Depression as a Software Developer", description: "A personal reflection on an eight-hour education program and the questions it raised about attention, empathy, and product design.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Certificate-in-Depression/"; } },
    
    { id: "post-/blog/2025/Mobile-SDET-Strategy-for-iOS-Apps/", title: "A Lean Testing Strategy for Independent iOS Apps", description: "A practical approach to logic tests, UI automation, accessibility, and release checks for independent iOS apps.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Mobile-SDET-Strategy-for-iOS-Apps/"; } },
    
    { id: "post-/blog/2025/SoftwareTesting/", title: "What Functional, Integration, Smoke, and Regression Tests Actually Tell Us", description: "Choosing tests by the behavior, boundary, and release risk they help investigate.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/SoftwareTesting/"; } },
    
    { id: "post-/blog/2025/Planning/", title: "From Shipping Apps to Asking Better Quality Questions", description: "A reflection on building two service apps at SupTech and the engineering direction that experience clarified.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Planning/"; } },
    
    { id: "post-/blog/2025/Chat/", title: "Real-Time Chat Starts With Durable Messages", description: "Designing order-scoped chat around authorization, optimistic state, synchronization, media, and notifications.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Chat/"; } },
    
    { id: "post-/blog/2025/Google-Maps/", title: "Location-Based Job Discovery With Google Maps", description: "Lessons from location-based service apps: permissions, stale coordinates, matching, and map state.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Google-Maps/"; } },
    
    { id: "post-/blog/2025/Stripe-Payments/", title: "Building a Reliable Mobile Payment Flow With Stripe", description: "What integrating Stripe taught me about server-owned amounts, asynchronous payment state, Connect, and recovery.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Stripe-Payments/"; } },
    
    { id: "post-/blog/2025/Network-Calls/", title: "A Flutter Network Layer With Dio", description: "Refining a Flutter Dio wrapper around authentication, error semantics, uploads, retries, and testability.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Network-Calls/"; } },
    
    { id: "post-/blog/2025/RSA-Encryption/", title: "RSA Encryption in a Mobile Registration Flow", description: "Lessons from a mobile RSA integration: threat models, padding, key management, logging, and server-side password storage.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/RSA-Encryption/"; } },
    
    { id: "post-/blog/2025/Push-Notifications/", title: "Push Notifications That Open the Right Conversation", description: "Engineering push notifications around device lifecycle, current data, and useful interruptions.", section: 'Writing', handler: () => { window.location.href = "/blog/2025/Push-Notifications/"; } },
    
    { id: "post-/blog/2024/AI/", title: "Designing an AI Repair Assistant for a Mobile App", description: "Designing the conversation, backend boundary, failure states, and handoff for an AI-assisted mobile workflow.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/AI/"; } },
    
    { id: "post-/blog/2024/Keeping-Users-Logged-In/", title: "Persistent Sign-In: Session Restoration in Flutter", description: "Designing mobile session restoration around secure storage, refresh coordination, and explicit failure states.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/Keeping-Users-Logged-In/"; } },
    
    { id: "post-/blog/2024/Team-Collaboration/", title: "Code Reviews That Explain the Behavior", description: "A Flutter collaboration workflow built around focused changes, useful reviews, and repeatable verification.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/Team-Collaboration/"; } },
    
    { id: "post-/blog/2024/Full-Stack/", title: "One Order, Several Systems: Connecting a Service Marketplace", description: "How orders, chat, location, payments, and two mobile clients fit into a single product lifecycle.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/Full-Stack/"; } },
    
    { id: "post-/blog/2024/Project-Management/", title: "Making Changing Requirements Reviewable", description: "A practical approach to scope changes, acceptance criteria, feature branches, and feedback while building mobile apps.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/Project-Management/"; } },
    
    { id: "post-/blog/2024/Multi-Role-MVP/", title: "The Work Around the Code", description: "How startup responsibilities beyond app development changed the way I communicate, prioritize, and understand users.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/Multi-Role-MVP/"; } },
    
    { id: "post-/blog/2024/Apps-from-Zero-to-One/", title: "Building Two Mobile Apps Around One Service Workflow", description: "What building consumer and technician apps at SupTech taught me about cross-platform delivery, integration, and release decisions.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/Apps-from-Zero-to-One/"; } },
    
    { id: "post-/blog/2024/Full-Stack-Mindset/", title: "Full-Stack Ownership Starts at the Boundaries", description: "How I approached Flutter, backend integration, debugging, and maintainability when the mobile work depended on one developer.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/Full-Stack-Mindset/"; } },
    
    { id: "post-/blog/2024/Backend-Logic/", title: "Payments and Dispatch: Two Workflows That Have to Agree", description: "Engineering notes on Stripe Connect, delayed transfers, location matching, and the failure cases between them.", section: 'Writing', handler: () => { window.location.href = "/blog/2024/Backend-Logic/"; } },
    
    
    { id: "project-/projects/3Calc/", title: "3Calc App", description: "Three independent calculators, each with a reusable history.", section: 'Work', handler: () => { window.location.href = "/projects/3Calc/"; } },
    
    { id: "project-/projects/AHS/", title: "Arcadia High School", description: "Early foundations in programming, visual design, and academic exploration.", section: 'Work', handler: () => { window.location.href = "/projects/AHS/"; } },
    
    { id: "project-/projects/AnotherLife/", title: "Another Life: A Life Simulator Across Ten Worlds", description: "A bilingual life simulator with branching stories, reproducible progression, and persistent memories across playthroughs.", section: 'Work', handler: () => { window.location.href = "/projects/AnotherLife/"; } },
    
    { id: "project-/projects/ArtPortfolio/", title: "Art \u0026 Creative Work", description: "Exhibited artwork, official event graphics, original WeChat stickers, handmade objects, writing, and music.", section: 'Work', handler: () => { window.location.href = "/projects/ArtPortfolio/"; } },
    
    { id: "project-/projects/CHROMADAY/", title: "CHROMADAY: A Calendar with Room for Detail", description: "A minimal calendar with nested daily notes, stable color hierarchies, and careful local persistence.", section: 'Work', handler: () => { window.location.href = "/projects/CHROMADAY/"; } },
    
    { id: "project-/projects/CUHK/", title: "Research at CUHK", description: "Summer research in dataset preparation and stereo 3D reconstruction.", section: 'Work', handler: () => { window.location.href = "/projects/CUHK/"; } },
    
    { id: "project-/projects/CheckersAI/", title: "CheckersAI", description: "A Python game-playing agent using depth-limited search and heuristic evaluation.", section: 'Work', handler: () => { window.location.href = "/projects/CheckersAI/"; } },
    
    { id: "project-/projects/DoneTodo/", title: "DoneTodo App", description: "A visual planner that puts planned time, actual time, and goals on one grid.", section: 'Work', handler: () => { window.location.href = "/projects/DoneTodo/"; } },
    
    { id: "project-/projects/Flipperly/", title: "Flipperly App", description: "A native flashcard app with gesture-based review and a daily queue.", section: 'Work', handler: () => { window.location.href = "/projects/Flipperly/"; } },
    
    { id: "project-/projects/FontMate/", title: "FontMate App", description: "Preview iOS fonts, compare favorites, and generate SwiftUI snippets.", section: 'Work', handler: () => { window.location.href = "/projects/FontMate/"; } },
    
    { id: "project-/projects/GestureDrivenShopping/", title: "Gesture-Driven Shopping App (Angular + handtrackjs)", description: "An Angular storefront controlled by camera-based hand gestures.", section: 'Work', handler: () => { window.location.href = "/projects/GestureDrivenShopping/"; } },
    
    { id: "project-/projects/Goshsha/", title: "Goshsha App", description: "Developing a cross-platform shopping prototype with product browsing, scanning, and community features.", section: 'Work', handler: () => { window.location.href = "/projects/Goshsha/"; } },
    
    { id: "project-/projects/HowDidI/", title: "HowDidI App", description: "Leading the iOS implementation of a résumé and career-experience sharing platform.", section: 'Work', handler: () => { window.location.href = "/projects/HowDidI/"; } },
    
    { id: "project-/projects/Humfolio/", title: "Humfolio: A Notebook for Musical Ideas", description: "A browser tool that turns a hummed phrase into editable notes, with A/B playback, local saving, and MIDI export.", section: 'Work', handler: () => { window.location.href = "/projects/Humfolio/"; } },
    
    { id: "project-/projects/LifeTune/", title: "LifeTune App", description: "A team prototype exploring clearer daily health dashboards.", section: 'Work', handler: () => { window.location.href = "/projects/LifeTune/"; } },
    
    { id: "project-/projects/Longshot/", title: "Longshot · On-Device Screenshot Stitching", description: "A web app and iPhone Shortcut that stitch up to 40 overlapping screenshots into a long PNG without uploading them.", section: 'Work', handler: () => { window.location.href = "/projects/Longshot/"; } },
    
    { id: "project-/projects/MemoryAllocator/", title: "Byte-Level Memory Allocator (C, 127-byte Heap)", description: "A 127-byte heap simulator with allocation, splitting, and coalescing.", section: 'Work', handler: () => { window.location.href = "/projects/MemoryAllocator/"; } },
    
    { id: "project-/projects/Moment/", title: "Moment: A Minimal Web Clock", description: "A responsive flip and analog clock with synchronized time, offline installation, and accessible controls.", section: 'Work', handler: () => { window.location.href = "/projects/Moment/"; } },
    
    { id: "project-/projects/SearchEngine/", title: "Search Engine (Python, MongoDB)", description: "A Python search project combining an inverted index, TF-IDF, and link analysis.", section: 'Work', handler: () => { window.location.href = "/projects/SearchEngine/"; } },
    
    { id: "project-/projects/SelfVerse/", title: "SelfVerse: Conversations with Yourself", description: "A bilingual writing app for exploring different perspectives, with local history, search, backups, and offline use.", section: 'Work', handler: () => { window.location.href = "/projects/SelfVerse/"; } },
    
    { id: "project-/projects/Shell/", title: "Mini Shell (C)", description: "A C shell project exploring processes, signals, redirection, and job control.", section: 'Work', handler: () => { window.location.href = "/projects/Shell/"; } },
    
    { id: "project-/projects/SparkDays/", title: "SparkDays App", description: "A habit tracker that turns check-ins into self-chosen rewards.", section: 'Work', handler: () => { window.location.href = "/projects/SparkDays/"; } },
    
    { id: "project-/projects/Spotify/", title: "Spotify Browser", description: "An Angular and Express project for browsing Spotify artists, albums, and tracks.", section: 'Work', handler: () => { window.location.href = "/projects/Spotify/"; } },
    
    { id: "project-/projects/StockBuyerX/", title: "StockBuyerX", description: "An academic reinforcement-learning experiment with a custom trading simulator.", section: 'Work', handler: () => { window.location.href = "/projects/StockBuyerX/"; } },
    
    { id: "project-/projects/StockQuery/", title: "StockQuery TCP Client/Server (C)", description: "A C client/server project with compact TCP messages and historical-price queries.", section: 'Work', handler: () => { window.location.href = "/projects/StockQuery/"; } },
    
    { id: "project-/projects/Sudoku/", title: "Sudoku: Constraint Solving and Offline Play", description: "A bilingual Sudoku PWA with local puzzle generation, persistent progress, and offline play.", section: 'Work', handler: () => { window.location.href = "/projects/Sudoku/"; } },
    
    { id: "project-/projects/Suanpan/", title: "Suanpan · Interactive Chinese Abacus", description: "Move the beads by hand, work through eight guided lessons, and practice arithmetic offline in English or Simplified Chinese.", section: 'Work', handler: () => { window.location.href = "/projects/Suanpan/"; } },

    { id: "project-/projects/SupTech/", title: "SupTech Apps", description: "Two Flutter apps connecting customers, technicians, and the service workflow.", section: 'Work', handler: () => { window.location.href = "/projects/SupTech/"; } },
    
    { id: "project-/projects/TZAppify/", title: "TZAppify", description: "My independent app practice: product decisions, native iOS development, and release ownership.", section: 'Work', handler: () => { window.location.href = "/projects/TZAppify/"; } },
    
    { id: "project-/projects/Tarot/", title: "Tarot · Offline Card Journal", description: "Draw from 78 illustrated cards, explore 11 spreads, and save readings in English or Simplified Chinese.", section: 'Work', handler: () => { window.location.href = "/projects/Tarot/"; } },

    { id: "project-/projects/Taskuadro/", title: "Taskuadro: A Task Board for Focus and Time Awareness", description: "A native SwiftUI task board that connects four working states with duration estimates, completion history, and iCloud synchronization.", section: 'Work', handler: () => { window.location.href = "/projects/Taskuadro/"; } },
    
    { id: "project-/projects/ThreeTodo/", title: "ThreeTodo App", description: "An iOS task manager organized around Plan, Today, and Thoughts.", section: 'Work', handler: () => { window.location.href = "/projects/ThreeTodo/"; } },
    
    { id: "project-/projects/TicTacToe/", title: "Tic-Tac-Toe (Python CLI)", description: "A small Python console game focused on input validation and clear end states.", section: 'Work', handler: () => { window.location.href = "/projects/TicTacToe/"; } },
    
    { id: "project-/projects/UCI/", title: "UCI Academic Journey", description: "Cum Laude graduate in Computer Science and Informatics, with a Statistics minor.", section: 'Work', handler: () => { window.location.href = "/projects/UCI/"; } },
    
    { id: "project-/projects/Veeva/", title: "Veeva Systems", description: "Platform quality, release validation, and test automation for Vault infrastructure.", section: 'Work', handler: () => { window.location.href = "/projects/Veeva/"; } },
    
    { id: "project-/projects/HalfMap/", title: "Half Map", description: "A real-time treasure hunt for two. You know the column. Your rival knows the row. Why would they dig the same hole twice?", section: 'Work', handler: () => { window.location.href = "/projects/HalfMap/"; } },
    { id: "project-/projects/CardTable/", title: "Card Table", description: "Play 20 card and board games in English or Simplified Chinese. Try a tricky move on your own or invite friends with a link.", section: 'Work', handler: () => { window.location.href = "/projects/CardTable/"; } },
    { id: "project-/projects/StayClose/", title: "Stay Close!", description: "A browser survival game for one or two players. Lead a line of survivors through a city full of zombies and decide who gets on the next helicopter.", section: 'Work', handler: () => { window.location.href = "/projects/StayClose/"; } },
    { id: "project-/projects/HiveDuel/", title: "Hive Duel", description: "A three-minute strategy game for two players. Pick five units, scout three bridges and defend your nest in the browser.", section: 'Work', handler: () => { window.location.href = "/projects/HiveDuel/"; } },
    { id: "project-/projects/DevilsShare/", title: "Devil’s Share", description: "Two heroes choose from three cards in this survival game. The last card is the Devil's share, a skill for the final boss.", section: 'Work', handler: () => { window.location.href = "/projects/DevilsShare/"; } },
    { id: "project-/projects/NightRail/", title: "Night Rail", description: "A survival game for one or two players. The train you’re defending keeps moving while you’re off it.", section: 'Work', handler: () => { window.location.href = "/projects/NightRail/"; } },
    { id: "project-/projects/RowOrLoot/", title: "Row or Loot", description: "Two pirates share a leaking boat. After five turns with the bucket, I can’t win. I can still decide whether you do.", section: 'Work', handler: () => { window.location.href = "/projects/RowOrLoot/"; } },
    { id: "project-/projects/ZombieKing/", title: "Zombie King", description: "A co-op browser game where each player leads up to 36 zombies. How do you tell the whole horde to attack a tower with one thumb?", section: 'Work', handler: () => { window.location.href = "/projects/ZombieKing/"; } },
    { id: "project-/projects/AlienLineup/", title: "Alien Lineup", description: "You have five seconds to memorize an alien. Can your partner draw it from your description and pick it out of a lineup of up to 48?", section: 'Work', handler: () => { window.location.href = "/projects/AlienLineup/"; } },
    { id: "project-/projects/WhichOne/", title: "Which One?", description: "A two-player browser game. Hide among 100 bystanders and finish three tasks in 75 seconds, or find the spy with just three shots.", section: 'Work', handler: () => { window.location.href = "/projects/WhichOne/"; } },
    { id: "project-/projects/HordeBreak/", title: "Horde Break", description: "A browser-based zombie roguelite for one or two players. Share a keyboard or play online. A skill you pick can save a teammate across the map.", section: 'Work', handler: () => { window.location.href = "/projects/HordeBreak/"; } },
    { id: "project-/projects/VideoToRingtone/", title: "Video to Ringtone", description: "Make an iPhone ringtone from a video, an audio clip, or a sentence. Mix a spoken reminder with the original sound on your device.", section: 'Work', handler: () => { window.location.href = "/projects/VideoToRingtone/"; } },

    { id: "project-/projects/VirtualMemorySimulator/", title: "Virtual Memory Simulator (C)", description: "A C simulator for address translation, page faults, and FIFO/LRU replacement.", section: 'Work', handler: () => { window.location.href = "/projects/VirtualMemorySimulator/"; } },
    
    { id: "project-/projects/WayLater/", title: "WayLater App", description: "Letters to your future self, with date-based delivery and a personal archive.", section: 'Work', handler: () => { window.location.href = "/projects/WayLater/"; } },
    
    { id: "project-/projects/WebCrawler/", title: "Web Crawler (Python)", description: "A focused Python crawler with a resumable frontier and trap-aware URL filtering.", section: 'Work', handler: () => { window.location.href = "/projects/WebCrawler/"; } },
    
    { id: "project-/projects/WriterCards/", title: "WriterCards App", description: "A prompt-based writing app with a personal history and expressive card designs.", section: 'Work', handler: () => { window.location.href = "/projects/WriterCards/"; } },
    
    { id: 'contact-email', title: 'Email Tongze', section: 'Connect', handler: () => { window.location.href = 'mailto:tongzemao@gmail.com'; } },
    { id: 'contact-linkedin', title: 'LinkedIn', section: 'Connect', handler: () => { window.location.href = 'https://www.linkedin.com/in/tongze-mao/'; } },
    { id: 'contact-appstore', title: 'App Store apps', section: 'Connect', handler: () => { window.location.href = 'https://apps.apple.com/us/developer/tongze-mao/id1801828453'; } },
    { id: 'theme-light', title: 'Use light theme', section: 'Appearance', handler: () => setThemeSetting('light') },
    { id: 'theme-dark', title: 'Use dark theme', section: 'Appearance', handler: () => setThemeSetting('dark') },
    { id: 'theme-system', title: 'Use system theme', section: 'Appearance', handler: () => setThemeSetting('system') }
  ];
  customElements.whenDefined('ninja-keys').then(() => {
    const search = document.querySelector('ninja-keys');
    if (search) search.data = items;
  });
})();
