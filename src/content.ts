// Konten situs. Sumber: halaman forteglissant.com (18 Des 2026).
// Tahap berikut: ganti dengan data dari WordPress REST API (lihat src/lib/wp.ts).

export const profile = {
  role: "AV & AI Systems Lead",
  title: "I Build The Systems Behind Unforgettable Nights",
  lede: "Live VJing since 2008, projection mapping and show control, now building AI and automation for the venue floor.",
  linkedin: "https://www.linkedin.com/in/forteglissant/",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "AI Systems", href: "#ai" },
  { label: "Credentials", href: "#credentials" },
];

export const impact = {
  title: "Impact In Numbers",
  lede: "What the operations platform and show systems deliver.",
  items: [
    { value: "~50%", label: "Faster Repair Time" },
    { value: "~100 h", label: "Manual Hours Saved (Estimate)" },
    { value: "8 + 4", label: "Incident Categories And Urgency Levels" },
    { value: "1K+ m²", label: "Of LED Handled In Live Shows" },
  ],
};

export const statement = [
  "From Projection Mapping To Show Control,",
  "From Lasers To Live Visuals,",
  "I Design The Technology That Makes A Venue Feel Alive.",
];

export const disciplines = {
  title: "Where Technology Meets The Show",
  lede: "Show and creative work on one side, AI and automation on the other.",
  items: [
    { title: "AVL Integration", text: "Many protocols in one show system: NDI, DMX/Art-Net, OSC, SMPTE/LTC timecode, Kinect and more.", tools: "Resolume Arena, GrandMA3, Art-Net/DMX, SMPTE" },
    { title: "LED & Projection Mapping", text: "More than 1,000 m² of LED, building projection mapping, and interactive and reactive installations for clubs and corporate events.", tools: "MadMapper, Blender, After Effects, Adobe Creative" },
    { title: "Laser, Fireworks & Pyrotechnics", text: "Laser shows designed in Beyond. Fireworks and pyro on the COBRA firing system, now certified for explosive material handling.", tools: "Pangolin BEYOND, COBRA Firing System" },
    { title: "AI & Automation", text: "An operations platform, RAG knowledge base, computer vision and audio automation for the venue floor.", tools: "Python, YOLO, RAG (pgvector), Azure AI" },
  ],
};

export const work = {
  title: "Selected Work",
  lede: "Mapped surfaces, live visuals and custom control systems from the archive.",
  items: [
    { name: "Sky Garden, Bali", meta: "100 m² P5 LED Skydome · 2015", img: "/img/fg-work-skydome2.webp" },
    { name: "Embassy Bandung", meta: "Projection Mapping · 2013", img: "/img/fg-work-embassy2.webp" },
    { name: "Babyface Club, Semarang", meta: "Closing Party Projection Mapping · 2014", img: "/img/fg-work-babyface.webp" },
    { name: "EC Bali Anniversary", meta: "Facade Projection Mapping · 2016", img: "/img/fg-work-ecbali.webp" },
    { name: "Kowloon, Surabaya", meta: "23rd Anniversary VJ Set · 2016", img: "/img/fg-work-kowloon.webp" },
  ],
};

export const experience = {
  title: "Experience",
  lede: "From the VJ booth to the control room, and now the code behind both.",
  items: [
    { years: "2024 — Present", role: "Entertainment Technology & AV Manager", org: "FINNS Global · Bali", text: "Lead technical planning, commissioning and daily show production across audio, video, lighting, lasers and pyrotechnics, while building the department's in-house AI toolkit." },
    { years: "2008 — Present", role: "Founder & Creative Technologist", org: "Forte Glissant · Independent Studio", text: "Projection mapping, VJ performance, multimedia production and AVL system design, with custom hardware and software integrations." },
    { years: "2023 — 2024", role: "Marketing Manager", org: "Legends Club, KTV & Spa · Semarang", text: "Marketing across three entertainment verticals, from digital campaigns to event promotions." },
    { years: "2018 — 2021", role: "Marketing Manager", org: "Orbit Club & KTV · Semarang and Bali", text: "Brand positioning, event promotion and visual-content production for a premium nightlife venue." },
    { years: "2016 — 2018", role: "Head Visual Jockey", org: "Sky Garden · Bali", text: "Led the VJ team and performed live alongside international DJs, and helped launch a 100 m² LED surround-screen Skydome." },
    { years: "2014 — 2016", role: "Visual Jockey & Lighting Designer", org: "Babyface Club & Karaoke · Semarang", text: "Designed lighting and DMX integration, produced event visuals and projection-mapping installations." },
  ],
};

export const ai = {
  title: "Building AI For The Venue Floor",
  lede: "Alongside live shows, I build AI and automation that cut repair time by about 50% and save roughly 100 manual hours (estimate).",
  note: "Also an enterprise mobile app UI/UX case study. Currently finishing an AI Engineer bootcamp, with the Microsoft Azure certification exam next.",
  items: [
    { title: "Unified Operations Platform", text: "Google Chat and WhatsApp bot, task board, report forms and team portal, plus an Android team app for issues, equipment status, schedules and forms." },
    { title: "Monitoring With AI Classification", text: "A real-time dashboard with 8 categories and 4 urgency levels, and AV executive reports on uptime, incidents, pyro risk, MTTR and budget." },
    { title: "RAG & Entertainment AI", text: "A knowledge base and AI architecture built with guardrails, evaluation, and cost and rate limits." },
    { title: "Computer Vision & Audio Automation", text: "YOLO for object detection, crowd density and guest behavior. Audio volume follows headcount using CCTV, a local GPU server and a digital mixer." },
  ],
};

export const credentials = {
  title: "Credentials",
  items: [
    { title: "Generative AI Leader", text: "Google" },
    { title: "AI Engineer Bootcamp", text: "Digital Skola · Finishing Now, Azure Exam Next" },
    { title: "Claude Code 101", text: "Anthropic · 2026" },
    { title: "Claude 101", text: "Anthropic · 2026" },
    { title: "AI For Audio And Music", text: "AI CERTs · 2026" },
    { title: "Google AI Fundamentals", text: "Coursera · 2026" },
    { title: "AI & Automation Tools", text: "Indonesian Expert Factory · 2026" },
    { title: "Real-World AI For Everyone", text: "Advancing Women In Tech · 2026" },
    { title: "Commercial Explosives Manager", text: "Indonesian National Police · Valid To 2028" },
    { title: "Bachelor Of Design, Visual Communications", text: "Universitas Dian Nuswantoro · 2012" },
  ],
};

export const skills = {
  title: "Skills",
  items: [
    { title: "Show & Visuals", text: "Resolume Arena, MadMapper, GrandMA3, Pangolin BEYOND, Blender, After Effects" },
    { title: "AVL", text: "Art-Net/DMX, SMPTE, audio-video-lighting system design, licensed laser and pyro operation" },
    { title: "AI & Data", text: "Python, YOLO, RAG (pgvector), Azure AI, Pandas, SQL, Git, prompt engineering, Claude Code" },
    { title: "Backend & Automation", text: "Node.js, REST APIs, WhatsApp bots, cron jobs" },
    { title: "Management", text: "Technical planning, procurement, international tour coordination" },
  ],
};

export const contact = {
  title: "Let’s Build Something Unforgettable",
  lede: "Open to collaborations in entertainment technology, show systems and applied AI.",
};

export const defaultContent = {
  profile, nav, impact, statement, disciplines, work, experience, ai, credentials, skills, contact,
};
export type SiteContent = typeof defaultContent;
