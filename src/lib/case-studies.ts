/**
 * Case studies, read inside the portfolio — the highlights only (about 150 words, mostly
 * pictures). The full process lives on Behance, one tap away, for anyone who wants it.
 * Each project is the same shape, so adding the next one is only content.
 */

import { NOVU_ICONS } from "./novu-icons";

export type Figure = { src: string; w: number; h: number; alt: string };
export type Icon = { name: string; viewBox: string; body: string };

export type CaseStudy = {
  slug: string;
  lang?: "en" | "ar"; // the language the case study is written in (Arabic reads right-to-left)
  n: string; // its number among the featured projects
  name: string;
  tagline: string; // ≤ 12 words
  behance: string;
  chips: string[]; // role · platforms · type
  cover: Figure;
  /** the UX work, phase by phase (design thinking), with the artifact that shows it */
  process: {
    stats: { value: string; label: string }[];
    phases: { name: string; methods: string[]; figure: Figure }[];
    insights: { title: string; body: string }[];
  };
  /** the problem in one sentence, with the words that matter lit */
  problem: { before: string; lit: string; after: string; quote: string };
  decisions: { title: string; why: string; figure: Figure }[];
  /** the design system as spec cards: colour and type always; the rest when the project has them.
   *  Left out when the project stopped before visual design (the section is then skipped). */
  system?: {
    colors: { hex: string; name: string }[]; // the first is the brand colour
    font: string;
    specimen?: string; // the letters shown big ("Aa" by default)
    sizes?: number[]; // the type scale…
    weights?: { name: string; value: number }[]; // …or the weights in use
    grid?: { mobile: Figure; desktop: Figure }; // real screens, the column grid drawn over them
    icons?: { set: Icon[]; note: string };
    components?: Figure; // the components sheet (shown cropped)
    brand?: Figure; // the logo / identity, shown wide
  };
  /** brand colour for the project's own specimens (defaults to the first system colour) */
  accent?: string;
  /** the final screens, exported from the Figma file, grouped by platform */
  screens: {
    title?: string; // section title, "Final screens" by default (e.g. "Wireframes")
    noun?: string; // what is counted, "screens" by default
    /** mobile, as user flows: each a few screens in the order you meet them */
    mobile?: { title: string; note: string; shots: Figure[] }[];
    /** web size and dashboard, as one collection each — the first screen leads */
    web?: Figure[];
    dashboard?: Figure[];
    /** how many screens each platform has in total (only some are shown) */
    totals: { mobile: string; web?: string; dashboard?: string };
  };
  impact: { value: string; label: string }[];
};

const IMG = "/images/work/novu";
const SANAA = "/images/work/sanaa";
const SAKNNY = "/images/work/saknny";
const KHOTA = "/images/work/khota";
const HAWY = "/images/work/hawy";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "novu",
    n: "01",
    name: "NOVU",
    tagline: "A guided path into tech: one roadmap, an AI mentor, real practice.",
    behance: "https://www.behance.net/gallery/254132483/NOVU-AI-Powered-Tech-Career-Roadmap-Platform",
    chips: ["UX research", "UI design", "Mobile app", "Web", "Admin dashboard", "AI mentor", "Gamification", "Design system", "Usability testing", "ITI graduation project"],
    cover: { src: `${IMG}/cover.webp`, w: 1400, h: 788, alt: "NOVU — Learn Tech. Build Your Future. The NOVU app on a phone." },
    problem: {
      before: "Learners aren't short of content — they're ",
      lit: "lost without a clear path",
      after: ", so they stall and quit.",
      quote: "Online courses are everywhere, but they feel like a lonely desert.",
    },
    process: {
      stats: [
        { value: "5", label: "platforms analysed" },
        { value: "8", label: "research patterns" },
        { value: "9", label: "users in testing" },
        { value: "3", label: "fixes after testing" },
      ],
      phases: [
        {
          name: "Empathize",
          methods: ["Stakeholder interviews", "User research", "Competitive analysis", "SWOT analysis"],
          figure: { src: `${IMG}/ux/interviews.webp`, w: 1400, h: 2351, alt: "Stakeholder interview questions and the eight insights they produced." },
        },
        {
          name: "Define",
          methods: ["Affinity map", "Empathy map", "Persona", "User journey", "Problem statement"],
          figure: { src: `${IMG}/ux/affinity-map.webp`, w: 1400, h: 1196, alt: "Affinity map grouping research notes into eight patterns." },
        },
        {
          name: "Ideate",
          methods: ["Brainstorming", "Priority matrix", "Value proposition", "Gamification strategy"],
          figure: { src: `${IMG}/ux/priority-matrix.webp`, w: 1400, h: 1254, alt: "Impact / effort priority matrix for NOVU's features." },
        },
        {
          name: "Prototype",
          methods: ["Information architecture", "User flows", "Wireframes", "Design system"],
          figure: { src: `${IMG}/ux/wireframes.webp`, w: 1400, h: 2120, alt: "Mid-fidelity wireframes of the NOVU mobile app." },
        },
        {
          name: "Test",
          methods: ["Usability testing · 9 users", "Remote, unmoderated (Maze)", "Before → after fixes"],
          figure: { src: `${IMG}/ux/usability-testing.webp`, w: 1400, h: 2997, alt: "Usability testing plan and three before / after design fixes." },
        },
      ],
      insights: [
        { title: "Direction is the real problem", body: "Learners aren't stuck for content, but for a clear place to start." },
        { title: "No feedback, no confidence", body: "Without validation they keep asking if they're on the right track." },
        { title: "Progress drives motivation", body: "When progress can't be seen, learners drop the course." },
      ],
    },
    decisions: [
      {
        title: "A roadmap, not a catalogue",
        why: "Too many choices froze learners. One guided path removes the guesswork.",
        figure: { src: `${IMG}/ai-features.webp`, w: 1400, h: 1089, alt: "NOVA, the AI companion that builds a personal roadmap." },
      },
      {
        title: "Progress you can see",
        why: "Motivation dropped when progress was invisible. Streaks and XP make every step count.",
        figure: { src: `${IMG}/game-mechanics.webp`, w: 1400, h: 970, alt: "Game mechanics: streaks, XP, badges and unlockable tracks." },
      },
      {
        title: "Learn by doing",
        why: "Learners trusted only what they'd practised — so every path ends in real projects.",
        figure: { src: `${IMG}/mobile-ui.webp`, w: 1400, h: 2126, alt: "NOVU screens: practice hub, quizzes and mentor review." },
      },
    ],
    system: {
      colors: [
        { hex: "#895CDD", name: "Primary" },
        { hex: "#252325", name: "Deep Charcoal" },
        { hex: "#FAF9FA", name: "Snow White" },
        { hex: "#D5D2D5", name: "Grey" },
      ],
      font: "IBM Plex Sans",
      sizes: [32, 24, 20, 14],
      grid: {
        mobile: { src: `${IMG}/screens/m-quiz.webp`, w: 750, h: 1624, alt: "" },
        desktop: { src: `${IMG}/screens/w-lesson.webp`, w: 1440, h: 1024, alt: "" },
      },
      icons: { set: NOVU_ICONS, note: "40+ icons in one stroke style" },
      components: { src: `${IMG}/design-system.webp`, w: 1400, h: 3097, alt: "NOVU components: navigation, buttons, badges, inputs, tabs and progress." },
    },
    screens: {
      mobile: [
        {
          title: "Getting started",
          note: "From first launch to a mentor that asks what you need.",
          shots: [
            { src: `${IMG}/screens/m-splash.webp`, w: 750, h: 1624, alt: "Splash screen with the NOVU logo." },
            { src: `${IMG}/screens/m-onboarding.webp`, w: 750, h: 1624, alt: "Onboarding: from confusion to clarity." },
            { src: `${IMG}/screens/m-signup.webp`, w: 750, h: 1624, alt: "Create account." },
            { src: `${IMG}/screens/m-mentor.webp`, w: 750, h: 1624, alt: "NOVA, the AI mentor, asking what brings you here." },
          ],
        },
        {
          title: "Learning path",
          note: "A roadmap, a track, a lesson, then a quiz to prove it.",
          shots: [
            { src: `${IMG}/screens/m-home.webp`, w: 750, h: 1624, alt: "Home: the roadmap, level by level." },
            { src: `${IMG}/screens/m-track.webp`, w: 750, h: 1624, alt: "Track details with its levels and courses." },
            { src: `${IMG}/screens/m-lesson.webp`, w: 750, h: 1624, alt: "A video lesson with notes and discussion." },
            { src: `${IMG}/screens/m-quiz.webp`, w: 750, h: 1624, alt: "A timed quiz question." },
          ],
        },
        {
          title: "Practice & rewards",
          note: "Challenges, streaks and badges that keep learners coming back.",
          shots: [
            { src: `${IMG}/screens/m-practice.webp`, w: 750, h: 1624, alt: "Practice hub: challenges in progress." },
            { src: `${IMG}/screens/m-streak.webp`, w: 750, h: 1624, alt: "Streak calendar." },
            { src: `${IMG}/screens/m-reward.webp`, w: 750, h: 1624, alt: "Claim the weekly reward." },
            { src: `${IMG}/screens/m-achieve.webp`, w: 750, h: 1624, alt: "Achievements and earned badges." },
          ],
        },
      ],
      web: [
        { src: `${IMG}/screens/w-home.webp`, w: 1440, h: 1024, alt: "Web: the roadmap with your progress beside it." },
        { src: `${IMG}/screens/w-lesson.webp`, w: 1440, h: 1024, alt: "Web: a video lesson." },
        { src: `${IMG}/screens/w-quiz.webp`, w: 1440, h: 1024, alt: "Web: a quiz with instant feedback." },
        { src: `${IMG}/screens/w-discuss.webp`, w: 1440, h: 1024, alt: "Web: lesson discussion." },
        { src: `${IMG}/screens/w-notes.webp`, w: 1440, h: 1024, alt: "Web: lesson notes and cheat sheet." },
        { src: `${IMG}/screens/w-tracks.webp`, w: 1440, h: 1024, alt: "Web: my learning tracks." },
        { src: `${IMG}/screens/w-project.webp`, w: 1440, h: 1024, alt: "Web: my projects." },
        { src: `${IMG}/screens/w-profile.webp`, w: 1440, h: 1024, alt: "Web: profile, tracks and projects." },
        { src: `${IMG}/screens/w-achieve.webp`, w: 1440, h: 1024, alt: "Web: achievements and badges." },
      ],
      dashboard: [
        { src: `${IMG}/screens/d-overview.webp`, w: 1440, h: 1024, alt: "Dashboard: users, learners and popular paths." },
        { src: `${IMG}/screens/d-paths.webp`, w: 1440, h: 1024, alt: "Dashboard: managing career paths." },
        { src: `${IMG}/screens/d-63.webp`, w: 1440, h: 1024, alt: "Dashboard: the roadmap builder." },
      ],
      totals: { mobile: "50+", web: "30+", dashboard: "8" },
    },
    impact: [
      { value: "80+", label: "screens designed" },
      { value: "3", label: "platforms" },
      { value: "40+", label: "icons" },
      { value: "1", label: "AI mentor, NOVA" },
    ],
  },
  {
    slug: "sanaa",
    n: "02",
    name: "Sana'a",
    tagline: "Book real handcraft workshops, with the tools, level and date clear upfront.",
    behance: "https://www.behance.net/gallery/245083381/Sanaa-Handcrafts-Booking-UXUI-Case-Study",
    chips: ["UX research", "UI design", "Mobile app", "Phygital booking", "Survey", "User interviews", "Focus group", "Competitive analysis", "Card sorting", "ITI project"],
    cover: { src: `${SANAA}/identity.webp`, w: 980, h: 500, alt: "Sana'a: the صنعة calligraphy logo on a geometric pattern." },
    process: {
      stats: [
        { value: "9", label: "survey responses" },
        { value: "5", label: "1-on-1 interviews" },
        { value: "9", label: "platforms analysed" },
        { value: "50+", label: "statements mapped" },
      ],
      phases: [
        {
          name: "Empathize",
          methods: ["Stakeholder interviews", "Survey", "1-on-1 interviews", "Gen-Z focus group"],
          figure: { src: `${SANAA}/ux/survey.webp`, w: 1400, h: 1701, alt: "Survey results: how learners find, book and budget for craft workshops." },
        },
        {
          name: "Define",
          methods: ["Affinity map", "Personas", "Empathy map", "User journey"],
          figure: { src: `${SANAA}/ux/affinity-map.webp`, w: 1400, h: 2657, alt: "Affinity map: 50+ statements in five pillars." },
        },
        {
          name: "Ideate",
          methods: ["Competitive analysis", "SWOT analysis", "Features list", "Card sorting"],
          figure: { src: `${SANAA}/ux/competitive-analysis.webp`, w: 1400, h: 2479, alt: "Competitors' strengths and weaknesses, and the SWOT analysis." },
        },
        {
          name: "Prototype",
          methods: ["Information architecture", "User flow", "Style guide", "High-fidelity UI"],
          figure: { src: `${SANAA}/ux/information-architecture.webp`, w: 1400, h: 3549, alt: "Information architecture of the Sana'a app." },
        },
      ],
      insights: [
        { title: "Videos can't correct you", body: "Learners want a mentor who catches mistakes before they become habits." },
        { title: "Tools are a knowledge gap", body: "Good supplies are hard to find, so they want them with the course." },
        { title: "Waiting kills interest", body: "A fixed start date matters more than a waiting list." },
      ],
    },
    problem: {
      before: "Handcrafts are thriving, but booking is ",
      lit: "stuck in social-media DMs",
      after: ", with unclear tools, levels and dates.",
      quote: "I messaged them on Monday and they replied on Friday.",
    },
    decisions: [
      {
        title: "Book in a tap, not a DM",
        why: "Level, schedule, place and price sit on the course page, so learners can book instantly.",
        figure: { src: `${SANAA}/decisions/booking.webp`, w: 1400, h: 875, alt: "Home and course details: level, schedule, location and price upfront." },
      },
      {
        title: "The kit comes with the seat",
        why: "Sourcing tools was the hidden barrier, so the right kit can be added at checkout.",
        figure: { src: `${SANAA}/decisions/kit.webp`, w: 1400, h: 875, alt: "Marketplace and cart: course tools bought with the booking." },
      },
      {
        title: "A community to keep going",
        why: "Peers keep learners motivated, so they share work, ask and track their courses.",
        figure: { src: `${SANAA}/decisions/community.webp`, w: 1400, h: 875, alt: "Community feed and course progress." },
      },
    ],
    system: {
      colors: [
        { hex: "#349FB3", name: "Teal" },
        { hex: "#A2D3DC", name: "Light teal" },
        { hex: "#C7E5EA", name: "Mist" },
        { hex: "#D0D0D0", name: "Grey" },
        { hex: "#343434", name: "Charcoal" },
      ],
      font: "Inter",
      weights: [
        { name: "Light", value: 300 },
        { name: "Regular", value: 400 },
        { name: "Medium", value: 500 },
        { name: "SemiBold", value: 600 },
        { name: "Bold", value: 700 },
      ],
      brand: { src: `${SANAA}/identity.webp`, w: 980, h: 500, alt: "The صنعة calligraphy logo on an Islamic geometric pattern." },
    },
    screens: {
      mobile: [
        {
          title: "Getting started",
          note: "From the first screen to a verified account.",
          shots: [
            { src: `${SANAA}/screens/m-splash.webp`, w: 390, h: 844, alt: "Splash screen with the صنعة logo." },
            { src: `${SANAA}/screens/m-onboarding.webp`, w: 390, h: 844, alt: "Onboarding: courses, tools, workshops and community." },
            { src: `${SANAA}/screens/m-signup.webp`, w: 390, h: 844, alt: "Create your account." },
            { src: `${SANAA}/screens/m-verify.webp`, w: 390, h: 844, alt: "Verify your email address." },
          ],
        },
        {
          title: "Find & book a workshop",
          note: "Browse, check the details, enroll. No DMs.",
          shots: [
            { src: `${SANAA}/screens/m-home.webp`, w: 390, h: 844, alt: "Home: popular and recommended courses." },
            { src: `${SANAA}/screens/m-courses.webp`, w: 390, h: 844, alt: "Popular courses." },
            { src: `${SANAA}/screens/m-course.webp`, w: 390, h: 844, alt: "Course details: level, schedule, location and price." },
            { src: `${SANAA}/screens/m-paid.webp`, w: 390, h: 844, alt: "Enrolled, with the transaction receipt." },
          ],
        },
        {
          title: "Tools & community",
          note: "Get the right kit, then keep going with others.",
          shots: [
            { src: `${SANAA}/screens/m-market.webp`, w: 390, h: 844, alt: "Marketplace for craft tools." },
            { src: `${SANAA}/screens/m-cart.webp`, w: 390, h: 844, alt: "Cart with tools and delivery to the workshop." },
            { src: `${SANAA}/screens/m-mycourses.webp`, w: 390, h: 844, alt: "My courses and their progress." },
            { src: `${SANAA}/screens/m-community.webp`, w: 390, h: 844, alt: "Community feed to share work and ask." },
          ],
        },
      ],
      totals: { mobile: "40+" },
    },
    impact: [
      { value: "40+", label: "screens designed" },
      { value: "5", label: "research methods" },
      { value: "3", label: "user personas" },
      { value: "1", label: "phygital booking app" },
    ],
  },
  {
    slug: "saknny",
    n: "04",
    name: "Saknny",
    tagline: "Verified student housing and trusted home repairs, without the broker.",
    behance: "https://www.behance.net/gallery/246243185/Saknny-Student-Housing-Home-Services-App",
    chips: ["UX research", "Mobile app", "Stakeholder interviews", "User interviews", "Survey", "Competitive analysis", "Personas", "Journey map", "Card sorting", "A/B testing"],
    cover: { src: `${SAKNNY}/cover.webp`, w: 1424, h: 820, alt: "Saknny UX case study cover." },
    accent: "#0874C5",
    process: {
      stats: [
        { value: "9", label: "key insights" },
        { value: "4", label: "competitors compared" },
        { value: "2", label: "user personas" },
        { value: "1", label: "A/B test" },
      ],
      phases: [
        {
          name: "Understand",
          methods: ["Stakeholder interviews", "User interviews", "Survey", "Competitive analysis"],
          figure: { src: `${SAKNNY}/ux/survey.webp`, w: 1424, h: 1480, alt: "Survey results: housing type, priorities, payment and handyman services." },
        },
        {
          name: "Specify",
          methods: ["Affinity diagram", "Empathy map", "Personas", "User journey map"],
          figure: { src: `${SAKNNY}/ux/affinity-diagram.webp`, w: 1424, h: 1820, alt: "Affinity diagram: search, loyalty, fees, safety, services and communication." },
        },
        {
          name: "Design",
          methods: ["Card sorting", "Information architecture", "User flow", "Wireframes"],
          figure: { src: `${SAKNNY}/ux/information-architecture.webp`, w: 1424, h: 2350, alt: "Information architecture of Saknny." },
        },
        {
          name: "Evaluate",
          methods: ["A/B testing", "Home screen: search icon vs. search bar"],
          figure: { src: `${SAKNNY}/ux/ab-test.webp`, w: 1424, h: 1550, alt: "A/B test of two home screens, the hypothesis and the decision." },
        },
      ],
      insights: [
        { title: "Trust starts with real photos", body: "Photos must match the flat. Safety and cleanliness lead every choice (31% each)." },
        { title: "Repairs are part of the home", body: "56% would book a handyman in the app; plumbers are needed most (50%)." },
        { title: "Pay online, but safely", body: "56% prefer paying online, through a system that protects them." },
      ],
    },
    problem: {
      before: "Students moving to a new city face ",
      lit: "fake listings and broker fees",
      after: ", and no one they trust for repairs.",
      quote: "Brokers usually charge too much for helping find housing.",
    },
    decisions: [
      {
        title: "Verified homes, real photos",
        why: "Fake ads broke trust, so every listing shows real photos, the owner and past tenants' reviews.",
        figure: { src: `${SAKNNY}/decisions/verified.webp`, w: 1400, h: 875, alt: "Home and apartment details wireframes." },
      },
      {
        title: "Repairs a tap away",
        why: "A home is only as good as its fixes, so rated technicians nearby sit next to the flats.",
        figure: { src: `${SAKNNY}/decisions/repairs.webp`, w: 1400, h: 875, alt: "Home and handyman profile wireframes." },
      },
      {
        title: "A search bar you can see",
        why: "An A/B test of the home screen: a visible search bar beat an icon, so version B shipped.",
        figure: { src: `${SAKNNY}/decisions/search.webp`, w: 1400, h: 875, alt: "A/B test: version A with a search icon, version B with a search bar." },
      },
    ],
    screens: {
      title: "Wireframes",
      noun: "wireframes",
      mobile: [
        {
          title: "Find a home, fix a home",
          note: "Home, an apartment's details and a handyman's profile, annotated in the case study.",
          shots: [
            { src: `${SAKNNY}/screens/w-home.webp`, w: 390, h: 844, alt: "Home wireframe: search, top-rated flats and most-requested technicians." },
            { src: `${SAKNNY}/screens/w-apartment.webp`, w: 390, h: 844, alt: "Apartment details wireframe: photos, places left, owner and reviews." },
            { src: `${SAKNNY}/screens/w-handyman.webp`, w: 390, h: 844, alt: "Handyman profile wireframe: services, price, location and reviews." },
          ],
        },
      ],
      totals: { mobile: "3" },
    },
    impact: [
      { value: "4", label: "days, start to finish" },
      { value: "5", label: "problems uncovered" },
      { value: "8", label: "solution features" },
      { value: "3", label: "user groups" },
    ],
  },
  {
    slug: "khota",
    lang: "ar",
    n: "03",
    name: "خُطى",
    tagline: "رفيقك في رمضان: ختمة منظّمة وأذكار وصدقة في تطبيق واحد.",
    behance: "https://www.behance.net/gallery/246106691/_",
    chips: ["بحث تجربة المستخدم", "تصميم الواجهات", "تطبيق موبايل", "عربي أولًا", "رمضان", "مقابلات المستخدمين", "استبيان", "تحليل المنافسين", "اختبار قابلية الاستخدام", "اختبار A/B"],
    cover: { src: `${KHOTA}/cover.webp`, w: 1208, h: 1141, alt: "دراسة حالة تطبيق خُطى." },
    accent: "#7B4D35",
    process: {
      stats: [
        { value: "100%", label: "يريدون كل العبادات في تطبيق واحد" },
        { value: "56%", label: "يفتحون التطبيق حين يحتاجون تذكيرًا" },
        { value: "4", label: "تطبيقات منافسة حُلِّلت" },
        { value: "3", label: "مهام في اختبار Maze" },
      ],
      phases: [
        {
          name: "فهم المستخدم",
          methods: ["مقابلة صاحب المشروع", "تحليل المنافسين وSWOT", "مقابلات المستخدمين", "استبيان"],
          figure: { src: `${KHOTA}/ux/survey.webp`, w: 1208, h: 1582, alt: "نتائج الاستبيان: الفئة العمرية، وطريقة التبرع، ومتى يُفتح التطبيق الديني." },
        },
        {
          name: "تحديد المشكلة",
          methods: ["بيان المشكلة", "شخصية المستخدم", "خريطة التعاطف", "رحلة المستخدم"],
          figure: { src: `${KHOTA}/ux/empathy-map.webp`, w: 1208, h: 1024, alt: "خريطة التعاطف: ماذا تقول المستخدمة وتفعل وتفكر وتشعر." },
        },
        {
          name: "توليد الأفكار",
          methods: ["تحديد الأولويات", "القيمة المقترحة", "هيكلة المعلومات", "مسار المستخدم"],
          figure: { src: `${KHOTA}/ux/value-proposition.webp`, w: 1208, h: 671, alt: "القيمة المقترحة: احتياجات المستخدم مقابل ما يقدمه التطبيق." },
        },
        {
          name: "التصميم",
          methods: ["تصميم مبدئي (Low-fi)", "نموذج متوسط الدقة (Mid-fi)", "نموذج عالي الدقة (Hi-fi)", "نظام التصميم"],
          figure: { src: `${KHOTA}/ux/high-fidelity.webp`, w: 1208, h: 1800, alt: "شاشات خُطى عالية الدقة." },
        },
        {
          name: "الاختبار",
          methods: ["تقييم بمبادئ نيلسن", "اختبار قابلية الاستخدام (Maze)", "اختبار A/B"],
          figure: { src: `${KHOTA}/ux/usability-test.webp`, w: 1208, h: 738, alt: "نتائج اختبار قابلية الاستخدام على Maze: ثلاث مهام وما كشفته." },
        },
      ],
      insights: [
        { title: "المشكلة في الاستمرار لا في البداية", body: "النية موجودة، لكنهم يحتاجون من يساعدهم على المواصلة بعد أول أسبوع." },
        { title: "الورد الفائت لا يضيع", body: "يريدون أن يتوزّع ما فاتهم تلقائيًا على الأيام الباقية من الختمة." },
        { title: "الثقة أولًا في الصدقة", body: "يتبرعون لمن يعرفونه، وأكثر ما يقلقهم في التبرع أونلاين هو الثقة." },
      ],
    },
    problem: {
      before: "النية في رمضان قوية، لكن ",
      lit: "الالتزام يضعف بعد أول أسبوع",
      after: " بسبب ضغط الحياة وغياب التنظيم.",
      quote: "بنسى أقرا الورد، محتاجة حاجة تفكّرني",
    },
    decisions: [
      {
        title: "ختمة تُحسَب وحدها",
        why: "تحدد الهدف والمدة فيُحسب وردك اليومي، ويُوزَّع ما فاتك تلقائيًا، وحدك أو مع أصدقائك.",
        figure: { src: `${KHOTA}/decisions/khatma.webp`, w: 1400, h: 875, alt: "شاشتا إنشاء خطة ختمة والختمة الجماعية." },
      },
      {
        title: "شاشة رئيسية بستة أزرار فقط",
        why: "في اختبار A/B اختار المستخدمون النسخة المركّزة: أوضح، وتُستخدم بيد واحدة دون تمرير.",
        figure: { src: `${KHOTA}/decisions/ab-test.webp`, w: 1400, h: 875, alt: "اختبار A/B: لوحة مركّزة بستة أزرار مقابل لوحة شاملة بتسعة." },
      },
      {
        title: "مدة الختمة بالأيام لا بالشهور",
        why: "كشف اختبار Maze حاجة إلى مرونة أكبر، فصار المستخدم يحدد عدد الأيام بنفسه.",
        figure: { src: `${KHOTA}/decisions/before-after.webp`, w: 1400, h: 875, alt: "قبل وبعد: إضافة خيار الأيام في خطة الختمة." },
      },
    ],
    system: {
      colors: [
        { hex: "#7B4D35", name: "بني داكن" },
        { hex: "#CC9B76", name: "كراميل" },
        { hex: "#F0E6D2", name: "رملي" },
        { hex: "#FEFBF4", name: "كريمي" },
        { hex: "#2C2C2C", name: "فحمي" },
      ],
      font: "Almarai",
      specimen: "أبجد",
      weights: [
        { name: "عادي", value: 400 },
        { name: "عريض", value: 700 },
        { name: "عريض جدًا", value: 800 },
      ],
    },
    screens: {
      mobile: [
        {
          title: "عباداتك اليومية",
          note: "الصلاة القادمة والآية اليومية، والأذكار والتسبيح بلمسة.",
          shots: [
            { src: `${KHOTA}/screens/home.webp`, w: 393, h: 852, alt: "الشاشة الرئيسية: الصلاة القادمة والآية اليومية والعبادات." },
            { src: `${KHOTA}/screens/azkar.webp`, w: 393, h: 852, alt: "قائمة الأذكار." },
            { src: `${KHOTA}/screens/duaa.webp`, w: 393, h: 852, alt: "أذكار الصباح." },
            { src: `${KHOTA}/screens/tasbeeh.webp`, w: 393, h: 852, alt: "التسبيح الإلكتروني." },
          ],
        },
        {
          title: "الختمة",
          note: "ابدأ ختمة وحدك أو مع أصدقائك، واقرأ من حيث توقفت.",
          shots: [
            { src: `${KHOTA}/screens/khatma.webp`, w: 393, h: 852, alt: "الختمة قبل إنشاء أول خطة." },
            { src: `${KHOTA}/screens/khatma2.webp`, w: 393, h: 852, alt: "إنشاء خطة ختمة جديدة." },
            { src: `${KHOTA}/screens/khatma3.webp`, w: 393, h: 852, alt: "إنشاء ختمة جماعية مع الأصدقاء." },
            { src: `${KHOTA}/screens/aya.webp`, w: 393, h: 852, alt: "قراءة سورة الفاتحة." },
          ],
        },
        {
          title: "رمضان والتذكيرات",
          note: "عدّاد للفجر والإفطار، ومتابعة للصيام، وتذكيرات هادئة.",
          shots: [
            { src: `${KHOTA}/screens/ramadan.webp`, w: 393, h: 852, alt: "رمضان: العد التنازلي للفجر ومتابعة الصيام." },
            { src: `${KHOTA}/screens/notifications.webp`, w: 393, h: 852, alt: "الإشعارات: تذكير بالورد وتهنئة بالاستمرار." },
          ],
        },
      ],
      totals: { mobile: "30+" },
    },
    impact: [
      { value: "\u206630+\u2069", label: "شاشة عالية الدقة" },
      { value: "5", label: "مراحل تفكير تصميمي" },
      { value: "12", label: "سؤالًا في مقابلات المستخدمين" },
      { value: "1", label: "اختبار A/B حسم الشاشة الرئيسية" },
    ],
  },
  {
    slug: "hawy",
    n: "05",
    name: "Hawy",
    tagline: "One place for a club's wearables, tactics and match video.",
    behance: "https://www.behance.net/gallery/248320787/Hawy-AI-Powered-Football-Analytics-Platform",
    chips: ["UX research", "UI design", "Web platform", "Dashboard", "Data visualisation", "AI tagging", "Personas", "Design system", "EN / AR (RTL)", "1-week sprint"],
    cover: { src: "/images/projects/hawy.webp", w: 808, h: 632, alt: "Hawy: the future of football performance." },
    accent: "#B85536",
    process: {
      stats: [
        { value: "3", label: "user roles: coach, analyst, admin" },
        { value: "3", label: "personas, one per role" },
        { value: "2", label: "languages, EN / AR (RTL)" },
        { value: "1", label: "week, from research to handoff" },
      ],
      phases: [
        {
          name: "Discover",
          methods: ["Stakeholder interviews", "Competitive analysis", "Personas"],
          figure: { src: `${HAWY}/ux/personas.webp`, w: 1440, h: 1049, alt: "Persona: a performance analyst's responsibilities, pain points and goals." },
        },
        {
          name: "Define",
          methods: ["Problem framing", "User flows", "Information architecture"],
          figure: { src: `${HAWY}/ux/challenge.webp`, w: 1440, h: 731, alt: "The challenge: wearable data silos, disconnected video and late decisions." },
        },
        {
          name: "Design",
          methods: ["High-fidelity UI", "Design system", "Bilingual EN / AR layouts"],
          figure: { src: `${HAWY}/ux/design-approach.webp`, w: 1440, h: 1037, alt: "Four-step process and the design system at a glance." },
        },
        {
          name: "Deliver",
          methods: ["Design QA", "Handoff documentation", "Stakeholder sign-off"],
          figure: { src: `${HAWY}/ux/results.webp`, w: 1440, h: 1150, alt: "Key results and what the project taught us." },
        },
      ],
      insights: [
        { title: "Tagging eats the analyst's day", body: "Manual video tagging can take hours per match." },
        { title: "Coaches need answers, not reports", body: "Reports are too dense to scan in the little time they have." },
        { title: "The data lives in too many places", body: "Wearables, tactics and video each sit in their own tool." },
      ],
    },
    problem: {
      before: "Clubs collect wearable, tactical and video data, but it sits in ",
      lit: "separate tools",
      after: ", so decisions come late.",
      quote: "Data reports can be overly complex and difficult to scan quickly.",
    },
    decisions: [
      {
        title: "One home for match day",
        why: "Live telemetry, standings, fixtures and star players' fatigue on a single screen.",
        figure: { src: `${HAWY}/decisions/home.webp`, w: 1400, h: 875, alt: "The overview dashboard on match day." },
      },
      {
        title: "Four lenses on every player",
        why: "Overview, performance, stats and video, anchored to a 3D body model of the player.",
        figure: { src: `${HAWY}/decisions/lenses.webp`, w: 1400, h: 875, alt: "Player library: overview and stats lenses around the 3D body model." },
      },
      {
        title: "AI tags, the analyst reviews",
        why: "Upload the match, let AI mark the events, then correct them on a colour-coded timeline.",
        figure: { src: `${HAWY}/decisions/tagging.webp`, w: 1400, h: 875, alt: "Video analysis with AI-tagged events on the timeline." },
      },
    ],
    system: {
      colors: [
        { hex: "#131522", name: "Background" },
        { hex: "#141829", name: "Surface" },
        { hex: "#172139", name: "Surface alt" },
        { hex: "#59332C", name: "Accent" },
        { hex: "#22C45E", name: "Success" },
      ],
      font: "Inter",
      sizes: [24, 16],
    },
    screens: {
      web: [
        { src: `${HAWY}/screens/dash.webp`, w: 1440, h: 1207, alt: "Match-day home: live match, standings, recent analyses and star players." },
        { src: `${HAWY}/screens/analysis.webp`, w: 1440, h: 1022, alt: "Video analysis with AI-tagged events, team stats and heatmaps." },
        { src: `${HAWY}/screens/overview.webp`, w: 1440, h: 1545, alt: "Player library: a player's overview with the 3D body model and heatmap." },
        { src: `${HAWY}/screens/performance.webp`, w: 1440, h: 1548, alt: "Player library: the performance lens." },
        { src: `${HAWY}/screens/stats.webp`, w: 1440, h: 1542, alt: "Player library: the stats lens." },
      ],
      totals: { mobile: "0" },
    },
    impact: [
      { value: "-42%", label: "time to insight (15 → 8.7 min)" },
      { value: "12+", label: "modules shipped in one week" },
      { value: "3", label: "roles in one platform" },
      { value: "100%", label: "stakeholder sign-off" },
    ],
  },
];

export const caseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
