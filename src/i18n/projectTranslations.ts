import type { Project } from "@/data/projects";

type ProjectCopy = Partial<
    Pick<
        Project,
        | "title"
        | "category"
        | "tagline"
        | "description"
        | "role"
        | "scope"
        | "problem"
        | "solution"
        | "technologies"
        | "features"
        | "architecture"
        | "engineeringDecisions"
        | "challenges"
    >
> & {
    caseStudy?: {
        context?: string;
        workflow?: string[];
        highlights?: string[];
        formArchitecture?: {
            summary?: string;
            layers: { title: string; description: string }[];
            capabilities: string[];
        };
    };
};

const fa: Record<string, ProjectCopy> = {
    neco: {
        category: "مدیریت پروژه و فرآیند سازمانی",
        tagline: "اپلیکیشن Client برای گردش‌کارهای پیچیده پروژه‌های صنعتی",
        description:
            "پلتفرمی سازمانی که سازمان‌های صنعتی با آن پروژه‌های پیچیده‌شان را روزمره اداره می‌کنند — برنامه‌های سلسله‌مراتبی، وظایف، تأییدها، فرم‌های پویا، جلسات و همه‌ی گردش‌کارهای عملیاتی بین این‌ها.",
        role:
            "من توسعه‌دهنده‌ی فرانت‌اند اپلیکیشن Neco Client هستم: می‌سازمش، تکاملش می‌دهم، نگهش می‌دارم و به پروداکشن استقرارش می‌دهم.",
        scope:
            "اپلیکیشن Client جایی است که کار واقعاً انجام می‌شود: طراحی برنامه‌ها، مدیریت وظایف و مسائل، تکمیل فرم‌های پویا، بررسی‌های مبتنی بر گردش‌کار، جلسات و نامه‌ها، کار با برد Kanban، کاویدن در داده‌ها و این اواخر استفاده از قابلیت‌های کمکی AI.",
        problem:
            "پروژه‌های صنعتی به شکل خیلی ساختارمند پیچیده هستند: درخت برنامه‌های وزن‌دار، تأییدهای چندمرحله‌ای، فرم‌هایی که فیلدهایشان از پروژه‌ای به پروژه‌ی دیگر فرق می‌کند و داده‌هایی که یک جدول ساده را زمین می‌زنند. اپلیکیشن Client باید همه‌ی این‌ها را برای آدم‌های واقعی قابل استفاده می‌کرد.",
        solution:
            "یک فرانت‌اند ساختاریافته با React که برای استفاده‌ی مجدد ساخته شده: موتور فرم مبتنی بر metadata، لایه‌ی Repository که ارتباط با API را یک‌جا جمع می‌کند، جداول server-side برای داده‌های سنگین، stateای که از گردش‌کار بک‌اند پیروی می‌کند نه اینکه با آن درگیر شود، و تعاملات یکپارچه AI.",
        caseStudy: {
            context:
                "Neco یک پروژه‌ی صنعتی را از روز تعریفش دنبال می‌کند — برنامه‌ریزی، ساختار برنامه، اجرا، تأییدها، کارهای روزمره — تا وقتی کار تمام شود.",
            workflow: [
                "تعریف پروژه‌ها و برنامه‌ها",
                "طراحی ساختار سلسله‌مراتبی برنامه و تعیین وزن‌ها",
                "انتقال برنامه‌ها به مرحله اجرا",
                "ایجاد مسئله، وظیفه، جلسه، نامه و فرم",
                "تعیین گردش‌کار و افراد مسئول",
                "تکمیل و اعتبارسنجی فرم‌های پویا",
                "بررسی، تأیید، رد یا درخواست اصلاح",
                "ارجاع، تخصیص مجدد یا ایجاد پیگیری",
                "پایش اجرا از طریق جدول‌ها، Kanban، تقویم و سایر رابط‌های عملیاتی",
            ],
            highlights: [
                "توسعه فرانت‌اند اپلیکیشن Client و تحویل پروداکشن",
                "مهاجرت Vue.js به React با Vite",
                "Form Generator سازمانی مبتنی بر metadata",
                "لایه ارتباطی API مبتنی بر Repository",
                "AG Grid با عملیات server-side",
                "تجربه جستجو و فیلتر پیشرفته",
                "Program Designer",
                "رابط‌های task و form آگاه از workflow",
                "Kanban مبتنی بر منطق کسب‌وکار",
                "عملیات فرم مبتنی بر AI",
            ],
            formArchitecture: {
                summary:
                    "زیرساخت فرم مبتنی بر metadata که در سراسر Client برای نمایش فرم‌های پویا و حفظ هماهنگی تعریف فیلد، وضعیت entity، اعتبارسنجی و رفتار UI در چرخه عمر فرم استفاده می‌شود.",
                layers: [
                    { title: "تعریف فرم", description: "ساختار و metadata فرم و فیلدهای آن را تعریف می‌کند." },
                    { title: "EntityField", description: "metadata مربوط به هر فیلد را برای تعیین نحوه نمایش و رفتار در اختیار Client قرار می‌دهد." },
                    { title: "EntityValue", description: "تعریف فیلد را به مقدار واقعی entity یا نمونه فرم فعلی متصل می‌کند." },
                    { title: "نمایش پویا", description: "فرانت‌اند بر اساس metadata فیلد و context فعلی، کنترل و تنظیمات مناسب را انتخاب می‌کند." },
                    { title: "اعتبارسنجی و وضعیت", description: "قوانینی مانند required، read-only و سایر محدودیت‌های وضعیت و اعتبارسنجی به‌صورت یکپارچه اعمال می‌شوند." },
                    { title: "Submit و اتصال API", description: "وضعیت فرم اعتبارسنجی شده و از طریق لایه Repository و Service به APIهای بک‌اند ارسال می‌شود." },
                ],
                capabilities: [
                    "نمایش فیلد مبتنی بر metadata",
                    "اعمال فیلدهای اجباری",
                    "اعمال وضعیت فقط‌خواندنی",
                    "اعتبارسنجی وابسته به context",
                    "انتخاب پویا نوع کنترل",
                    "مدیریت field/value مبتنی بر entity",
                    "زیرساخت فرم قابل استفاده مجدد",
                    "اتصال API مبتنی بر Repository",
                ],
            },
        },
        technologies: ["React","Vue.js","TypeScript","Vite","Mantine","AG Grid","REST API","یکپارچه‌سازی AI","Localization"],
        features: ["Program Designer","مدیریت وظیفه و پیگیری","مدیریت مسئله","فرم‌های مبتنی بر Workflow","Form Generator سفارشی","فرم‌های پویا","عملیات فرم","تقویم","نامه‌ها","جلسات","Kanban","جستجو و فیلتر پیشرفته","عملیات مبتنی بر AI","Localization"],
        architecture: ["React + Vite Client Application","Repository Pattern","Service Layer","معماری فرم مبتنی بر Metadata","معماری کامپوننت قابل استفاده مجدد","عملیات داده Server-side","UI State آگاه از Workflow"],
        engineeringDecisions: ["پیشنهاد و هدایت مهاجرت Vue.js به React","انتخاب Vite برای build و development","طراحی Form Generator قابل استفاده مجدد و metadata-driven","پیاده‌سازی لایه ارتباطی API مبتنی بر Repository","پیاده‌سازی عملیات server-side در AG Grid","ساخت abstractionهای قابل استفاده مجدد برای کنترل‌های تکراری","پیاده‌سازی rendering آگاه از workflow بر اساس metadata وظیفه از بک‌اند","یکپارچه‌سازی تعاملات AI در عملیات فرم"],
        challenges: ["نمایش گردش‌کارهای پیچیده کسب‌وکار در Client","قابل استفاده مجدد نگه داشتن فرم‌های پویا با پشتیبانی از state و validationهای مختلف","مدیریت جدول‌های سازمانی بزرگ و داده‌محور","حفظ یکپارچگی میان ماژول‌های متعدد کسب‌وکار","مدیریت UI State بر اساس metadata گردش‌کار از بک‌اند"],
    },
    pomodoro: {
        category: "محصول فول‌استک",
        tagline: "یک فضای بهره‌وری فول‌استک برای جلسات کاری متمرکز",
        description:
            "اپلیکیشنی برای بهره‌وری که حول یک ایده‌ی ساده ساخته شده: جلسات کاری متمرکز. یک task انتخاب کن، تایمر را بزن، واقعاً تمرکز کن — و رشد کردن streak و آمارهات را ببین.",
        role:
            "کل محصول را خودم طراحی و پیاده‌سازی کرده‌ام: فرانت‌اند Next.js، بک‌اند NestJS، دیتابیس، احراز هویت و استقرار.",
        scope:
            "هر چیزی که یک جلسه‌ی تمرکز لازم دارد: taskها، پروفایل‌های focus قابل تنظیم، تایمری که بعد از refresh هم می‌ماند، آمار روزانه و هفتگی و یک حساب امن پشت همه‌ی این‌ها.",
        problem:
            "هم ابزاری می‌خواستم که با روش کار خودم جور دربیاید، هم محیطی جدی برای تمرین احراز هویت، امنیت، persistence و state management — درست و حسابدار، نه به سبک آموزش‌های آنلاین.",
        solution:
            "یک فرانت‌اند Next.js که با REST API روی NestJS و PostgreSQL حرف می‌زند. تایمر بعد از refresh هم درست کار می‌کند، task و sessionها فقط مال خودت هستند، احراز هویت با cookieهای httpOnly و ورود با Google و GitHub انجام می‌شود و 2FA با هر اپلیکیشن Authenticator کار می‌کند.",
        caseStudy: {
            context:
                "کار از یک تایمر Pomodoro درست و حسابدار شروع می‌شود و مسیر پروژه، تبدیل شدن به یک workspace برای کار متمرکز و پایش بهره‌وری است.",
            workflow: [
                "ساخت حساب یا ورود با email/password، Google یا GitHub",
                "انتخاب یا تنظیم پروفایل focus",
                "ساخت و انتخاب task برای جلسه تمرکز",
                "شروع یک جلسه Pomodoro پایدار",
                "توقف موقت، ادامه، reset یا بازیابی جلسه پس از refresh",
                "ثبت جلسات تکمیل‌شده برای کاربر و task مربوطه",
                "پایش آمار روزانه و هفتگی و streak",
                "بررسی تحلیل‌های بهره‌وری بر اساس پروفایل",
            ],
            highlights: [
                "پیاده‌سازی end-to-end فول‌استک",
                "فرانت‌اند Next.js با React و TypeScript",
                "REST API با NestJS",
                "Persistence با PostgreSQL و TypeORM",
                "احراز هویت email/password",
                "Google و GitHub OAuth",
                "JWT در cookieهای httpOnly",
                "احراز هویت دومرحله‌ای مبتنی بر TOTP",
                "تایمر Pomodoro پایدار و مقاوم در برابر refresh",
                "ذخیره idempotent جلسات focus",
                "پروفایل‌های focus قابل تنظیم",
                "تحلیل بهره‌وری روزانه و هفتگی",
                "تست خودکار بک‌اند",
            ],
        },
        features: ["Pomodoro Focus Timer","مدیریت Task","Focus Profiles","پروفایل‌های Classic / Quick Focus / Deep Work","پروفایل سفارشی","آمار روزانه","آمار هفتگی","Focus Streaks","بهترین ساعت تمرکز","تحلیل بر اساس پروفایل","احراز هویت Email / Password","Google OAuth","GitHub OAuth","احراز هویت دومرحله‌ای","پشتیبانی از Authenticator App","بازیابی Session پایدار","رابط انگلیسی / فارسی","پشتیبانی RTL / LTR","تم روشن / تاریک"],
        architecture: ["Frontend اختصاصی Next.js","Backend اختصاصی NestJS","REST API Architecture","PostgreSQL + TypeORM","ساختار ماژولار NestJS","JWT Authentication مبتنی بر Cookie","استراتژی‌های Google / GitHub OAuth","TOTP Two-Factor Authentication","ماشین حالت تایمر Client-side پایدار","Versioned Database Migrations","محیط توسعه PostgreSQL با Docker"],
        engineeringDecisions: ["جدا کردن frontend و backend در repositoryهای مستقل","استفاده از cookieهای امن httpOnly برای tokenهای احراز هویت","نگه نداشتن مدیریت JWT در state فرانت‌اند","پیاده‌سازی challenge کوتاه‌مدت 2FA پیش از صدور session نهایی","ذخیره timestamp مطلق پایان تایمر برای مقاومت در برابر refresh","استفاده از session identifier پایدار برای idempotent بودن تکمیل session","ثبت snapshot غیرقابل تغییر از focus profile هنگام ذخیره session","محدود کردن task، session و profile به کاربر احراز‌شده","غیرفعال کردن schema synchronization در TypeORM و استفاده از migrationهای نسخه‌دار","افزودن تست خودکار backend با Jest و Supertest"],
        challenges: ["دقیق و قابل بازیابی نگه داشتن تایمر پس از refresh و قطع شدن session مرورگر","طراحی جریان امن احراز هویت با password، OAuth و 2FA","جلوگیری از ذخیره تکراری هنگام retry درخواست تکمیل session","حفظ مرز مالکیت کاربر برای taskها، profileها و sessionها","پشتیبانی از ریتم‌های focus قابل تنظیم بدون تغییر profile در session فعال"],
    },
    ketabdaneh: {
        category: "فول‌استک / سیستم‌ها",
        tagline: "سیستم مدیریت عملیات شعبه",
        description:
            "سیستمی که برای شعبه‌ی واقعیِ یک سازمان واقعی می‌سازم: افراد، رویدادها، تخصیص‌ها و زمان‌بندی — هر چیزی که مدیر باید یک‌جا ببیند.",
        role:
            "تمام بخش‌هایش را خودم طراحی و می‌سازم: فرانت‌اند Next.js، بک‌اند FastAPI، دیتابیس، سرویس‌های پس‌زمینه و stack استقراری که کارش را ادامه می‌دهد.",
        scope:
            "هسته‌ی فعلی: افراد، رویدادها، تخصیص‌ها، زمان‌بندی هفتگی، احراز هویت و کنترل دسترسی مبتنی بر نقش، و یک نمای یکپارچه برای مدیر. ماژول‌های عملیاتی دیگر هم در راهند.",
        problem:
            "مدیریت یک شعبه بیشترش پیگیری است: چه کسی مسئول چه چیزی است، آیا رویداد پوشش داده می‌شود، چه کسی چه کاری را انجام داد. دارم سیستمی می‌سازم که مدیر با باز کردن یک داشبورد، وضعیت واقعی عملیات را ببیند — حتی وقتی اصلاً آنجا نیست.",
        solution:
            "یک Modular Monolith که افراد، رویدادها، تخصیص‌ها و زمان‌بندی را پشت فرانت‌اند Next.js و API با FastAPI یک‌جا نگه می‌دارد — با PostgreSQL، اعلان‌های پس‌زمینه، health check، بکاپ‌گیری و استقراری که سطح عمومی را کوچک و داخلی‌ها را خصوصی نگه می‌دارد.",
        caseStudy: {
            context:
                "Ketabdaneh عملیات روزمره‌ی یک شعبه را مدیریت می‌کند. MVP فعلی عمداً ساده است: رویداد بساز، به هر رویداد مسئول تخصیص بده، هفته را در تقویم نشان بده و به مدیر یک نمای یکپارچه بده.",
            workflow: ["ایجاد رویداد","زمان‌بندی رویداد","تخصیص یک یا چند نفر به مسئولیت‌های رویداد","نگه داشتن تخصیص‌ها در وضعیت انتظار تأیید","نمایش رویدادهای برنامه‌ریزی‌شده در تقویم هفتگی","ارائه نمای یکپارچه از افراد، رویدادها و تخصیص‌ها به مدیر"],
            highlights: ["پیاده‌سازی end-to-end فول‌استک","فرانت‌اند Next.js + TypeScript","بک‌اند FastAPI + Python","معماری Modular Monolith","Persistence با PostgreSQL و SQLAlchemy","Migrationهای دیتابیس با Alembic","JWT Authentication با RBAC سمت سرور","لایه typed برای ارتباط API فرانت‌اند","Workflow رویداد و تخصیص","زمان‌بندی در تقویم هفتگی","ارسال اعلان پس‌زمینه با Redis","Providerهای اعلان Telegram و Bale","Health Check و Metrics سازگار با Prometheus","معماری استقرار Docker + Caddy","ابزار Backup و Restore","CI/CD و Security Automation","رابط انگلیسی / فارسی با پشتیبانی RTL/LTR"],
        },
        features: ["احراز هویت","کنترل دسترسی مبتنی بر نقش","مدیریت افراد","نقش‌های افراد","مدیریت رویداد","تخصیص رویداد","وضعیت تأیید تخصیص","تقویم هفتگی","داشبورد مدیر","زیرساخت اعلان","Provider تلگرام","Provider بله","Background Job Worker","Health Checks","Metrics","Backup & Restore","رابط انگلیسی / فارسی","RTL / LTR","تم روشن / تاریک"],
        architecture: ["Frontend با Next.js + TypeScript","Backend با FastAPI + Python","Modular Monolith","REST / HTTP JSON Boundary","PostgreSQL + SQLAlchemy","Alembic Versioned Migrations","Redis + ARQ Background Worker","لایه Notification مستقل از Provider","Caddy Reverse Proxy","Dockerized Deployment Stack","سطوح داخلی Database، Redis، API و Metrics"],
        engineeringDecisions: ["انتخاب Modular Monolith به‌جای microservices برای تناسب پیچیدگی عملیاتی با یک سیستم تک‌شعبه‌ای","قرار دادن business rule، authorization و state transition در backend به‌عنوان source of truth","جدا کردن frontend و backend با یک مرز typed HTTP/JSON","مرکزی کردن ارتباط API فرانت‌اند در یک client مشترک و moduleهای domain-specific","استفاده از JWT Bearer و RBAC سمت سرور به‌جای اعتماد به role در client","طراحی notification پشت abstraction برای قابل تعویض بودن Telegram و Bale","انتقال notification delivery به worker مبتنی بر Redis با retry محدود و exponential backoff","افزودن readiness و liveness check مستقل از authentication","داخلی نگه داشتن Prometheus metrics در شبکه Docker","قرار دادن Caddy به‌عنوان تنها سرویس public و داخلی نگه داشتن سرویس‌های application و data","افزودن ابزار backup و restore و تمرین restore روی دیتابیس موقت","افزودن CI برای backend، frontend، Docker و security","اعمال fail-closed configuration برای secrets، CORS، database و Redis"],
        challenges: ["مدل‌سازی domain عملیاتی در حالی که بخشی از business ruleها هنوز در حال کشف هستند","متمرکز نگه داشتن authorization و state transitionها در backend","مدل‌سازی event assignment به‌عنوان مفهومی مستقل از نقش سازمانی دائمی فرد","ساخت notification infrastructure بدون وابستگی requestهای کسب‌وکار به providerهای شبکه","طراحی deployment با جداسازی روشن سطوح public و internal","پشتیبانی از رابط فارسی / انگلیسی و رفتار RTL / LTR"],
    },
    "ketabdaneh-form": {
        title: "اپلیکیشن ثبت مخاطبان کتابدانه",
        category: "فول‌استک / دسکتاپ (آفلاین‌محور)",
        tagline: "اپلیکیشن فارسی (RTL) و آفلاین‌محور ثبت مخاطبان برای وب و دسکتاپ ویندوز با همگام‌سازی Google Sheets",
        description:
            "یک اپلیکیشن آفلاین‌محور برای ثبت و مدیریت مخاطبان کتابدانه که هم به‌صورت وب‌اپ و هم به‌صورت نرم‌افزار دسکتاپ ویندوز (Tauri 2) عرضه می‌شود. کاربران می‌توانند بدون اینترنت مخاطبان را ثبت، ویرایش، جستجو و خروجی اکسل بگیرند و سپس رکوردهای صف‌شده را از طریق یک sidecar محلی FastAPI با احراز هویت Google OAuth 2.0 به Google Sheets همگام کنند.",
        role:
            "طراحی و پیاده‌سازی کل سیستم به‌صورت end-to-end: فرانت‌اند وب و دسکتاپ با React 19 + Tauri 2، موتور همگام‌سازی آفلاین‌محور با IndexedDB، سرویس FastAPI بسته‌بندی‌شده با PyInstaller، اتصال Google OAuth 2.0 / Sheets و ساخت نصب‌کننده‌های ویندوزی NSIS/MSI.",
        scope:
            "عملیات کامل CRUD مخاطبان با جستجو و فیلتر، ذخیره‌سازی آفلاین و صف همگام‌سازی مبتنی بر Dexie، تشخیص و حل صریح تعارض با وضعیت سرور، خروجی اکسل (.xlsx) راست‌به‌چپ با حفظ رشته‌ای شماره تلفن، تنظیمات اتصال حساب گوگل و مدیریت خودکار چرخه حیات sidecar دسکتاپ.",
        problem:
            "تیم کتابدانه به ابزاری قابل اعتماد، فارسی و RTL نیاز داشت که روی سیستم‌های ویندوزی حتی در نبود اینترنت یا با اینترنت ناپایدار کار کند — بدون از دست رفتن اطلاعات محلی، بدون حذف صفر ابتدای شماره تلفن‌ها و بدون قرار دادن کلیدهای محرمانه گوگل در کد فرانت‌اند یا فایل اجرایی دسکتاپ.",
        solution:
            "فرانت‌اند آفلاین‌محور با React 19، TypeScript و Mantine بسته‌بندی‌شده با Tauri 2 که مخاطبان، صف همگام‌سازی پایدار و اسنپ‌شات حضور در سرور را در IndexedDB (Dexie) نگه می‌دارد و به یک sidecar محلی FastAPI متصل است تا Google OAuth 2.0 و همگام‌سازی idempotent با Google Sheets را مدیریت کند.",
        caseStudy: {
            context:
                "اپلیکیشن ثبت مخاطبان کتابدانه داده کسب‌وکار محلی را از metadata همگام‌سازی جدا نگه می‌دارد تا کاربران بدون وقفه به‌صورت آفلاین کار کنند و همه‌ی تغییرات صف‌شده پس از برقراری ارتباط با اطمینان همگام شوند.",
            workflow: [
                "ثبت، ویرایش، جستجو یا حذف مخاطبان در رابط فارسی RTL با اعتبارسنجی Zod و React Hook Form",
                "ذخیره‌ی فوری رکوردها در IndexedDB (Dexie) به‌صورت رشته برای حفظ صفر ابتدای شماره تلفن، مستقل از وضعیت شبکه",
                "افزودن تغییرات به صف همگام‌سازی محلی با ادغام عملیات تکراری و پشتیبانی از همگام‌سازی دستی یا خودکار اختیاری",
                "گرفتن خروجی اکسل (.xlsx) راست‌به‌چپ به‌صورت آفلاین از ردیف‌های انتخاب‌شده یا فیلترشده با قالب متنی شماره تلفن",
                "اتصال حساب گوگل با OAuth 2.0 از طریق sidecar محلی FastAPI همراه با بررسی وضعیت آفلاین‌امن",
                "همگام‌سازی با Google Sheets با شناسه‌ی پایدار، تشخیص حذف در سرور از روی اسنپ‌شات و حل تعارض صریح با تایید کاربر",
            ],
            highlights: [
                "نسخه وب و دسکتاپ ویندوز با Tauri 2 (نصب‌کننده‌های NSIS و MSI) با برندینگ اختصاصی کتابدانه",
                "ذخیره‌سازی آفلاین‌محور IndexedDB (Dexie v3) با تفکیک جداول مخاطبان، صف همگام‌سازی و اسنپ‌شات سرور",
                "موتور همگام‌سازی دستی و خودکار اختیاری با ادغام عملیات، بازسازی صف، retry و حل تعارض",
                "Sidecar بسته‌بندی‌شده‌ی FastAPI با PyInstaller تحت مدیریت Tauri (مسیر AppData، پاکسازی پورت، بستن درخت پردازش و بررسی /health)",
                "جریان امن‌شده‌ی Google OAuth 2.0 با قفل هم‌زمانی، مدیریت timeout و نبود هرگونه کلید محرمانه در فرانت‌اند",
                "خروجی اکسل (.xlsx) RTL آفلاین با حفظ صفر ابتدای شماره‌ها و فونت محلی Vazirmatn",
            ],
        },
        features: [
            "ثبت، مشاهده، ویرایش و حذف مخاطبان (با تاییدیه)",
            "جستجو، فیلتر و انتخاب چندردیفی",
            "ذخیره‌سازی آفلاین‌محور (IndexedDB / Dexie v3)",
            "صف همگام‌سازی محلی با ادغام و بازسازی صف",
            "همگام‌سازی دستی و خودکار اختیاری",
            "وضعیت همگام‌سازی هر رکورد (Synced / Local Only / Pending / Conflict / Error)",
            "حل تعارض صریح (ارسال مجدد محلی یا پذیرش حذف در سرور)",
            "خروجی اکسل (.xlsx) راست‌به‌چپ و آفلاین",
            "اعتبارسنجی شماره تلفن به‌صورت رشته (حفظ صفر ابتدا)",
            "اتصال حساب Google OAuth 2.0 و نمایش وضعیت",
            "Sidecar داخلی FastAPI بسته‌بندی‌شده با PyInstaller",
            "بررسی /health در شروع سرد و retry خودکار",
            "رابط فارسی RTL با فونت محلی Vazirmatn",
            "اعلان‌های toast با Mantine برای عملیات همگام‌سازی",
            "بسته‌بندی ویندوز (نصب‌کننده‌های MSI و NSIS)",
        ],
        architecture: [
            "React 19 + TypeScript + Vite 8 (React Compiler)",
            "پوسته دسکتاپ Tauri 2 (Rust + tauri-plugin-shell)",
            "Dexie v3 / IndexedDB (جداول مخاطبان، صف و اسنپ‌شات سرور)",
            "خواندن و نوشتن آفلاین با TanStack Query",
            "Sidecar محلی FastAPI بسته‌بندی‌شده با PyInstaller",
            "لایه بک‌اند Google OAuth 2.0 و Google Sheets API",
            "فهرست مجاز CORS برای originهای دسکتاپ Tauri",
            "ذخیره‌سازی در AppData سیستم‌عامل و لاگ نسخه release (tauri-plugin-log)",
        ],
        engineeringDecisions: [
            "مستقل نگه داشتن CRUD محلی از وضعیت اینترنت تا خطای همگام‌سازی هرگز مانع کار یا باعث از دست رفتن داده نشود",
            "نگهداری شماره تلفن به‌صورت رشته در Zod، IndexedDB، بک‌اند و خروجی اکسل برای حفظ صفر ابتدا",
            "جداسازی اسنپ‌شات حضور در سرور از داده مخاطبان در Dexie v3 تا خطای شبکه وضعیت تاییدشده را خراب نکند",
            "استفاده از شناسه‌ی پایدار و نوشتن idempotent در Sheets همراه با حل تعارض صریح و تایید کاربر",
            "انجام Google OAuth 2.0 و ارتباط با Sheets صرفاً از طریق sidecar محلی FastAPI به‌جای قرار دادن کلیدها در فرانت‌اند",
            "مدیریت چرخه حیات sidecar در Rust (پاکسازی پردازش مانده روی پورت ۸۰۰۰ هنگام شروع و بستن درخت پردازش با taskkill /T /F هنگام خروج)",
            "افزودن polling روی /health با retry در کلاینت API برای انتظار تمیز هنگام بالا آمدن PyInstaller",
            "ایمن‌سازی Google OAuth با قفل هم‌زمانی، timeout ۱۸۰ ثانیه‌ای و پاسخ آفلاین‌امن در /api/google/status",
        ],
        challenges: [
            "سریع و سازگار نگه داشتن عملیات محلی هم‌زمان با ادغام عملیات تکراری صف در گذار از آفلاین به آنلاین",
            "تشخیص مطمئن حذف ردیف‌ها از Google Sheets بدون خراب کردن وضعیت محلی در خطاهای موقتی شبکه",
            "جلوگیری از باقی ماندن پردازش‌های یتیم PyInstaller در ویندوز و رفع تداخل‌های شروع سرد",
            "هماهنگ‌سازی originهای سفارشی دسکتاپ Tauri، قوانین CORS، جاسازی آیکون (cargo:rerun-if-changed) و فونت فارسی محلی",
        ],
    },
    "ai-chat": {
        category: "هوش مصنوعی / LLM",
        tagline: "رابط چت AI استریم‌شونده با OpenRouter",
        description:
            "یک اپلیکیشن چت با AI، تمیز و متمرکز: پاسخ‌های استریم‌شونده از Gemini 2.5 Flash از طریق OpenRouter، چند مکالمه‌ی محلی، ویرایش پیام‌ها و کنترل کامل روی تولید پاسخ.",
        role:
            "از طراحی تا پیاده‌سازی، همه‌اش کار خودم است: UI، state مکالمه، مدیریت streaming و اتصال به مدل در سمت سرور.",
        scope:
            "هر چیزی که یک چت واقعی لازم دارد: چند مکالمه‌ی ذخیره‌شده به‌صورت محلی، context چندمرحله‌ای، پاسخ‌های Markdown استریم‌شونده، ویرایش و regenerate کردن پیام‌ها و یک sidebar برای مدیریت همه‌شان.",
        problem:
            "گفت‌وگو با یک مدل باید حس لحظه‌ای بدهد. پشت صحنه یعنی credential مدل هرگز به مرورگر نرسد، context بین پیام‌ها منسجم بماند و کاربر بتواند تولید را متوقف، پیام را ویرایش و پاسخ را regenerate کند — بدون اینکه مکالمه خراب شود.",
        solution:
            "اپلیکیشنی با Next.js که مکالمه‌ها را در Zustand persistent نگه می‌دارد، یک route سمت سرور که پاسخ را با Vercel AI SDK و از طریق OpenRouter استریم می‌کند، نمایش Markdown و کنترل‌هایی برای rename، حذف، ویرایش، regenerate و توقف وسط تولید.",
        caseStudy: {
            context:
                "تمرکز پروژه روی حلقه‌ی اصلی گفت‌وگو با AI است و مسائل state و UX که فقط وقتی سر و کله‌تان با history، چند مکالمه، streaming، ویرایش و regenerate درگیر می‌شود پیدا می‌شوند.",
            workflow: ["ایجاد چت جدید یا ادامه یک مکالمه محلی","وارد کردن prompt","ارسال prompt و history مکالمه به API route","ارسال درخواست به OpenRouter با مدل تنظیم‌شده","stream کردن پاسخ تولیدشده به browser","به‌روزرسانی تدریجی پیام assistant با رسیدن chunkها","توقف generation در صورت نیاز و حفظ پاسخ دریافت‌شده","نمایش پاسخ assistant به‌صورت Markdown","rename یا حذف مکالمه از sidebar","ویرایش پیام قبلی و regeneration مکالمه از همان نقطه","regenerate کردن آخرین پاسخ assistant"],
            highlights: ["Next.js App Router","React + TypeScript","Vercel AI SDK streaming","OpenRouter Model Gateway","Gemini 2.5 Flash","Zustand Conversation State","Persistent Local Chat History","Multi-turn Conversation Context","چند Chat Session محلی","جریان Edit Message و Regenerate","Regenerate Response","Stop Generation با AbortController","Markdown Rendering","Sidebar واکنش‌گرا و قابل collapse","Modal برای Rename و Delete"],
        },
        features: ["AI Chat","Streaming Responses","Multi-turn Conversation Context","Persistent Chat History","Multiple Conversations","Conversation Sidebar","New Chat","Rename Chat","Delete Chat","Edit User Message","Save & Regenerate","Regenerate Response","Stop Generation","Markdown Rendering","Incremental Assistant Updates","Responsive Sidebar","Server-side API Route"],
        architecture: ["Next.js App Router","Client-side Zustand Store","Persisted Local Conversation State","Next.js Route Handler","Vercel AI SDK","OpenRouter API Gateway","Gemini 2.5 Flash Model","Streaming Text Response","لغو generation مبتنی بر AbortController"],
        engineeringDecisions: ["نگه داشتن OpenRouter API key روی server با integration از طریق Next.js route handler","استفاده از streamText در Vercel AI SDK برای ارائه خروجی به‌صورت text stream","ارسال پیام‌های قبلی در هر request برای حفظ context چندمرحله‌ای","به‌روزرسانی تدریجی پیام assistant به‌جای انتظار برای پاسخ کامل","استفاده از AbortController برای توقف generation بدون حذف پاسخ partial","جدا کردن conversation state از UI با Zustand persistent","ذخیره chatها و active conversation در local storage برای حفظ continuity پس از refresh","امکان edit و regenerate پیام‌های کاربر و truncate کردن conversation بعد از نقطه ویرایش","استفاده از typeهای مشخص TypeScript برای chat، message و role","استفاده از Markdown rendering برای حفظ قالب‌بندی خروجی AI","جایگزینی prompt/confirm مرورگر با modalهای داخل application","استفاده از OpenRouter gateway مستقل برای کاهش coupling رابط کاربری به provider"],
        challenges: ["ارائه تعامل streaming به‌جای انتظار برای پاسخ کامل مدل","خارج نگه داشتن credentialهای مدل از browser","حفظ context منسجم چندمرحله‌ای در چند conversation محلی","هماهنگ کردن محتوای streaming assistant با conversation فعال و persistent","توقف generation در حالی که پاسخ دریافت‌شده حفظ شود","ویرایش پیام قبلی بدون خراب شدن history مکالمه","مدیریت چند chat بدون پیچیده کردن رابط کاربری"],
    },
    reqsender: {
        category: "فول‌استک / اتوماسیون",
        tagline: "داشبورد اتوماسیون درخواست با چرخش پروکسی، استریم SSE و تحلیل اجرا",
        description:
            "پلتفرم فول‌استک اتوماسیون درخواست با Next.js و FastAPI برای اجرای دسته‌ای درخواست به سمت URLهای هدف — از طریق HTTPX غیرهم‌زمان یا استخر مرورگر Playwright — با چرخش پروکسی SOCKS/HTTP، استریم زنده‌ی پیشرفت با SSE، ذخیره‌سازی PostgreSQL و تحلیل اجرا.",
        role:
            "طراحی و پیاده‌سازی کل سیستم به‌صورت end-to-end: داشبورد فرانت‌اند با Next.js + TypeScript و سرویس بک‌اند با FastAPI + PostgreSQL.",
        scope:
            "مدیریت URLهای هدف، تنظیمات ذخیره‌شده‌ی هر URL و پروکسی‌ها، مدیریت پروکسی SOCKS/HTTP با health check، اجرای دسته‌ای با استریم زنده تا ۲۰٬۰۰۰ درخواست با concurrency محدود، و تحلیل کامل اجراها.",
        problem:
            "ارسال تکراری درخواست‌های HTTP یا مرورگر واقعی از طریق پروکسی‌های چرخشی — همراه با پیشرفت زنده، کنترل منابع مرورگر، تنظیمات پایدار هر هدف و تحلیل قابل کوئری — از اسکریپت‌های ساده فراتر می‌رود و نیازمند معماری فول‌استک اختصاصی است.",
        solution:
            "داشبورد Next.js 16 روی سرویس لایه‌بندی‌شده‌ی FastAPI + PostgreSQL: هدف‌ها و پروکسی‌ها را مدیریت می‌کنی، حالت HTTPX یا مرورگر Playwright را با تنظیمات هر URL انتخاب می‌کنی، پیشرفت زنده و throughput را با SSE می‌بینی و تفکیک پروکسی، تاریخچه و نمودارهای روزانه با پشتیبانی timezone را بررسی می‌کنی.",
        caseStudy: {
            context:
                "Request Sender کنترل‌پنل واکنش‌گرای Next.js را از موتور اجرای غیرهم‌زمان FastAPI با پشتیبانی PostgreSQL و Alembic جدا می‌کند و هم درخواست‌های سبک HTTPX و هم contextهای پایدار Chromium را با استراتژی‌های مختلف پروکسی پشتیبانی می‌کند.",
            workflow: [
                "ثبت URLهای هدف و پروکسی‌های HTTP/HTTPS/SOCKS (با پشتیبانی احراز هویت) و اجرای health check برای بررسی latency",
                "ذخیره‌ی تنظیمات هر URL، پروکسی‌های متصل، استراتژی چرخش (fixed، round-robin یا random) و پارامترهای مرورگر",
                "شروع اجرای تکی یا دسته‌ای (تا ۲۰٬۰۰۰ درخواست با concurrency محدود) از داشبورد",
                "استریم رویدادهای started، progress و completed از طریق Server-Sent Events با نرخ لحظه‌ای و قابلیت لغو با AbortController",
                "هدایت هر درخواست از طریق HTTPX غیرهم‌زمان یا استخر محدود BrowserContext در Playwright با LRU eviction",
                "ثبت نتایج در PostgreSQL و نمایش خلاصه عملکرد، تفکیک بر اساس پروکسی، تاریخچه و آمار روزانه بر مبنای timezone",
            ],
            highlights: [
                "معماری فول‌استک Next.js 16 + FastAPI + PostgreSQL 16",
                "استریم زنده‌ی اجرای دسته‌ای با SSE و پنجره لغزان محدود asyncio",
                "استخر محدود BrowserContext پایدار Playwright با target lease، LRU eviction و بازیابی قطع اتصال",
                "اجراگر غیرهم‌زمان HTTPX و health check پروکسی با پشتیبانی احراز هویت HTTP/HTTPS/SOCKS",
                "بک‌اند لایه‌بندی‌شده‌ی FastAPI (router، schema، service، repository، executor) با مهاجرت‌های Alembic",
                "تنظیمات پایدار هر URL، استراتژی‌های چرخش پروکسی و تحلیل روزانه با ZoneInfo",
            ],
        },
        features: [
            "مدیریت URL هدف",
            "تنظیمات ذخیره‌شده‌ی اجرای هر URL",
            "حالت‌های اجرای HTTP / Browser / Random",
            "حالت مرورگر Playwright (اسکرول، تاخیرها، timeout، headless/visible)",
            "استریم زنده‌ی دسته‌ای با SSE (تا ۲۰٬۰۰۰ درخواست)",
            "Concurrency محدود و لغو با AbortController",
            "مدیریت پروکسی HTTP / HTTPS / SOCKS",
            "Health Check پروکسی (وضعیت و latency)",
            "استراتژی‌های پروکسی Fixed / Round Robin / Random",
            "اتصال مستقیم یا از طریق پروکسی",
            "خلاصه اجرا و نرخ موفقیت",
            "تفکیک اجرا بر اساس پروکسی و حالت اجرا",
            "تحلیل روزانه با پشتیبانی IANA Timezone",
            "تاریخچه‌ی اجرای درخواست‌ها",
        ],
        architecture: [
            "داشبورد Next.js 16 + React 19 + TypeScript",
            "API بک‌اند FastAPI (Python 3.12+) با REST و SSE (/api/v1)",
            "PostgreSQL 16 + SQLAlchemy + Alembic Migrations",
            "معماری لایه‌ای Repository و Service در بک‌اند",
            "استریم دسته‌ای با Server-Sent Events (SSE)",
            "استخر محدود BrowserContext پایدار Playwright",
            "کلاینت غیرهم‌زمان HTTPX با پشتیبانی پروکسی SOCKS/HTTP",
            "محیط PostgreSQL مبتنی بر Docker Compose",
        ],
        engineeringDecisions: [
            "استفاده از پنجره‌ی لغزان محدود taskهای asyncio همراه با semaphore به‌جای ساخت یکجای تا ۲۰٬۰۰۰ task و استریم پیشرفت با SSE",
            "طراحی BrowserManager برای مدیریت contextهای پایدار Playwright با کلید (target_url_id, proxy_id)، target lease، LRU eviction با سقف MAX_BROWSER_CONTEXTS و بازیابی هنگام قطع driver",
            "ساختاربندی بک‌اند FastAPI در لایه‌های مجزای API، schema، service، repository، model و executor همراه با migrationهای نسخه‌بندی‌شده‌ی Alembic",
            "ذخیره‌ی تنظیمات هر URL و تخصیص پروکسی‌ها در PostgreSQL تا هر هدف حالت، استراتژی، concurrency و زمان‌بندی مرورگر خودش را نگه دارد",
            "پیاده‌سازی آمار روزانه‌ی آگاه از timezone با ZoneInfo پایتون تا گزارش‌ها با مرز روز تقویمی محلی همخوان باشند",
            "مصرف استریم‌های SSE در کلاینت typed فرانت‌اند با ReadableStream و AbortSignal برای نمایش لحظه‌ای و لغو تمیز",
            "پشتیبانی یکسان از احراز هویت پروکسی‌های HTTP، HTTPS و SOCKS در هر دو اجراگر HTTPX و Playwright",
        ],
        challenges: [
            "محدود کردن مصرف حافظه و پردازش‌های Chrome هنگام اجراهای هم‌زمان مرورگر از طریق target lease و LRU eviction",
            "بازیابی تمیز هنگام قطع شدن driver یا context مرورگر در میانه‌ی اجرا بدون خراب کردن اجراهای بعدی",
            "استریم لحظه‌ای نتیجه‌ی هر درخواست و متریک‌های کلی (نرخ بر ثانیه، میانگین تاخیر، نرخ موفقیت) روی SSE همراه با لغو سمت کلاینت",
            "هماهنگ‌سازی تنظیمات پایدار هر URL، استراتژی‌های چرخش پروکسی و تحلیل‌های per-proxy و روزانه بین فرانت‌اند و بک‌اند",
        ],
    },
};

export function getLocalizedProject(project: Project, language: string): Project {
    if (!language.startsWith("fa")) {
        return project;
    }

    const copy = fa[project.slug];

    if (!copy) {
        return project;
    }

    return {
        ...project,
        ...copy,
        caseStudy: project.caseStudy
            ? {
                  ...project.caseStudy,
                  ...copy.caseStudy,
                  formArchitecture: project.caseStudy.formArchitecture
                      ? {
                            ...project.caseStudy.formArchitecture,
                            ...copy.caseStudy?.formArchitecture,
                        }
                      : copy.caseStudy?.formArchitecture,
              }
            : copy.caseStudy,
    };
}
