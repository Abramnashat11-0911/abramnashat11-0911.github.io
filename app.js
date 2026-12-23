/* =====================================================================
   Abram Nashat — Behance-Matched Portfolio + Inline Adobe CCV Players
   All 26+ real Behance videos play directly inside the modal iframe!
   ===================================================================== */

const WHATSAPP_NUMBER = "201272946168";
const CONTACT_EMAIL = "borronashat11@gmail.com";

const ccv = id => `https://www-ccv.adobe.io/v1/player/ccv/${id}/embed?api_key=behance1&bgcolor=%23191919`;

const PROJECTS = [
  {
    id: "showreel-2026",
    aspect: "vertical",
    accent: "#D9FF00",
    categories: ["commercial", "medical"],
    cover: "assets/behance/showreel-cover.jpg",
    behance: "https://www.behance.net/gallery/260274007/2026-Commercial-Medical-Reels-Showreel-(10-Projects)",
    videos: [
      { label: "01 · Jalupro", url: "assets/videos/reels/r01-jalupro.mp4" },
      { label: "02 · IV Drip", url: "assets/videos/reels/r02-ivdrip.mp4" },
      { label: "03 · Bloom Bio", url: "assets/videos/reels/r03-bloom-bio.mp4" },
      { label: "04 · One Night", url: "assets/videos/reels/r04-bloom-night.mp4" },
      { label: "05 · Knee Ortho", url: "assets/videos/reels/r05-tarabichi-knee.mp4" },
      { label: "06 · Nerve RF", url: "assets/videos/reels/r06-tarabichi-rf.mp4" },
      { label: "07 · Pt.1 Teaser", url: "assets/videos/reels/r07-upcellro-p1.mp4" },
      { label: "08 · UPCELLRO", url: "assets/videos/reels/r08-upcellro-p2.mp4" },
      { label: "09 · Beauty Trick", url: "assets/videos/reels/r09-beauty-trick.mp4" },
      { label: "10 · Axion PPF", url: "assets/videos/reels/r10-axion-shield.mp4" }
    ],
    en: {
      title: "2026 Commercial & Medical Reels Archive",
      cat: "SHOWREEL · 2026",
      client: "Selected Gulf & Egypt Clients",
      role: "Editing, Motion, VFX & Color",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "Curated 2026 archive of 10 high-retention vertical reels (9:16, 1080×1920) produced for Rendez-Vous, Bloom, Tarabichi Ortho, UPCELLRO, Beauty Trick, and Axion Shield."
    },
    ar: {
      title: "أرشيف ريلز ٢٠٢٦ — تجاري وطبي",
      cat: "شوريل · ٢٠٢٦",
      client: "مختارات عملاء الخليج ومصر",
      role: "مونتاج وموشن وVFX وتلوين",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "تجميعة ٢٠٢٦ تضم ١٠ ريلز طولية عالية الاحتفاظ للعيادات الطبية والتجميلية والبراندات التجارية: Rendez-Vous، Bloom، Tarabichi، UPCELLRO، Beauty Trick، وAxion Shield."
    }
  },
  {
    id: "rendez-vous",
    aspect: "vertical",
    accent: "#E6C999",
    categories: ["medical"],
    cover: "assets/behance/rendez-vous.jpg",
    behance: "https://www.behance.net/gallery/260276361/Rendez-Vous-Aesthetics-Skin-IV-Drip-Reels",
    videos: [
      { label: "Jalupro Reel", url: "assets/videos/reels/r01-jalupro.mp4" },
      { label: "NAD+ IV Drip", url: "assets/videos/reels/r02-ivdrip.mp4" }
    ],
    en: {
      title: "Rendez-Vous Aesthetics — Skin & IV Drip",
      cat: "AESTHETICS · KSA",
      client: "Rendez-Vous Aesthetics & Dermatology",
      role: "Editing, Color & Typography",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "Two warm, editorial luxury vertical reels highlighting the Jalupro skin booster treatment and NAD+ IV drip wellness experience."
    },
    ar: {
      title: "Rendez-Vous — ريلز العناية بالبشرة وIV Drip",
      cat: "تجميل · السعودية",
      client: "Rendez-Vous Aesthetics & Dermatology",
      role: "مونتاج وتلوين وتايبوجرافي",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "فيديوهان طوليان بأسلوب فاخر ودافئ يبرزان جلسات Jalupro وتجربة NAD+ IV Drip داخل العيادة."
    }
  },
  {
    id: "tarabichi",
    aspect: "vertical",
    accent: "#3B82F6",
    categories: ["medical"],
    cover: "assets/behance/tarabichi.jpg",
    behance: "https://www.behance.net/gallery/260277499/Tarabichi-Ortho-Bilingual-Medical-Motion-Reels",
    videos: [
      { label: "Knee Types", url: "assets/videos/reels/r05-tarabichi-knee.mp4" },
      { label: "Nerve Cooling vs RF", url: "assets/videos/reels/r06-tarabichi-rf.mp4" }
    ],
    en: {
      title: "Dr. Mohammed El Fekky — Tarabichi Ortho",
      cat: "ORTHOPEDIC · KSA",
      client: "Dr. Mohammed El Fekky (Tarabichi)",
      role: "Medical Motion & Bilingual Subs",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "Bilingual Arabic & English medical reels combining 3D anatomical visuals, depth kinetic typography, and glassmorphic comparison UI cards."
    },
    ar: {
      title: "د. محمد الفقي — طرابيشي للعظام",
      cat: "جراحة عظام · السعودية",
      client: "د. محمد الفقي (طرابيشي للعظام)",
      role: "موشن طبي وترجمة ثنائية اللغة",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "ريلز طبية بالعربية والإنجليزية تدمج مجسمات تشريحية ثلاثية الأبعاد وتايبوجرافي متحرك وكروت مقارنة واضحة."
    }
  },
  {
    id: "beauty-trick",
    aspect: "vertical",
    accent: "#FF8A5B",
    categories: ["medical", "commercial"],
    cover: "assets/behance/beauty-trick.jpg",
    behance: "https://www.behance.net/gallery/260278719/Beauty-Trick-Medical-Center-Launch-Reel",
    videos: [
      { label: "Launch Reel (0:42)", url: "assets/videos/reels/r09-beauty-trick.mp4" }
    ],
    en: {
      title: "Beauty Trick Medical Center — Launch Reel",
      cat: "CLINIC LAUNCH · UAE",
      client: "Beauty Trick Medical Center",
      role: "AI Establishing, Edit & Lower-Third",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "Cinematic specialist onboarding reel featuring a golden-hour AI aerial establishing shot, luxury vehicle arrival, and Arabic lower-third graphics."
    },
    ar: {
      title: "مركز Beauty Trick الطبي — ريل إطلاق",
      cat: "إطلاق عيادة · الإمارات",
      client: "Beauty Trick Medical Center",
      role: "لقطات AI جوية ومونتاج وLower-Third",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "ريل إطلاق سينمائي يبدأ بلقطة جوية بالذكاء الاصطناعي وقت الغروب ووصول احترافي وبطاقات تعريف عربية أنيقة."
    }
  },
  {
    id: "upcellro",
    aspect: "vertical",
    accent: "#A855F7",
    categories: ["commercial", "medical"],
    cover: "assets/behance/upcellro.jpg",
    behance: "https://www.behance.net/gallery/260278391/UPCELLRO-NAD-Two-Part-VFX-Skincare-Reels",
    videos: [
      { label: "Part 01 — Teaser", url: "assets/videos/reels/r07-upcellro-p1.mp4" },
      { label: "Part 02 — VFX Reveal", url: "assets/videos/reels/r08-upcellro-p2.mp4" }
    ],
    en: {
      title: "UPCELLRO NAD+ — VFX Skincare Funnel",
      cat: "VFX & AI · CAMPAIGN",
      client: "UPCELLRO",
      role: "VFX Compositing & Editing",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "Two-part Instagram reel funnel with tracked skin-texture callouts, cliffhanger transition, and glowing purple particle VFX product reveal."
    },
    ar: {
      title: "UPCELLRO NAD+ — حملة VFX ثنائية الأجزاء",
      cat: "VFX وذكاء اصطناعي",
      client: "UPCELLRO",
      role: "دمج VFX ومونتاج إبداعي",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "حملة من جزأين مترابطين: الأول تشويقي بكتابات متتبّعة للحركة، والثاني يكشف المنتج بمؤثرات جزيئات ضوئية بنفسجية."
    }
  },
  {
    id: "axion-shield",
    aspect: "vertical",
    accent: "#EF4444",
    categories: ["commercial"],
    cover: "assets/behance/axion-shield.jpg",
    behance: "https://www.behance.net/gallery/260279093/Axion-Shield-Golden-Warranty-PPF-Commercial",
    videos: [
      { label: "PPF Ad (0:28)", url: "assets/videos/reels/r10-axion-shield.mp4" }
    ],
    en: {
      title: "Axion Shield — Golden Warranty PPF Ad",
      cat: "COMMERCIAL · KSA",
      client: "Axion Shield",
      role: "Commercial Cut & Arabic Captions",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "28-second high-impact automotive protection film commercial with dark studio hook, bold red/white kinetic captions, and macro b-roll."
    },
    ar: {
      title: "Axion Shield — إعلان الضمان الذهبي PPF",
      cat: "تجاري سيارات · السعودية",
      client: "Axion Shield",
      role: "مونتاج إعلاني وكابشنز عربية",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "إعلان تجاري ٢٨ ثانية لحماية السيارات بهوك داكن قوي وكابشنز عربية حادة باللون الأحمر والأبيض ولقطات ماكرو سريعة."
    }
  },
  {
    id: "bloom-clinic",
    aspect: "vertical",
    accent: "#22D3EE",
    categories: ["medical"],
    cover: "assets/behance/bloom-clinic.jpg",
    behance: "https://www.behance.net/gallery/260277009/Bloom-Medical-Clinic-Skincare-One-Night-Shot",
    videos: [
      { label: "Reel 01 — Skincare", url: "assets/videos/reels/r03-bloom-bio.mp4" },
      { label: "Reel 02 — One Night Shot", url: "assets/videos/reels/r04-bloom-night.mp4" }
    ],
    en: {
      title: "Bloom Clinic — Skincare & One Night Shot",
      cat: "DERMATOLOGY · KSA",
      client: "Bloom Medical Clinic",
      role: "Editing, Motion & Audio Polish",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "Dermatologist-led educational and treatment reels blending glowing Arabic kinetic type, tactile kit unboxing, and clinical b-roll."
    },
    ar: {
      title: "Bloom Clinic — العناية بالبشرة وOne Night Shot",
      cat: "جلدية وتجميل · السعودية",
      client: "Bloom Medical Clinic",
      role: "مونتاج وموشن وتنقية صوت",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "زوج من الريلز التعليمية والترويجية بكتابات عربية مضيئة ولقطات فتح العبوات والعمل السريري الدقيق."
    }
  },
  {
    id: "change-management",
    aspect: "horizontal",
    accent: "#F5B841",
    categories: ["corporate"],
    cover: "assets/behance/change-cover.jpg",
    behance: "https://www.behance.net/gallery/248513187/Change-Management-Series-Short-Form-Video-Editing",
    videos: [],
    en: {
      title: "Change Management Series",
      cat: "CORPORATE · EGYPT / KSA",
      client: "IVORY Training",
      role: "Senior Video Editor & Motion",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "Short-form corporate training series with strong 3-second hooks, cohesive Arabic lower-thirds, dynamic transitions, and clean subtitles."
    },
    ar: {
      title: "سلسلة إدارة التغيير",
      cat: "شركات وتدريب · IVORY",
      client: "IVORY Training",
      role: "مونتير رئيسي وموشن",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "سلسلة تدريبية قصيرة تبدأ بهوك ٣ ثوانٍ وانتقالات سلسة وبطاقات سفلية عربية وترجمات واضحة."
    }
  },
  {
    id: "six-sigma",
    aspect: "horizontal",
    accent: "#D9FF00",
    categories: ["corporate"],
    cover: "assets/behance/six-sigma-cover.jpg",
    behance: "https://www.behance.net/gallery/245246503/Six-Sigma-Course-Intro",
    videos: [],
    en: {
      title: "Six Sigma Course Intro",
      cat: "E-LEARNING · EGYPT",
      client: "E3mel Business Academy",
      role: "Editing, Motion & Sound Design",
      tools: "Premiere Pro · After Effects · Audition",
      summary: "High-impact corporate training intro pairing cinematic sound design, crisp titles, sharp cuts, and synchronized pacing."
    },
    ar: {
      title: "مقدمة كورس Six Sigma",
      cat: "تعليم إلكتروني · مصر",
      client: "E3mel Business Academy",
      role: "مونتاج وموشن وهندسة صوت",
      tools: "Premiere Pro · After Effects · Audition",
      summary: "مقدمة احترافية لكورس تدريبي تجمع تصميم الصوت السينمائي مع تقطيع سريع وحركة متناسقة."
    }
  },
  {
    id: "knee-surgery",
    aspect: "horizontal",
    accent: "#22D3EE",
    categories: ["medical"],
    cover: "assets/behance/knee-cover.jpg",
    behance: "https://www.behance.net/gallery/251199885/Social-Media-Campaign-for-Knee-Surgery-Specialist",
    videos: [],
    en: {
      title: "Knee Surgery Specialist Campaign",
      cat: "MEDICAL · CAMPAIGN",
      client: "Orthopedic Surgeon",
      role: "Reels Editing & Campaign Visuals",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "Complete orthopedic social campaign pairing educational patient-awareness reels with clean promotional visuals."
    },
    ar: {
      title: "حملة استشاري جراحة الركبة",
      cat: "حملة طبية · ريلز وتصميم",
      client: "استشاري جراحة عظام",
      role: "مونتاج ريلز وتصميم حملة",
      tools: "Premiere Pro · After Effects · Photoshop",
      summary: "حملة سوشيال ميديا متكاملة تجمع بين ريلز التوعية الطبية وتصميمات إعلانية واضحة لزيادة ثقة المرضى."
    }
  }
];

const EXTRA_PROJECTS = [
  // ---- AI VIDEO PRODUCTION (6 vertical 9:16 MP4s) ----
  {
    id: "ai-civil", group: "ai", aspect: "vertical", accent: "#22D3EE",
    cover: "assets/thumbs/ai-civil.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "AI Reel (0:44)", url: "assets/videos/extra/ai-civil.mp4" }],
    en: { title: "Civil Defense Safety Course", cat: "AI VIDEO · KSA", client: "ESI Training Institute", role: "AI Video Generation, Edit & Captions", tools: "AI Video · Premiere Pro · After Effects", summary: "Hyper-realistic AI-generated safety training reel featuring fire-safety demonstrations and clear Arabic captions." },
    ar: { title: "كورس الحماية المدنية", cat: "فيديو AI · السعودية", client: "معهد علوم الهندسة العالي", role: "توليد فيديو AI ومونتاج وترجمة", tools: "AI Video · Premiere Pro · After Effects", summary: "إعلان تدريبي كامل بالذكاء الاصطناعي يستعرض إرشادات السلامة المدنية ومكافحة الحرائق بواقعية عالية." }
  },
  {
    id: "ai-umrah", group: "ai", aspect: "vertical", accent: "#E6C999",
    cover: "assets/thumbs/ai-umrah.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "AI Reel (0:39)", url: "assets/videos/extra/ai-umrah.mp4" }],
    en: { title: "Abu Kashef — Umrah Campaign", cat: "AI VIDEO · TRAVEL", client: "Abu Kashef Travel", role: "AI Cinematography & Edit", tools: "AI Video · Premiere Pro · Audition", summary: "Emotional AI-generated travel storytelling reel capturing the journey from flight takeoff to Umrah." },
    ar: { title: "أبو كاشف — حملة العمرة", cat: "فيديو AI · سياحة دينية", client: "شركة أبو كاشف", role: "إخراج بصري بالذكاء الاصطناعي ومونتاج", tools: "AI Video · Premiere Pro · Audition", summary: "إعلان رحلات عمرة مولّد بالذكاء الاصطناعي يجمع الإحساس الروحاني بسرد بصري دافئ ومونتاج سينمائي." }
  },
  {
    id: "ai-interior", group: "ai", aspect: "vertical", accent: "#FF8A5B",
    cover: "assets/thumbs/ai-interior.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "AI Reel (1:20)", url: "assets/videos/extra/ai-interior.mp4" }],
    en: { title: "Interior Design Diploma", cat: "AI VIDEO · KSA", client: "ESI Training Institute", role: "AI Scenes, Edit & Motion", tools: "AI Video · Premiere Pro · After Effects", summary: "Aesthetic architectural AI commercial showcasing interior space planning concepts with smooth pacing." },
    ar: { title: "دبلومة التصميم الداخلي", cat: "فيديو AI · السعودية", client: "معهد علوم الهندسة العالي", role: "مشاهد AI ومونتاج وموشن", tools: "AI Video · Premiere Pro · After Effects", summary: "إعلان بصري أنيق بالذكاء الاصطناعي لدبلومة التصميم الداخلي وتخطيط المساحات المعمارية." }
  },
  {
    id: "ai-step", group: "ai", aspect: "vertical", accent: "#D9FF00",
    cover: "assets/thumbs/ai-step.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "AI Reel (0:48)", url: "assets/videos/extra/ai-step.mp4" }],
    en: { title: "STEP Exam Preparation", cat: "AI VIDEO · EDTECH", client: "ESI Training Institute", role: "AI Visuals, Pacing & Captions", tools: "AI Video · Premiere Pro · After Effects", summary: "Story-driven AI ad targeting students preparing for the STEP English proficiency exam." },
    ar: { title: "دورة التحضير لاختبار STEP", cat: "فيديو AI · تعليمي", client: "معهد علوم الهندسة العالي", role: "مشاهد AI ومونتاج وكابشنز", tools: "AI Video · Premiere Pro · After Effects", summary: "فيديو إعلاني بالذكاء الاصطناعي موجه للطلاب للاستعداد لاختبار اللغة الإنجليزية STEP." }
  },
  {
    id: "ai-video1", group: "ai", aspect: "vertical", accent: "#3B82F6",
    cover: "assets/thumbs/ai-video1.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "AI Reel (0:58)", url: "assets/videos/extra/ai-video1.mp4" }],
    en: { title: "Engineering & Field Safety", cat: "AI VIDEO · INDUSTRIAL", client: "AI Commercial Concept", role: "AI Production & Color", tools: "AI Video · Premiere Pro · Resolve", summary: "Realistic outdoor construction & engineering campaign generated seamlessly via AI video tools." },
    ar: { title: "الهندسة والسلامة الميدانية", cat: "فيديو AI · صناعي", client: "إعلان تجاري بالـ AI", role: "إنتاج بالذكاء الاصطناعي وتلوين", tools: "AI Video · Premiere Pro · Resolve", summary: "مشاهد هندسية وميدانية واقعية مولدة بالكامل بالذكاء الاصطناعي مع معالجة لونية متوازنة." }
  },
  {
    id: "ai-video2", group: "ai", aspect: "vertical", accent: "#A855F7",
    cover: "assets/thumbs/ai-video2.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "AI Reel (0:50)", url: "assets/videos/extra/ai-video2.mp4" }],
    en: { title: "Aerial Highway Infrastructure", cat: "AI VIDEO · AERIAL", client: "AI Commercial Concept", role: "AI Drone Shots & Sound", tools: "AI Video · Premiere Pro · Audition", summary: "Drone-style desert highway establishing shots built with generative AI and crisp editorial sound." },
    ar: { title: "طرق ومشروعات بنية تحتية", cat: "فيديو AI · تصوير جوي", client: "إعلان تجاري بالـ AI", role: "لقطات جوية AI وهندسة صوت", tools: "AI Video · Premiere Pro · Audition", summary: "لقطات جوية بطابع درون لطرق صحراوية سريعة مصنوعة بالذكاء الاصطناعي ومونتاج احترافي." }
  },

  // ---- MOTION GRAPHICS (4 videos) ----
  {
    id: "motion-tech", group: "motion", aspect: "horizontal", accent: "#D9FF00",
    cover: "assets/thumbs/motion-tech.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "Motion Promo (0:32)", url: "assets/videos/extra/motion-tech.mp4" }],
    en: { title: "8 Practical Diplomas Promo", cat: "MOTION GRAPHICS", client: "E3mel Business Academy", role: "Motion Design & Sound Sync", tools: "After Effects · Premiere Pro", summary: "Dynamic 3D carousel motion graphic showcasing 8 career-focused diplomas with tight audio sync." },
    ar: { title: "برومو ٨ دبلومات عملية", cat: "موشن جرافيك", client: "E3mel Business Academy", role: "موشن جرافيك ومزامنة صوت", tools: "After Effects · Premiere Pro", summary: "برومو موشن جرافيك بحركة ثلاثية الأبعاد يستعرض أهم ٨ دبلومات عملية." }
  },
  {
    id: "motion-script3", group: "motion", aspect: "horizontal", accent: "#22D3EE",
    cover: "assets/thumbs/motion-script3.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "Explainer (1:19)", url: "assets/videos/extra/motion-script3.mp4" }],
    en: { title: "MBA & DBA Programs Explainer", cat: "MOTION EXPLAINER", client: "E3mel Business Academy", role: "Motion Graphics & Grade", tools: "After Effects · Premiere Pro", summary: "Clean Arabic explainer comparing Professional Master's and Doctorate business tracks." },
    ar: { title: "موشن الماجستير والدكتوراه المهنية", cat: "موشن توضيحي", client: "E3mel Business Academy", role: "موشن جرافيك وتلوين", tools: "After Effects · Premiere Pro", summary: "فيديو موشن جرافيك واضح يشرح الفرق بين برنامجي MBA وDBA المهنيين." }
  },
  {
    id: "motion-webdesign", group: "motion", aspect: "horizontal", accent: "#A855F7",
    cover: "assets/thumbs/motion-webdesign.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "Motion Intro (0:37)", url: "assets/videos/extra/motion-webdesign.mp4" }],
    en: { title: "Web Design & Instructors Motion", cat: "MOTION GRAPHICS", client: "E3mel Business Academy", role: "UI Motion & Compositing", tools: "After Effects · Illustrator", summary: "Sleek glassmorphic UI cards animating instructor lineups and course curriculum highlights." },
    ar: { title: "موشن دبلومة تصميم المواقع", cat: "موشن جرافيك", client: "E3mel Business Academy", role: "تحريك واجهات وموشن", tools: "After Effects · Illustrator", summary: "تصميم وتحريك كروت زجاجية أنيقة لعرض المحاضرين ومحتوى دبلومة تصميم المواقع." }
  },
  {
    id: "motion-tiktok", group: "motion", aspect: "vertical", accent: "#3B82F6",
    cover: "assets/thumbs/motion-tiktok.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "9:16 Ad (0:15)", url: "assets/videos/extra/motion-tiktok.mp4" }],
    en: { title: "Ajman Univ. × E3mel Accounting Ad", cat: "MOTION AD · 9:16", client: "E3mel × Ajman University", role: "Short-Form Motion & SFX", tools: "After Effects · Audition", summary: "Punchy 15-second vertical TikTok/Reels motion ad promoting the certified Accounting Diploma." },
    ar: { title: "دبلومة المحاسبة — جامعة عجمان", cat: "إعلان موشن · 9:16", client: "إعمل بيزنس × جامعة عجمان", role: "موشن سريع ومؤثرات صوتية", tools: "After Effects · Audition", summary: "إعلان طولي سريع (١٥ ثانية) لدبلومة المحاسبة المعتمدة من جامعة عجمان." }
  },

  // ---- NEW DOCUMENTARY & COURSE INTROS (4 videos) ----
  {
    id: "new-khaled-intro", group: "new", aspect: "horizontal", accent: "#F5B841",
    cover: "assets/thumbs/new-khaled-intro.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "Course Intro (2:04)", url: "assets/videos/extra/new-khaled-intro.mp4" }],
    en: { title: "Dr. Khaled Awad — Supply Chain Intro", cat: "COURSE INTRO · 16:9", client: "E3mel Business Academy", role: "Editing, Compositing & Sound", tools: "Premiere Pro · After Effects · Audition", summary: "Full 2-minute corporate course opener highlighting 25+ years of credit and supply chain leadership." },
    ar: { title: "د. خالد عوض — مقدمة سلاسل الإمداد", cat: "مقدمة كورس · 16:9", client: "E3mel Business Academy", role: "مونتاج ودمج وهندسة صوت", tools: "Premiere Pro · After Effects · Audition", summary: "مقدمة كورس متكاملة تبرز خبرة تتجاوز ٢٥ عاماً في الائتمان وسلاسل الإمداد." }
  },
  {
    id: "new-mk-sawiris", group: "new", aspect: "vertical", accent: "#EF4444",
    cover: "assets/thumbs/new-mk-sawiris.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "Story Reel (1:34)", url: "assets/videos/extra/new-mk-sawiris.mp4" }],
    en: { title: "Sawiris Family — Business Story", cat: "STORY REEL · 9:16", client: "E3mel Business Academy", role: "Short-Form Edit & Sound", tools: "Premiere Pro · After Effects", summary: "Engaging talking-head business storytelling reel unpacking Egypt's Sawiris family legacy." },
    ar: { title: "محمد خالد — قصة عائلة ساويرس", cat: "قصة أعمال · 9:16", client: "E3mel Business Academy", role: "مونتاج ريلز وهندسة صوت", tools: "Premiere Pro · After Effects", summary: "ريل سرد قصصي سريع يستعرض رحلة نجاح عائلة ساويرس في عالم الأعمال." }
  },
  {
    id: "new-mk-saudi", group: "new", aspect: "vertical", accent: "#22D3EE",
    cover: "assets/thumbs/new-mk-saudi.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "Reel (1:02)", url: "assets/videos/extra/new-mk-saudi.mp4" }],
    en: { title: "Entertainment in Saudi Arabia", cat: "REEL · KSA MARKET", client: "E3mel Business Academy", role: "Editing & Motion Callouts", tools: "Premiere Pro · After Effects", summary: "Sharp editorial reel covering the rapid transformation of Saudi Arabia's entertainment sector." },
    ar: { title: "الترفيه في السعودية — ريل", cat: "ريل · السوق السعودي", client: "E3mel Business Academy", role: "مونتاج وكروت موشن", tools: "Premiere Pro · After Effects", summary: "ريل تحليلي سريع يسلط الضوء على تطور قطاع الترفيه في المملكة العربية السعودية." }
  },
  {
    id: "new-mk-bio", group: "new", aspect: "vertical", accent: "#D9FF00",
    cover: "assets/thumbs/new-mk-bio.jpg",
    behance: "https://www.behance.net/abramnashat11",
    videos: [{ label: "Bio Reel (1:05)", url: "assets/videos/extra/new-mk-bio.mp4" }],
    en: { title: "Mohammed Khaled — #BIO Reel", cat: "PERSONAL BRAND · 9:16", client: "E3mel Business Academy", role: "Editing, Framing & Audio", tools: "Premiere Pro · Audition", summary: "Crisp personal-brand talking-head reel featuring corner motion lines and polished voiceover audio." },
    ar: { title: "محمد خالد — ريل تعريفي #BIO", cat: "براند شخصي · 9:16", client: "E3mel Business Academy", role: "مونتاج وتأطير وصوت", tools: "Premiere Pro · Audition", summary: "ريل تعريفي للعلامة الشخصية بإطارات حركة ناعمة ونقاء صوت احترافي." }
  }
];

const ALL_PROJECTS = [...PROJECTS, ...EXTRA_PROJECTS];

/* ---------------------------------------------------------------------
   I18N (EN / AR)
   --------------------------------------------------------------------- */
const I18N = {
  en: {
    "nav.clients": "Clients",
    "nav.work": "Work",
    "nav.ai": "AI Video",
    "nav.motion": "Motion",
    "nav.compare": "Grade",
    "nav.services": "Services",
    "nav.experience": "Experience",
    "nav.hire": "Hire Me",
    "lang.toggle": "عربي",
    "hero.avail": "Available for Freelance",
    "hero.role": "Film & Commercial Video Editor",
    "hero.lead": "Cairo-based editor turning raw footage into scroll-stopping 9:16 reels, Arabic & English kinetic motion, VFX product reveals, and medical & corporate stories across Egypt, UAE, and Saudi Arabia.",
    "hero.cta1": "Play 2026 Showreel",
    "hero.cta2": "Watch Projects",
    "hero.showLabel": "Showreel 2026 — 10 Selected Works",
    "hero.showAction": "PLAY REEL ▶",
    "wall.eyebrow": "Showreel 2026 · 10 Selected Works",
    "wall.cta": "Watch Full Reels With Sound ▶",
    "clients.eyebrow": "Trusted Across Egypt · UAE · KSA",
    "clients.title": "Clinics, Brands & Agencies",
    "clients.uae": "UAE · Aesthetic & Dental",
    "clients.ksa": "Saudi Arabia · Clinics & Brands",
    "clients.egy": "Egypt · Agencies & Academies",
    "work.eyebrow": "Selected Portfolio · 2026",
    "work.title": "Featured Projects",
    "work.sub": "Browse by industry and watch every project directly inside the page.",
    "filter.all": "All (10)",
    "filter.medical": "Medical & Aesthetics",
    "filter.commercial": "Commercial & VFX",
    "filter.corporate": "Corporate & Courses",
    "work.watch": "Watch",
    "ai.eyebrow": "Additional Expertise · Generative AI",
    "ai.title": "AI Video Production",
    "ai.sub": "Full commercial reels powered by AI cinematography, seamless Arabic voiceovers, captions, and post-production compositing.",
    "motion.eyebrow": "Motion Design & More Projects",
    "motion.title": "Motion Graphics & Series",
    "motion.sub": "Diploma promos, animated explainers, course intros, and editorial talking-head reels playing directly on-site.",
    "cmp.eyebrow": "Interactive Craft",
    "cmp.title": "Before / After Grade",
    "cmp.sub": "Drag the slider to compare flat camera Log footage against the finished grade and branded lower-third.",
    "cmp.modeGrade": "Color Grade",
    "cmp.modeSocial": "Branded Cut",
    "cmp.before": "RAW / LOG",
    "cmp.after": "FINAL GRADE",
    "cmp.b1": "Balanced skin tones across clinic & studio lighting",
    "cmp.b2": "Brand-matched commercial palettes (Gold, Cyan, Lime, Red)",
    "cmp.b3": "Safe-zone Arabic & English kinetic lower-thirds",
    "cmp.gfxRole": "Film & Commercial Editor · 2026",
    "svc.eyebrow": "Core Capabilities",
    "svc.title": "Services",
    "svc.1.t": "Short-Form & Commercial Editing",
    "svc.1.d": "High-retention 9:16 reels and commercial cuts engineered around 3-second hooks and pacing.",
    "svc.2.t": "Bilingual Motion Graphics",
    "svc.2.d": "Arabic & English kinetic typography, lower-thirds, and clean UI callouts in After Effects.",
    "svc.3.t": "VFX & AI-Assisted Reveals",
    "svc.3.d": "Product particle reveals, tracked callouts, and cinematic AI establishing shots & compositing.",
    "svc.4.t": "Color Grading",
    "svc.4.d": "Consistent skin tones and brand-matched looks from flat Log to crisp Rec.709 delivery.",
    "svc.5.t": "Audio Mastering",
    "svc.5.d": "Clean dialogue, music sync, subtle SFX hits, and balanced loudness across mobile speakers.",
    "svc.6.t": "Medical & Clinic Campaigns",
    "svc.6.d": "Trust-building visual storytelling tailored for aesthetic, dental, and orthopedic specialists.",
    "tools.eyebrow": "The Stack",
    "tools.title": "Tools by Craft",
    "tools.sub": "A streamlined post-production pipeline from rough cut to final delivery.",
    "tools.g1": "Editing & Delivery",
    "tools.g2": "Motion & VFX",
    "tools.g3": "Color & Audio",
    "tools.g4": "Visual Design",
    "exp.eyebrow": "About & Timeline",
    "exp.title": "Experience",
    "about.bio": "Film & Commercial Video Editor based in Cairo, Egypt. Helping medical & aesthetic clinics, educational academies, and commercial brands across Egypt, UAE, and Saudi Arabia build trust and drive action.",
    "about.f1k": "Markets",
    "about.f1v": "Egypt · UAE · KSA",
    "about.f2k": "Specialty",
    "about.f2v": "9:16 Reels, VFX & Medical",
    "about.f3k": "Status",
    "about.f3v": "Available for Freelance",
    "about.btn": "Book a Project",
    "exp.1.role": "Senior Video Editor",
    "exp.1.d": "Editing, motion design, and visual direction for corporate training and educational series in Saudi Arabia.",
    "exp.2.role": "Senior Video Editor",
    "exp.2.d": "Led short-form reels, course intros, and high-volume social video campaigns across diverse client verticals.",
    "exp.3.role": "Video Editor",
    "exp.3.tag": "Part-time",
    "exp.3.d": "Parallel client campaigns, course edits, and motion content delivered on tight deadlines.",
    "exp.4.role": "Video Editor",
    "exp.4.d": "Commercial editing, color grading, and sound design for UAE & regional agency brand accounts.",
    "voices.eyebrow": "Recommendations",
    "voices.title": "People & Reach",
    "voices.badge": "Colleague · Video Editor",
    "voices.role": "Video Editor · Worked with Abram for 1.5 years",
    "market.title": "Portfolio Footprint",
    "market.1": "Published Behance Galleries",
    "market.2": "Embedded Videos Ready Inline",
    "market.3": "Clinics, Brands & Agencies",
    "contact.eyebrow": "Direct Contact",
    "contact.title": "Ready for Your Next Project?",
    "contact.sub": "Open for freelance projects, monthly clinic/brand retainers, and commercial campaigns worldwide.",
    "contact.copy": "Copy",
    "contact.reply": "Replies within 24h",
    "contact.wa": "WhatsApp Me",
    "form.name": "Your Name",
    "form.type": "Project Type",
    "form.t1": "Monthly Clinic / Brand Reels",
    "form.t2": "Commercial / VFX Product Reveal",
    "form.t3": "Corporate / Course Series",
    "form.t4": "Single Reel / Intro",
    "form.msg": "Brief & Timeline",
    "form.phName": "Dr. Ahmed / Sara",
    "form.phMsg": "e.g. 8 monthly 9:16 reels for a dental clinic in Dubai...",
    "form.submit": "Send Brief via WhatsApp →",
    "form.note": "Opens a pre-filled WhatsApp message directly to +20 127 294 6168.",
    "modal.behance": "Full Case Study on Behance ↗",
    "modal.prev": "← Prev Project",
    "modal.next": "Next Project →",
    "modal.client": "Client",
    "modal.role": "Role",
    "modal.tools": "Tools",
    "toast.copied": "Email copied: borronashat11@gmail.com"
  },
  ar: {
    "nav.clients": "العملاء",
    "nav.work": "الأعمال",
    "nav.ai": "فيديو AI",
    "nav.motion": "موشن",
    "nav.compare": "التلوين",
    "nav.services": "الخدمات",
    "nav.experience": "الخبرات",
    "nav.hire": "تواصل معي",
    "lang.toggle": "EN",
    "hero.avail": "متاح لمشاريع جديدة",
    "hero.role": "مونتير فيديو ومصمم موشن جرافيك",
    "hero.lead": "أحوّل اللقطات الخام إلى محتوى مرئي عالي التأثير — ريلز احترافية، وموشن جرافيك ثنائي اللغة، ومؤثرات بصرية للمنتجات، وحملات طبية وتجارية لعلامات رائدة في مصر والإمارات والسعودية.",
    "hero.cta1": "شاهد شوريل ٢٠٢٦",
    "hero.cta2": "تصفّح الأعمال",
    "hero.showLabel": "شوريل ٢٠٢٦ — ١٠ أعمال مختارة",
    "hero.showAction": "تشغيل الشوريل ▶",
    "wall.eyebrow": "شوريل ٢٠٢٦ · ١٠ أعمال مختارة",
    "wall.cta": "مشاهدة الأعمال كاملة بالصوت ▶",
    "clients.eyebrow": "شركاء النجاح · مصر · الإمارات · السعودية",
    "clients.title": "عيادات وعلامات تجارية ووكالات",
    "clients.uae": "الإمارات · تجميل وأسنان",
    "clients.ksa": "السعودية · عيادات وبراندات",
    "clients.egy": "مصر · وكالات وأكاديميات",
    "work.eyebrow": "أعمال مختارة · ٢٠٢٦",
    "work.title": "المشاريع",
    "work.sub": "استعرض المشاريع حسب المجال، وشاهد كل فيديو مباشرة داخل الصفحة بجودة كاملة.",
    "filter.all": "الكل (١٠)",
    "filter.medical": "طبي وتجميل",
    "filter.commercial": "تجاري وVFX",
    "filter.corporate": "شركات وكورسات",
    "work.watch": "مشاهدة",
    "ai.eyebrow": "خبرة إضافية · الذكاء الاصطناعي",
    "ai.title": "إنتاج الفيديو بالذكاء الاصطناعي",
    "ai.sub": "إعلانات متكاملة مولّدة بتقنيات الذكاء الاصطناعي مع مونتاج سينمائي وهندسة صوت وكابشنز عربية احترافية.",
    "motion.eyebrow": "الموشن جرافيك ومشاريع إضافية",
    "motion.title": "الموشن جرافيك والسلاسل",
    "motion.sub": "إعلانات الدبلومات والفيديوهات التوضيحية ومقدمات الكورسات وريلز المحتوى المعرفي — جميعها جاهزة للمشاهدة مباشرة.",
    "cmp.eyebrow": "المعالجة البصرية",
    "cmp.title": "قبل وبعد التلوين",
    "cmp.sub": "اسحب المؤشر لمقارنة اللقطات الخام (Log) بالمعالجة اللونية النهائية والهوية البصرية.",
    "cmp.modeGrade": "تصحيح الألوان",
    "cmp.modeSocial": "كادر بهوية بصرية",
    "cmp.before": "خام / LOG",
    "cmp.after": "النتيجة النهائية",
    "cmp.b1": "توازن طبيعي للون البشرة في إضاءة العيادات والاستوديو",
    "cmp.b2": "ألوان تجارية متطابقة مع هوية كل براند",
    "cmp.b3": "عناوين سفلية عربية وإنجليزية داخل منطقة الأمان",
    "cmp.gfxRole": "مونتير فيديو وموشن · ٢٠٢٦",
    "svc.eyebrow": "المهارات الأساسية",
    "svc.title": "الخدمات",
    "svc.1.t": "مونتاج الريلز والإعلانات",
    "svc.1.d": "ريلز 9:16 وإعلانات تجارية مبنية على هوك أول ٣ ثوانٍ وإيقاع سريع يحافظ على المشاهدة.",
    "svc.2.t": "موشن جرافيك عربي وإنجليزي",
    "svc.2.d": "تايبوجرافي متحرك وعناوين سفلية وكروت معلومات واضحة باستخدام After Effects.",
    "svc.3.t": "VFX ولقطات AI سينمائية",
    "svc.3.d": "إظهار المنتجات بمؤثرات الجزيئات، وتتبع الحركة، ولقطات تأسيسية بالذكاء الاصطناعي.",
    "svc.4.t": "تصحيح الألوان",
    "svc.4.d": "توحيد الألوان وتوازن البشرة من ملفات Log الخام لتسليم احترافي جاهز للنشر.",
    "svc.5.t": "هندسة الصوت",
    "svc.5.d": "تنقية الصوت، مزامنة الموسيقى، مؤثرات خفيفة، ووزن الصوت لوضوح كامل على الموبايل.",
    "svc.6.t": "حملات العيادات والمحتوى الطبي",
    "svc.6.d": "محتوى بصري يبني الثقة مخصص لعيادات التجميل والأسنان وجراحة العظام.",
    "tools.eyebrow": "منظومة العمل",
    "tools.title": "البرامج حسب التخصص",
    "tools.sub": "أدوات احترافية متكاملة تقود كل مشروع من المونتاج حتى التسليم النهائي.",
    "tools.g1": "المونتاج والتصدير",
    "tools.g2": "الموشن وVFX",
    "tools.g3": "الألوان والصوت",
    "tools.g4": "التصميم البصري",
    "exp.eyebrow": "نبذة ومسيرة مهنية",
    "exp.title": "الخبرات",
    "about.bio": "مونتير فيديو ومصمم موشن جرافيك مقيم في القاهرة. أساعد العيادات الطبية والتجميلية والأكاديميات والعلامات التجارية في مصر والإمارات والسعودية على صناعة محتوى بصري يبني الثقة ويحقق نتائج ملموسة.",
    "about.f1k": "الأسواق",
    "about.f1v": "مصر · الإمارات · السعودية",
    "about.f2k": "التخصص",
    "about.f2v": "ريلز 9:16 وVFX ومحتوى طبي",
    "about.f3k": "الحالة",
    "about.f3v": "متاح لمشاريع جديدة",
    "about.btn": "احجز مشروعك",
    "exp.1.role": "Senior Video Editor",
    "exp.1.d": "مونتاج وموشن ديزاين وتوجيه بصري لسلاسل التدريب والمحتوى المؤسسي في السعودية.",
    "exp.2.role": "Senior Video Editor",
    "exp.2.d": "قيادة تنفيذ الريلز ومقدمات الكورسات وحملات الفيديو القصيرة لعدد متنوع من العملاء.",
    "exp.3.role": "Video Editor",
    "exp.3.tag": "دوام جزئي",
    "exp.3.d": "حملات إضافية ومونتاج كورسات وموشن جرافيك بالتوازي وبالتزام كامل بالمواعيد.",
    "exp.4.role": "Video Editor",
    "exp.4.d": "مونتاج تجاري وتلوين وهندسة صوت لعملاء الوكالات في الإمارات والمنطقة.",
    "voices.eyebrow": "التوصيات",
    "voices.title": "آراء وأرقام",
    "voices.badge": "زميلة عمل · مونتيرة فيديو",
    "voices.role": "مونتيرة فيديو · عملت مع أبرام لمدة سنة ونصف",
    "market.title": "ملخص الأعمال",
    "market.1": "مشروع منشور على بيهانس",
    "market.2": "فيديو جاهز للمشاهدة داخل الموقع",
    "market.3": "عيادة وعلامة تجارية ووكالة",
    "contact.eyebrow": "تواصل مباشر",
    "contact.title": "لنصنع عملك القادم",
    "contact.sub": "متاح للمشاريع الفردية، والعقود الشهرية للعيادات والعلامات التجارية، والحملات الإعلانية.",
    "contact.copy": "نسخ",
    "contact.reply": "يرد خلال ٢٤ ساعة",
    "contact.wa": "واتساب مباشر",
    "form.name": "الاسم",
    "form.type": "نوع المشروع",
    "form.t1": "باقة ريلز شهرية لعيادة / علامة تجارية",
    "form.t2": "إعلان تجاري / VFX للمنتج",
    "form.t3": "سلسلة شركات أو كورسات",
    "form.t4": "ريل واحد أو مقدمة",
    "form.msg": "التفاصيل والجدول الزمني",
    "form.phName": "د. أحمد / سارة",
    "form.phMsg": "مثال: باقة شهرية من ٨ ريلز لعيادة تجميل في دبي...",
    "form.submit": "إرسال التفاصيل عبر واتساب ←",
    "form.note": "يفتح رسالة واتساب جاهزة وموجّهة مباشرة إلى +20 127 294 6168.",
    "modal.behance": "عرض المشروع كاملاً على Behance ↗",
    "modal.prev": "المشروع السابق →",
    "modal.next": "← المشروع التالي",
    "modal.client": "العميل",
    "modal.role": "الدور",
    "modal.tools": "البرامج",
    "toast.copied": "تم نسخ الإيميل: borronashat11@gmail.com"
  }
};

let currentLang = "en";
let currentProjectId = null;
let currentVideoIdx = 0;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* Render project cards dynamically from PROJECTS */
function renderProjects() {
  const grid = $("#workGrid");
  grid.innerHTML = PROJECTS.map(p => {
    const c = p[currentLang];
    const countTxt = p.videos.length > 1
      ? (currentLang === "ar" ? `${p.videos.length} فيديوهات` : `${p.videos.length} VIDEOS`)
      : p.videos.length === 1
        ? (currentLang === "ar" ? "فيديو واحد" : "1 VIDEO")
        : "CASE STUDY";
    return `
      <button type="button" class="project-card" data-open="${p.id}" data-cats="${p.categories.join(" ")}" style="--p-accent:${p.accent}">
        <div class="card-media">
          <img src="${p.cover}" decoding="async" alt="${c.title} — ${c.client}" />
          <div class="hover-play" aria-hidden="true">
            <span class="hover-play-circle">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <span class="card-cat">${c.cat}</span>
            <span class="card-count">${countTxt}</span>
          </div>
          <h3>${c.title}</h3>
          <div class="card-foot">
            <span>${c.client}</span>
            <span class="play-txt">${I18N[currentLang]["work.watch"]} ▶</span>
          </div>
        </div>
      </button>
    `;
  }).join("");

  $$("[data-open]", grid).forEach(btn => {
    btn.addEventListener("click", () => openProject(btn.dataset.open, 0));
  });
  applyFilter(activeFilter);
  renderExtraSections();
}

function renderExtraSections() {
  const aiGrid = $("#aiGrid");
  if (aiGrid) {
    aiGrid.innerHTML = EXTRA_PROJECTS.filter(p => p.group === "ai").map(p => {
      const c = p[currentLang];
      return `
        <button type="button" class="ai-card" data-open-extra="${p.id}">
          <div class="ai-media">
            <img src="${p.cover}" loading="lazy" decoding="async" alt="${c.title}" />
            <div class="hover-play" aria-hidden="true">
              <span class="hover-play-circle" style="background:#D9FF00"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
            </div>
          </div>
          <div class="ai-body">
            <span class="ai-tag">${c.cat}</span>
            <h3>${c.title}</h3>
            <span class="sub">${c.client}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  const mGrid = $("#motionGrid");
  if (mGrid) {
    const landscapeExtras = EXTRA_PROJECTS.filter(p => p.group !== "ai" && p.aspect === "horizontal");
    mGrid.innerHTML = landscapeExtras.map(p => {
      const c = p[currentLang];
      return `
        <button type="button" class="extra-card" data-open-extra="${p.id}">
          <div class="extra-media">
            <img src="${p.cover}" loading="lazy" decoding="async" alt="${c.title}" />
            <div class="hover-play" aria-hidden="true">
              <span class="hover-play-circle" style="background:${p.accent}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
            </div>
          </div>
          <div class="extra-body">
            <span class="ai-tag" style="color:${p.accent}">${c.cat}</span>
            <h3>${c.title}</h3>
            <span class="sub">${c.client} · ${I18N[currentLang]["work.watch"]} ▶</span>
          </div>
        </button>
      `;
    }).join("");
  }

  const nGrid = $("#newReelsGrid");
  if (nGrid) {
    const verticalExtras = EXTRA_PROJECTS.filter(p => p.group !== "ai" && p.aspect === "vertical");
    nGrid.innerHTML = verticalExtras.map(p => {
      const c = p[currentLang];
      return `
        <button type="button" class="extra-card" data-open-extra="${p.id}">
          <div class="extra-media tall">
            <img src="${p.cover}" loading="lazy" decoding="async" alt="${c.title}" />
            <div class="hover-play" aria-hidden="true">
              <span class="hover-play-circle" style="background:${p.accent}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
            </div>
          </div>
          <div class="extra-body">
            <span class="ai-tag" style="color:${p.accent}">${c.cat}</span>
            <h3>${c.title}</h3>
            <span class="sub">${c.client} · ${I18N[currentLang]["work.watch"]} ▶</span>
          </div>
        </button>
      `;
    }).join("");
  }

  $$("[data-open-extra]").forEach(btn => {
    btn.addEventListener("click", () => openProject(btn.dataset.openExtra, 0));
  });
}

let activeFilter = "all";
function applyFilter(filter) {
  activeFilter = filter;
  $$(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === filter));
  $$(".project-card").forEach(card => {
    const cats = (card.dataset.cats || "").split(" ");
    card.hidden = filter !== "all" && !cats.includes(filter);
  });
}
$$(".filter-btn").forEach(btn => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));

/* Language switch */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach(el => {
    const v = I18N[lang][el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });

  $("#fName").placeholder = I18N[lang]["form.phName"];
  $("#fMsg").placeholder = I18N[lang]["form.phMsg"];

  renderProjects();
  if (currentProjectId) populateModal(currentProjectId, currentVideoIdx);
}
$("#langToggle").addEventListener("click", () => applyLanguage(currentLang === "en" ? "ar" : "en"));

/* Scroll playhead & live timecode */
const hdr = $("#hdr"), playhead = $("#playhead"), timecodeEl = $("#timecode");
const pad = n => String(n).padStart(2, "0");
function updateScrollUI() {
  const y = window.scrollY;
  hdr.classList.toggle("scrolled", y > 24);
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (y / max) * 100));
  if (playhead) playhead.style.width = `${pct}%`;
  const sec = Math.round((pct / 100) * 120);
  if (timecodeEl) timecodeEl.textContent = `00:${pad(Math.floor(sec / 60))}:${pad(sec % 60)}:${pad(Math.floor(y % 25))}`;
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

/* Mobile menu */
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
});
$$("a", menu).forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}));

/* Inline Multi-Video Adobe CCV Modal */
const modal = $("#modal");
const modalDialog = $("#modalDialog");
const modalStage = $("#modalStage");
const videoSwitcher = $("#videoSwitcher");
const modalClose = $("#modalClose");

function loadVideoFrame(url, title, poster, behanceUrl) {
  if (!url) {
    modalStage.innerHTML = `
      <img src="${poster}" alt="${title}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.45)" />
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center">
        <a href="${behanceUrl}" target="_blank" rel="noopener" class="btn btn-primary">${I18N[currentLang]["modal.behance"]}</a>
      </div>
    `;
  } else if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) {
    modalStage.innerHTML = `<video src="${url}" poster="${poster}" controls autoplay playsinline preload="auto" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#08080A"></video>`;
  } else {
    modalStage.innerHTML = `<iframe src="${url}" title="${title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="eager"></iframe>`;
  }
}

function populateModal(id, vIdx = 0) {
  const idx = ALL_PROJECTS.findIndex(p => p.id === id);
  if (idx === -1) return;
  const p = ALL_PROJECTS[idx];
  const c = p[currentLang];
  const hasVideos = p.videos && p.videos.length > 0;
  currentVideoIdx = hasVideos ? Math.min(Math.max(0, vIdx), p.videos.length - 1) : 0;

  modalDialog.style.setProperty("--p-accent", p.accent || "#D9FF00");
  modalStage.classList.toggle("vertical", p.aspect === "vertical" && hasVideos);
  $("#modalTag").textContent = c.cat;
  $("#modalTitle").textContent = c.title;
  $("#modalDesc").textContent = c.summary;
  $("#modalClient").textContent = c.client;
  $("#modalRole").textContent = c.role;
  $("#modalTools").textContent = c.tools;
  $("#modalBehance").href = p.behance;

  if (hasVideos) {
    loadVideoFrame(p.videos[currentVideoIdx].url, `${c.title} — ${p.videos[currentVideoIdx].label}`, p.cover, p.behance);
  } else {
    loadVideoFrame("", c.title, p.cover, p.behance);
  }

  if (hasVideos && p.videos.length > 1) {
    videoSwitcher.hidden = false;
    videoSwitcher.innerHTML = p.videos.map((v, i) =>
      `<button type="button" class="ep-btn ${i === currentVideoIdx ? "active" : ""}" data-vidx="${i}">${v.label}</button>`
    ).join("");
    $$(".ep-btn", videoSwitcher).forEach(b => {
      b.addEventListener("click", () => {
        currentVideoIdx = Number(b.dataset.vidx);
        $$(".ep-btn", videoSwitcher).forEach(x => x.classList.toggle("active", x === b));
        loadVideoFrame(p.videos[currentVideoIdx].url, `${c.title} — ${p.videos[currentVideoIdx].label}`, p.cover, p.behance);
      });
    });
  } else {
    videoSwitcher.hidden = true;
    videoSwitcher.innerHTML = "";
  }

  $("#modalPrev").onclick = () => openProject(ALL_PROJECTS[(idx - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length].id, 0);
  $("#modalNext").onclick = () => openProject(ALL_PROJECTS[(idx + 1) % ALL_PROJECTS.length].id, 0);
}

function openProject(id, vIdx = 0) {
  currentProjectId = id;
  populateModal(id, vIdx);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  currentProjectId = null;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalStage.innerHTML = "";
  document.body.style.overflow = "";
}

$$("[data-open-static]").forEach(btn => {
  btn.addEventListener("click", () => openProject(btn.dataset.openStatic, 0));
});
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
window.addEventListener("keydown", e => {
  if (!currentProjectId) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") $("#modalNext").click();
  if (e.key === "ArrowLeft") $("#modalPrev").click();
});

/* Before / After slider */
const cmpStage = $("#compareStage"), cmpRange = $("#compareRange");
if (cmpRange && cmpStage) {
  const sync = v => cmpStage.style.setProperty("--pos", `${v}%`);
  cmpRange.addEventListener("input", e => sync(e.target.value));
  sync(cmpRange.value);
  $$(".mode-tab").forEach(tab => tab.addEventListener("click", () => {
    $$(".mode-tab").forEach(t => t.classList.toggle("active", t === tab));
    cmpStage.classList.toggle("mode-social", tab.dataset.mode === "social");
  }));
}

/* Copy real email */
function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove("show"), 2600);
}
$("#copyEmail").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(CONTACT_EMAIL); } catch {}
  showToast(I18N[currentLang]["toast.copied"]);
});

/* WhatsApp inquiry form */
$("#inquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#fName").value.trim();
  const type = $("#fType").value;
  const msg = $("#fMsg").value.trim();
  const text = currentLang === "ar"
    ? `أهلاً أبرام، أنا ${name}.\nنوع المشروع: ${type}\nالتفاصيل: ${msg}`
    : `Hi Abram, I'm ${name}.\nProject type: ${type}\nBrief: ${msg}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

$("#yr").textContent = new Date().getFullYear();

const wallVideo = $("#wallVideo"), wallToggle = $("#wallToggle"), wallToggleLabel = $("#wallToggleLabel");
if (wallVideo && wallToggle) {
  // Defer wall video until initial Hero/covers paint so first load feels instant
  const startWall = () => {
    wallVideo.preload = "auto";
    wallVideo.play().catch(() => {});
  };
  if (document.readyState === "complete") setTimeout(startWall, 350);
  else window.addEventListener("load", () => setTimeout(startWall, 350), { once: true });

  wallToggle.addEventListener("click", () => {
    if (wallVideo.paused) {
      wallVideo.play();
      wallToggleLabel.textContent = "PAUSE";
    } else {
      wallVideo.pause();
      wallToggleLabel.textContent = "PLAY";
    }
  });
}

applyLanguage("en");
