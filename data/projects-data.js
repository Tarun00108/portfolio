/* ════════════════════════════════════════════════════════════════
   PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
   All projects live here. Case-study pages read from this store.
   Add new projects as new objects in this array.
   ════════════════════════════════════════════════════════════════ */

const PROJECTS = [
  {
    id: "happytask",
    name: "HappyTask",
    tagline: "Service booking platform · Android · Play Store",
    status: "Play Store",
    role: "Android Developer (i-Next Web Technology)",
    client: "HappyTask LLC · Las Vegas, USA",
    year: "2024 – Present",

    realLogo: "images/happytask/icon.webp",
    themeLogo: "custom-svg:target-booking", // bronze SVG mark for home/work cards

    screenshots: [
      { src: "images/happytask/shot01.png", caption: "HappyTask · screen 01" },
      { src: "images/happytask/shot02.png", caption: "HappyTask · screen 02" },
      { src: "images/happytask/shot03.png", caption: "HappyTask · screen 03" },
      { src: "images/happytask/shot04.png", caption: "HappyTask · screen 04" },
      { src: "images/happytask/shot05.png", caption: "HappyTask · screen 05" },
      { src: "images/happytask/shot06.png", caption: "HappyTask · screen 06" },
      { src: "images/happytask/shot07.png", caption: "HappyTask · screen 07" },
      { src: "images/happytask/shot08.png", caption: "HappyTask · screen 08" }
    ],

    overview: [
      "HappyTask connects clients with service providers — clients discover providers and request services, while providers manage their services, availability, bookings, and teams. It runs as a Las Vegas marketplace for hiring affordable help fast, with a full three-role experience: clients, service providers, and team members.",
      "I engineered the Android app end to end — from the booking flow and chat to the real-time notification system that keeps users informed at every step. The core engineering challenge was real-time delivery: instead of polling the server, a WebSocket notification system pushes updates instantly, cutting alert latency by 90% compared to polling.",
      "The app supports three related experiences — clients who find and hire providers, service providers who manage their business, and team members who work as part of a provider's team — with in-app messaging, notifications and calling, booking and work-order workflows, provider profiles with ratings and reviews, and Stripe-powered payment flows."
    ],

    metrics: [
      { value: "15+", label: "Service categories" },
      { value: "90%", label: "Faster notifications" },
      { value: "40%", label: "Faster booking completion" },
      { value: "3", label: "User roles (client, provider, team)" }
    ],

    techStack: {
      "Languages & UI": ["Kotlin", "Java", "Jetpack Compose", "Material Components", "AndroidX", "XML / ViewBinding"],
      "Architecture": ["MVVM", "Clean Architecture", "Repository Pattern", "Dagger Hilt"],
      "Networking & Async": ["Retrofit", "OkHttp", "WebSockets", "RxJava", "Kotlin Coroutines"],
      "Services": ["Firebase (Analytics · Crashlytics · Remote Config · Cloud Messaging)", "Stripe Android SDK", "Google Maps", "Deep Linking"]
    },

    features: [
      "Client experience — browse and search services, provider profiles and ratings, booking requests, work-order tracking, messaging and payments",
      "Provider experience — business profile, services, rates, service areas, availability, bookings, work orders, checklists, marketing, team management",
      "Team members — dedicated sign-up and account flow, assigned team work, team roster visibility",
      "Real-time WebSocket notifications — 90% lower latency than polling",
      "Deep-linking layer — 3rd-party navigation to specific screens with role-based authorization",
      "Stripe-powered payment flows and booking/work-order workflows"
    ],

    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.ht.happytask",
      website: "https://happytask.com/",
      github: null
    },

    appInfo: {
      package: "com.ht.happytask",
      version: "1.3.7",
      minSdk: "API 21 (Android 5.0)",
      targetSdk: "API 35",
      build: "Gradle 8.9 · AGP 8.6.1 · JDK 17 · Android SDK 36 · NDK 28.0.12433566"
    },

    order: 1,
    next: "indreampay"
  },

  {
    id: "indreampay",
    name: "IndreamPay",
    tagline: "P2P payment & wallet client · Android",
    status: "Payment Platform",
    role: "Android Developer",
    client: "IndreamPay · Android client for P2P payment & wallet platform",
    year: "2025",

    realLogo: null, // no Play Store listing — uses custom SVG mark on case study
    themeLogo: "custom-svg:wallet-pay",

    screenshots: [
      { src: "images/indreampay/Screenshot_UPI.png", caption: "UPI payment handoff" },
      { src: "images/indreampay/UPI_USDT.png", caption: "USDT wallet" },
      { src: "images/indreampay/UPI_ExchangeRate.png", caption: "Exchange rates" },
      { src: "images/indreampay/UPI_DailyRewards.png", caption: "Daily rewards & check-in" },
      { src: "images/indreampay/UPI_MyRewards.png", caption: "My rewards" },
      { src: "images/indreampay/UPI_Mine.png", caption: "My wallet / mine" },
      { src: "images/indreampay/UPI_TeamPage.png", caption: "Team & commission" }
    ],

    overview: [
      "IndreamPay (IDP) is an Android client for a peer-to-peer payment and wallet platform. It connects users to their IDP account, wallet, recharge/order, and payment workflows — and keeps them informed about transaction updates and processing status in real time.",
      "I built the Android client end to end across four product areas: account and identity (login/signup with OTP, password reset, TOTP, KYC, invite deep links), wallet/orders/payments (balances, recharge, transaction history, USDT deposit with QR, and UPI payment handoff to Google Pay, PhonePe and Paytm), rewards (daily check-in, lucky wheel, referrals, team/commission), and updates/monitoring (FCM push, WebSocket realtime with reconnect handling).",
      "Realtime is the engineering core: a WebSocket service publishes connection state and server events through Kotlin Flows, reconnects after eligible connection loss, and falls back to REST refresh. UPI handoff uses Android intents and installed-app discovery, treating payment-app results as flow input while the backend holds authoritative settlement status."
    ],

    metrics: [
      { value: "4", label: "Product areas (account, wallet, rewards, monitoring)" },
      { value: "3", label: "UPI apps integrated (GPay · PhonePe · Paytm)" },
      { value: "1.5.3", label: "App version" },
      { value: "8.0+", label: "Min Android (API 26)" }
    ],

    techStack: {
      "Languages & UI": ["Kotlin", "Jetpack Compose", "Material 3", "AndroidX Lifecycle / ViewModel / Navigation Compose"],
      "Architecture": ["MVVM (Compose → ViewModel → Repository → API/local)", "Hilt DI", "Repository pattern"],
      "Networking & Async": ["Retrofit", "OkHttp", "Gson", "WebSocket Service (Flows, reconnect, REST fallback)", "Kotlin Coroutines · StateFlow · SharedFlow"],
      "Storage & Services": ["Room", "DataStore Preferences", "WorkManager", "Firebase (FCM · Remote Config)", "Coil · ZXing · ML Kit · Media3"],
      "Integrations": ["UPI intent handoff (upi://pay)", "USDT wallet & QR deposit", "OTP · TOTP · KYC", "Invite deep links"]
    },

    features: [
      "Account & identity — login/signup with OTP, password reset, TOTP setup, profile and KYC screens, invite deep links",
      "Wallet & payments — balances, recharge/order flows, transaction history, payment assignments, USDT deposit with QR",
      "UPI handoff — creates/receives UPI payment URIs and launches installed UPI apps (Google Pay, PhonePe, Paytm tested)",
      "Rewards — daily check-in, lucky wheel, promotions, referrals, team/commission features",
      "Realtime — WebSocket events with reconnect handling and REST refresh fallback; FCM push notifications",
      "Monitoring — SMS/notification observation for payment status, payment evidence upload, backend verification"
    ],

    links: {
      playStore: null,
      website: null,
      github: null
    },

    appInfo: {
      package: "com.indreampay.p2p",
      version: "1.5.3",
      minSdk: "API 26 (Android 8.0)",
      compileSdk: "36",
      targetSdk: "36",
      build: "AGP · Gradle Kotlin DSL · KSP · JDK 11 bytecode · Compose + Hilt + Retrofit + Room"
    },

    order: 2,
    next: "gorillatrader"
  },

  {
    id: "gorillatrades",
    name: "GorillaTrades",
    tagline: "Trading platform companion client · Android",
    status: "Client App",
    role: "Android Developer",
    client: "GorillaTrades · trading & subscriber service",
    year: "2025",

    realLogo: "images/gorillatrades/icon.webp",
    themeLogo: "custom-svg:gorilla-trade",

    screenshots: [
      { src: "images/gorillatrades/shot1.webp", caption: "GorillaTrades · stock picks & portfolio search" },
      { src: "images/gorillatrades/shot2.webp", caption: "GorillaTrades · subscriber home" },
      { src: "images/gorillatrades/shot3.webp", caption: "GorillaTrades · Trading Post" },
      { src: "images/gorillatrades/shot4.webp", caption: "GorillaTrades · picks & recommendations" }
    ],

    overview: [
      "GorillaTrades Android is a native entry point and companion client for the GorillaTrades trading and subscriber service — a stock-picks platform founded in 1999 that has served investors, stockbrokers and fund managers for over 25 years. The app provides the shell: login, account and subscriber navigation, device features, notifications, and billing — while the trading and educational content is served by GorillaTrades web pages inside Android WebViews.",
      "The project is primarily a WebView-integrated client: a central `WpPages` activity configures the WebView, loads pages with URLs, titles, zoom and JavaScript options, handles in-WebView navigation, and returns users to the right native screen. This lets content updates live on the website while Android-side navigation and compatibility behavior live in the app.",
      "The platform's proprietary technical screening scans the market for stocks showing strong momentum characteristics, laying out suggested stop-loss levels and profit targets for each pick. The app gives subscribers instant access to the Gorilla's stock picks, options picks and newsletters — with a portfolio search that filters recommendations by personal criteria, one-step subscription sign-up, biometric sign-in, FCM notifications, and Google Play Billing."
    ],

    metrics: [
      { value: "50K+", label: "Play Store downloads" },
      { value: "4.4★", label: "Rating (204 reviews)" },
      { value: "25+ yrs", label: "Gorilla Trades service history" },
      { value: "WebView", label: "Integrated content architecture" }
    ],

    techStack: {
      "Languages & UI": ["Java", "Android Views", "Data Binding", "Android WebView", "Material Components", "AndroidX"],
      "Architecture": ["WebView-integrated client (WpPages central activity)", "Native menu → WebView page routing", "URL/page-specific JavaScript adaptation"],
      "Networking": ["OkHttp"],
      "Services": ["Firebase Analytics", "Firebase Cloud Messaging", "Google Play Billing (subscriptions)", "AndroidX Biometric (fingerprint sign-in)"]
    },

    features: [
      "Sign in and password recovery with account services",
      "Subscriber home and account management",
      "Trading Post, False Breakouts, Safari Guide and tutorial navigation",
      "Member & educational pages rendered in WebViews (picks, portfolios, transaction history, strategies)",
      "Optional fingerprint/biometric sign-in",
      "Firebase Cloud Messaging push notifications",
      "Google Play Billing subscription support"
    ],

    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.gorillatrades.gorillatrades",
      website: "https://www.gorillatrades.com/",
      github: null
    },

    appInfo: {
      package: "com.gorillatrades.gorillatrades",
      version: "—",
      minSdk: "API 23 (Android 6.0)",
      compileSdk: "36",
      targetSdk: "36",
      build: "AGP 8.1.4 · JDK 17 · Android SDK 36"
    },

    order: 3,
    next: "tutorlock"
  },

  {
    id: "tutorlock",
    name: "TutorLock",
    tagline: "Parental control & educational app locker · Android · Play Store",
    status: "Play Store",
    role: "Android Developer",
    client: "TutorLock · parental control & homeschooling",
    year: "2025",

    realLogo: "images/tutorlock/icon.webp",
    themeLogo: "custom-svg:tutor-lock",

    screenshots: [
      { src: "images/tutorlock/shot1.webp", caption: "TutorLock · parental control home" },
      { src: "images/tutorlock/shot2.webp", caption: "TutorLock · app lock & quiz unlock" },
      { src: "images/tutorlock/shot3.webp", caption: "TutorLock · question sets by subject" },
      { src: "images/tutorlock/shot4.webp", caption: "TutorLock · child experience" }
    ],

    overview: [
      "TutorLock is an Android app for parent-managed screen-time and learning workflows. Parents manage child profiles, choose installed apps to restrict, and create question sets that children answer to regain access — turning screentime into a productive learning experience.",
      "I built the app end to end across its core flows: parent sign-in and child registration with PIN setup, app-restriction selection, and the child lock experience driven by a special-use foreground service that inspects the foreground package and shows a lock dialog when a configured app is opened.",
      "The learning layer lets parents create question sets by subject, topic and difficulty (English, Math, Science, Social Studies), with a teacher/admin question-management experience, Firebase-backed data, and Google Play Billing subscription screens."
    ],

    metrics: [
      { value: "10K+", label: "Play Store downloads" },
      { value: "3.9★", label: "Rating (37 reviews)" },
      { value: "4", label: "Core learning subjects" },
      { value: "3", label: "Roles (parent · child · teacher)" }
    ],

    techStack: {
      "Languages & UI": ["Kotlin", "Android Views", "XML layouts", "Data Binding", "View Binding", "Material Components"],
      "Architecture": ["Activity/Fragment + ViewModels", "LiveData", "Retrofit repository/helper layer", "XML/View-based UI"],
      "Firebase": ["Firebase Auth", "Cloud Firestore", "Realtime Database", "Storage", "Crashlytics", "Analytics", "Cloud Messaging"],
      "Services": ["Foreground service (app monitoring)", "Usage-access & overlay lock", "Google Play Billing", "Boot/restart receiver"]
    },

    features: [
      "Parent account & household management — sign-in, child registration, profiles, PIN setup/change",
      "App restrictions — select installed apps to lock via foreground service, usage-access permission and overlay lock",
      "Learning questions — create question sets by subject/topic/difficulty; children answer to unlock apps",
      "Teacher/admin tools — separate sign-in and question creation/listing screens",
      "Subscriptions — paywall UI and Google Play Billing integration",
      "Notifications & uploads — Firebase messaging, Firebase Storage, image/file helpers"
    ],

    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.mobile.funforfaq",
      website: null,
      github: null
    },

    appInfo: {
      package: "com.mobile.funforfaq",
      version: "1.31.44 (version code 96)",
      minSdk: "API 24 (Android 7.0)",
      compileSdk: "36",
      targetSdk: "36",
      build: "AGP 8.5.1 · Kotlin 2.1.0 · JDK 17 · R8 shrinking"
    },

    order: 4,
    next: "unisealcr"
  },

  {
    id: "unisealcr",
    name: "UnisealCR",
    tagline: "Product scanner & AI assistant · Android",
    status: "Product App",
    role: "Android Developer",
    client: "UnisealCR · barcode/QR product intelligence",
    year: "2025",

    realLogo: null,
    themeLogo: "custom-svg:scan-seal",

    screenshots: [
      { src: "images/unisealcr/UnisealCr_Home.png", caption: "UnisealCR · home" },
      { src: "images/unisealcr/UnisealCr_Scanner.png", caption: "UnisealCR · barcode & QR scanner" },
      { src: "images/unisealcr/UnisealCr_page.png", caption: "UnisealCR · product & ingredient detail" },
      { src: "images/unisealcr/UnisealCr_Setting.png", caption: "UnisealCR · settings & scan history" }
    ],

    overview: [
      "UnisealCR is an Android application for scanning product barcodes and QR codes, reviewing product and ingredient information, managing scan history and documents, and interacting with a voice and chat assistant. It also includes accessibility and support workflows, product and price comparison features, and a signers registry screen.",
      "I built the app end to end around its scanning core: ZXing combined with Google ML Kit reads supported barcodes and QR codes with the device camera, feeding product detail, ingredient/allergen review, product lookup and comparison screens — plus price comparison workflows backed by configured search providers.",
      "Beyond scanning, the app offers an AI chat and real-time voice assistant (with microphone foreground services), scan history and saved items, document/certificate screens with PDF viewing and import from other apps, accessibility highlighting, and Firebase Authentication with Google Sign-In — with a signature-guarded support bridge for a trusted companion app."
    ],

    metrics: [
      { value: "2", label: "Scanning engines (ZXing + ML Kit)" },
      { value: "AI", label: "Chat & real-time voice assistant" },
      { value: "7", label: "Permission-sensitive capabilities" },
      { value: "7.0+", label: "Min Android (API 24)" }
    ],

    techStack: {
      "Languages & UI": ["Kotlin", "Android Views", "XML layouts", "Fragments", "ViewBinding", "AndroidX Navigation Component + Safe Args"],
      "Architecture": ["ViewModels", "Repository pattern", "Hilt DI", "Lifecycle + Coroutines"],
      "Scanning & AI": ["ZXing", "Google ML Kit barcode scanning", "AI chat", "Vision/camera entry points"],
      "Networking & Storage": ["Retrofit", "Gson", "OkHttp", "AndroidX Security Crypto", "DataStore Preferences", "Glide"],
      "Services": ["Firebase Authentication", "Google Sign-In", "PDF/image import", "Signature-guarded support bridge"]
    },

    features: [
      "Scan products and codes — camera-based barcode & QR reading via ZXing + ML Kit",
      "Review product information — product detail, ingredient/allergen workflows, lookup and comparison",
      "AI assistant — chat, vision/camera entry points, real-time voice assistant",
      "Price comparison — product lookup backed by configured search providers",
      "Scan history & documents — history, saved items, settings, PDF viewing/import from other apps",
      "Accessibility & support — opt-in highlighting, signature-guarded companion bridge",
      "Authentication — Firebase Authentication + Google Sign-In, deep links (unisealcr.info)"
    ],

    links: {
      playStore: null,
      website: null,
      github: null
    },

    appInfo: {
      package: "com.avir.unisealcr",
      version: "—",
      minSdk: "API 24 (Android 7.0)",
      compileSdk: "36",
      targetSdk: "36",
      build: "ViewBinding · Gradle version catalog · Java 11 bytecode"
    },

    order: 5,
    next: "baoui"
  },

  {
    id: "baoui",
    name: "BaOui",
    tagline: "Offline-first language learning · Android · Play Store",
    status: "Play Store",
    role: "Android Developer",
    client: "BaOui · language learning",
    year: "2024",

    realLogo: "images/baoui/icon.webp",
    themeLogo: "custom-svg:language-globe",

    screenshots: [
      { src: "images/baoui/shot1.webp", caption: "BaOui · pick your language and level" },
      { src: "images/baoui/shot2.webp", caption: "BaOui · vocabulary exercises with audio" },
      { src: "images/baoui/shot3.webp", caption: "BaOui · daily practice & progress" },
      { src: "images/baoui/shot4.webp", caption: "BaOui · matching exercises" },
      { src: "images/baoui/shot5.webp", caption: "BaOui · everyday conversations" },
      { src: "images/baoui/shot6.webp", caption: "BaOui · review with Guess, Write, Listen" }
    ],

    overview: [
      "BaOui teaches essential words and phrases across 30+ languages through simple, structured exercises. The core requirement was reliability: users should be able to practice instantly — on a plane, in a weak-signal café — without waiting for the network.",
      "The solution is an offline-first architecture: the full phrasebook is stored locally in a Room database, so every screen loads instantly from disk, while Firebase handles real-time sync in the background and keeps progress consistent across devices.",
      "I optimized the data pipeline end to end, cutting data latency by 60%, and integrated Google Play Billing for the premium tier — a complete monetization loop inside the app."
    ],

    metrics: [
      { value: "4,500+", label: "Phrases & words" },
      { value: "30+", label: "Languages" },
      { value: "60%", label: "Lower data latency" },
      { value: "1K+", label: "Downloads" }
    ],

    techStack: {
      "Architecture": ["MVVM", "Clean Architecture", "Repository Pattern", "Dagger Hilt"],
      "Languages & UI": ["Kotlin", "Jetpack Compose", "ViewModel / LiveData", "Coroutines & Flow"],
      "Storage & Services": ["Room (SQLite)", "Firebase Firestore", "Google Play Billing", "Offline sync"]
    },

    features: [
      "Offline-first phrasebook — full curriculum stored in Room for instant access",
      "30+ languages — structured vocabulary, audio, and everyday conversation practice",
      "Real-time sync — Firebase keeps progress consistent across devices",
      "Exercise types — matching, guess, write, listen review modes",
      "Premium tier — Google Play Billing in-app purchases",
      "Daily practice & progress tracking — engagement-driven learning loop"
    ],

    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.baoui.android",
      website: null,
      github: null
    },

    appInfo: {
      package: "com.baoui.android",
      version: "—",
      minSdk: "API 24 (Android 7.0)",
      compileSdk: "—",
      targetSdk: "—",
      build: "Jetpack Compose · MVVM · Room + Firebase"
    },

    order: 6,
    next: "alarmmanager"
  },

  {
    id: "alarmmanager",
    name: "AlarmManager",
    tagline: "Background-first alarm app · Android · Open Source",
    status: "Open Source",
    role: "Android Developer",
    client: "Open-source · GitHub",
    year: "2024",

    realLogo: null,
    themeLogo: "custom-svg:alarm-clock",

    screenshots: [],

    overview: [
      "The hardest problem in alarm apps isn't the clock — it's persistence. Standard alarms die when the app is killed or the device reboots. AlarmManager solves this with a background-first architecture: a BootCompletedReceiver and WorkManager read the alarm schedule from the Room database after every reboot and re-schedule every active alarm automatically.",
      "Alarms trigger exactly on time through a ForegroundService that plays media and shows notifications, so the Android OS can't kill the process mid-ring. Full-screen intent notifications wake the device screen and offer actionable dismiss controls.",
      "Permission handling is tailored per Android version — SCHEDULE_EXACT_ALARM on Android 12, POST_NOTIFICATIONS on 13, and FOREGROUND_SERVICE_SPECIAL_USE on 14 — with graceful, guided runtime requests and a clean empty state. A modular, testable codebase with Dagger Hilt dependency injection throughout."
    ],

    metrics: [
      { value: "100%", label: "Reboot persistence" },
      { value: "12–14", label: "Android versions supported" },
      { value: "✦", label: "Open source · MIT-ready" },
      { value: "0", label: "Missed alarms after kill" }
    ],

    techStack: {
      "Architecture": ["MVVM", "Repository Pattern", "Dagger Hilt"],
      "Languages & UI": ["Kotlin", "XML + ViewBinding", "Material3", "Coroutines & LiveData"],
      "Services": ["WorkManager", "BootCompletedReceiver", "ForegroundService", "Full-screen intent notifications"],
      "Storage": ["Room (SQLite)"]
    },

    features: [
      "Exact alarm scheduling — alarms fire precisely on time via ForegroundService",
      "Reboot persistence — BootCompletedReceiver + WorkManager re-schedule after every reboot",
      "Survives app kill — media + notification foreground service keeps the process alive",
      "Full-screen intent notifications — wake the device with actionable dismiss controls",
      "Per-version permission handling — SCHEDULE_EXACT_ALARM (12), POST_NOTIFICATIONS (13), FOREGROUND_SERVICE_SPECIAL_USE (14)",
      "Dagger Hilt DI — modular, testable, clean architecture"
    ],

    links: {
      playStore: null,
      website: null,
      github: "https://github.com/Tarun00108/AlarmManager"
    },

    appInfo: {
      package: "com.tarun.alarmmanager",
      version: "—",
      minSdk: "API 24 (Android 7.0)",
      compileSdk: "—",
      targetSdk: "—",
      build: "Kotlin · XML + ViewBinding · MVVM · Dagger Hilt"
    },

    order: 7,
    next: "happytask"
  }
];

if (typeof module !== "undefined" && module.exports) module.exports = PROJECTS;
else window.PROJECTS = PROJECTS;
