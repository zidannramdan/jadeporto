/* =====================================================================
   SITE CONTENT — edit this file to customize your portfolio.
   Semua teks, link, gambar dan proyek ada di sini. Tidak perlu
   menyentuh HTML/CSS/JS lain untuk mengganti konten.

   Gambar: boleh URL (https://...) atau path lokal, mis. "assets/img/foto.jpg".
   File "assets/img/ph-*.jpg" adalah PLACEHOLDER (peta kontur) — ganti dengan
   gambar proyek asli Anda bila sudah ada.
   ===================================================================== */

window.SITE = {
  /* ---------- Identitas ---------- */
  name: "Zidan Ramadan",
  role: "AI Prompt Specialist",
  city: "Jakarta, ID",
  timeLabel: "Local time",
  timeZone: "Asia/Jakarta",       // jam di nav = jam Jakarta
  pageTitleSuffix: "Zidan Ramadan",
  description:
    "Zidan Ramadan — GIS analyst turned AI prompt specialist and project manager in Jakarta. Maps, spatial analysis and AI.",

  /* ---------- Warna & tipografi ---------- */
  theme: {
    background: "#ffffff",
    text: "#0a0a0a",
    muted: "#6f6f6f",
    line: "#ececec",
    accent: "#e5482d",
    font: "Switzer"
  },

  /* ---------- Navigasi ---------- */
  nav: [
    { label: "Work", href: "work.html" },
    { label: "About", href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Contact", href: "contact.html" }
  ],

  socials: [
    { short: "LN", label: "LinkedIn", url: "https://www.linkedin.com/in/zidanramadan/" },
    { short: "GH", label: "GitHub",   url: "https://github.com/zidannramdan" }
  ],

  /* ---------- Footer ---------- */
  footer: {
    copyright: "© 2026 Zidan Ramadan. All rights reserved.",
    imprint: null,
    note: "Based in Jakarta",
    noteProject: "GIS & AI Specialist",
    // Kredit desainer template asli. Set ke null jika tidak ingin ditampilkan.
    credit: { label: "Designed by ASTRO", url: "https://x.com/KJurabaev" }
  },

  /* ---------- Intro loader (counter 000 → 100) ---------- */
  intro: {
    enabled: true,
    oncePerSession: true,
    duration: 2.2,
    items: [
      { title: "Jakarta Population Density", image: "assets/img/zr-population-density.jpg" },
      { title: "Jatiluhur & Cirata Dam 3D",  image: "assets/img/zr-hometown-microworld.jpg" },
      { title: "Jakarta Built-up Land",      image: "assets/img/zr-jakarta-built-up.jpg" },
      { title: "Prompt Engineering Program", image: "assets/img/ph-prompt-program.jpg" },
      { title: "Mangrove Monitoring",        image: "assets/img/ph-mangrove.jpg" }
    ]
  },

  /* ---------- HOME (ring 3D) ---------- */
  home: {
    lead: "GIS analyst turned AI prompt specialist, based in Jakarta. I make maps, manage products and design prompts that make AI useful.",
    scrollLabel: "[ Scroll ]",
    tagline: "Maps, spatial analysis and AI",
    year: "© 2026",
    ring: ["jakarta-population-density", "prompt-engineering-program", "jatiluhur-cirata-3d",
           "west-java-poverty-model", "jakarta-built-up-land", "mangrove-monitoring-batam",
           "security-product-suite", "socio-economic-status-map", "plantation-commodities",
           "rdtr-sidemen", "osm-route-ops"],
    ringSettings: {
      cards: 18, cardWidth: 400, cardHeight: 280, corners: 0, gap: 72, depth: 50,
      motion: "push", speed: 1, scrollTurn: true,
      sound: true, tone: "dial", volume: 60, edgeBlur: 64
    }
  },

  /* ---------- WORK ---------- */
  work: {
    title: "STUFF I MADE",
    subtitle: "(21-26)",
    driftSpeed: 14
  },

  /* ---------- ABOUT ---------- */
  about: {
    portrait: "assets/img/zr-portrait.jpg",
    portraitAlt: "Portrait of Zidan Ramadan",
    lead: "I’m Zidan. I studied Geographic Information Science and spent my first years making maps, cleaning spatial data and teaching GIS. These days I design prompts and manage projects at SIBERINDO in Jakarta.",
    // Setiap baris = array teks; teks terakhir tampil abu-abu (mis. tahun)
    groups: [
      { label: "Experience", rows: [
        ["AI Prompt Specialist", "SIBERINDO", "2025 to now"],
        ["Project Manager", "SIBERINDO", "2025 to now"],
        ["Map Ops Agent", "Braga Technologies", "2024 to 2025"],
        ["GIS Analyst", "MAPID", "2024"],
        ["AI Trainer", "Outlier", "2024"],
        ["Mangrove Rehabilitation", "BRGM", "2023"],
        ["Spatial Planning Team", "ATR/BPN", "2023"],
        ["Assistant Lecturer, Cartography", "UPI", "2022 to 2023"]
      ]},
      { label: "Education", rows: [
        ["B.Sc. Geographic Information Science", "Universitas Pendidikan Indonesia", "2020 to 2024"]
      ]},
      { label: "Certifications", rows: [
        ["Certified Prompt Engineer", "Blockchain Council", "2025"],
        ["Digital Marketing (CDMS) prep", "MarkPlus", "2025"],
        ["Career Essentials in Data Analysis", "Microsoft and LinkedIn", "2024"],
        ["Geospatial & Environmental Analysis", "UC Davis", "2023"]
      ]}
    ]
    // "Social" diambil otomatis dari daftar socials di atas
  },

  /* ---------- SERVICES ---------- */
  services: {
    title: "THINGS I’M GOOD AT",
    items: [
      { title: "GIS & Cartography", images: [
        "assets/img/zr-population-density.jpg",
        "assets/img/zr-jakarta-built-up.jpg",
        "assets/img/zr-jatiluhur-detail.jpg",
        "assets/img/zr-population-2018.jpg"] },
      { title: "Spatial Analysis & Remote Sensing", images: [
        "assets/img/zr-built-up-map.jpg",
        "assets/img/zr-population-ndbi.jpg",
        "assets/img/ph-poverty-model.jpg",
        "assets/img/ph-ses-map.jpg"] },
      { title: "AI Prompt Engineering", images: [
        "assets/img/ph-prompt-program.jpg",
        "assets/img/ph-ai-training.jpg",
        "assets/img/ph-osm-ops.jpg",
        "assets/img/ph-plantation.jpg"] },
      { title: "Project Management & Training", images: [
        "assets/img/ph-security-suite.jpg",
        "assets/img/ph-mangrove.jpg",
        "assets/img/ph-rdtr-sidemen.jpg",
        "assets/img/zr-population-2015.jpg"] }
    ]
  },

  /* ---------- CONTACT ---------- */
  contact: {
    image: "assets/img/zr-contact.jpg",
    imageAlt: "Detail of a 3D terrain map of the Jatiluhur and Cirata dams",
    lead: "Got a map, a product or an AI idea?\nLet’s talk.",
    // Isi email Anda di sini → tautan besar & form kontak otomatis aktif
    email: "",
    // Dipakai sebagai tautan besar selama email kosong
    primaryLink: { label: "linkedin.com/in/zidanramadan", url: "https://www.linkedin.com/in/zidanramadan/" },
    details: [
      { label: "Based in",     lines: ["Jakarta, Indonesia"] },
      { label: "Currently",    lines: ["AI Prompt Specialist", "at SIBERINDO"] },
      { label: "Elsewhere",    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/zidanramadan/" }, { label: "GitHub", url: "https://github.com/zidannramdan" }] },
      { label: "Availability", lines: ["Open to collaborations"] },
      { label: "Reply time",   lines: ["Within two working days"] }
    ],
    form: {
      // Kosongkan action = form membuka aplikasi email (mailto) — butuh "email" di atas.
      // Isi dengan endpoint Formspree/Getform agar pesan terkirim langsung.
      action: "",
      button: "Send message",
      success: "Thanks — your message is on its way.",
      fields: [
        { name: "name",    label: "Name",    placeholder: "Your name",            type: "text" },
        { name: "email",   label: "Email",   placeholder: "you@company.example",  type: "email" },
        { name: "company", label: "Company", placeholder: "Company or team",      type: "text" },
        { name: "project", label: "Project", placeholder: "A few lines about the project, timing and budget", type: "textarea" }
      ]
    }
  },

  /* ---------- PROYEK ----------
     Urutan di sini = urutan di halaman Work & tombol "Next project".
     ---------------------------------------------------------------- */
  projects: [
    {
      slug: "jakarta-population-density", title: "Jakarta Population Density", category: "Cartography", role: "GIS analysis, cartography", year: "2023",
      summary: "Population density in DKI Jakarta from 2015 to 2018, read against the Normalized Difference Built-up Index. Density fell as built-up land shrank, showing how population and land use move together.",
      cover: "assets/img/zr-population-density.jpg", coverAlt: "Map of population density in DKI Jakarta, 2015 and 2018", ratio: 1280 / 904,
      gallery: ["assets/img/zr-population-2015.jpg", "assets/img/zr-population-2018.jpg", "assets/img/zr-population-ndbi.jpg"]
    },
    {
      slug: "jatiluhur-cirata-3d", title: "Jatiluhur & Cirata Dam 3D", category: "3D mapping", role: "3D modelling, cartography", year: "2022",
      summary: "A 3D “hometown microworld” of the Jatiluhur and Cirata dams in West Java, built from terrain data in ArcGIS Pro.",
      cover: "assets/img/zr-hometown-microworld.jpg", coverAlt: "3D terrain map of the Jatiluhur and Cirata dams", ratio: 1280 / 904,
      gallery: ["assets/img/zr-jatiluhur-detail.jpg"]
    },
    {
      slug: "jakarta-built-up-land", title: "Jakarta Built-up Land", category: "Remote sensing", role: "Remote sensing, cartography", year: "2022",
      summary: "Built-up land in Jakarta mapped with supervised classification (maximum likelihood) on satellite imagery, finished with a globe index map in ArcGIS Pro.",
      cover: "assets/img/zr-jakarta-built-up.jpg", coverAlt: "Map of built-up land in DKI Jakarta", ratio: 1280 / 1810,
      gallery: ["assets/img/zr-built-up-map.jpg", "assets/img/zr-built-up-header.jpg"]
    },
    {
      slug: "west-java-poverty-model", title: "West Java Poverty Model", category: "Spatial modelling", role: "GIS analyst", year: "2024",
      summary: "A spatial model of poverty in West Java built at MAPID from big data and remote sensing products, to show where support is needed most.",
      cover: "assets/img/ph-poverty-model.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    },
    {
      slug: "socio-economic-status-map", title: "Socio-Economic Status Map", category: "Geodata", role: "GIS analyst", year: "2024",
      summary: "A GEODATA MAPID layer that presents socio-economic status across regions, built on more than 50,000 cleaned points of interest and modelled spatial data.",
      cover: "assets/img/ph-ses-map.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    },
    {
      slug: "plantation-commodities", title: "Plantation Commodities", category: "Thematic map", role: "GIS analyst, cartography", year: "2024",
      summary: "A thematic map of how plantation commodities are distributed across Indonesia, made at MAPID.",
      cover: "assets/img/ph-plantation.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    },
    {
      slug: "mangrove-monitoring-batam", title: "Mangrove Monitoring, Batam", category: "Field GIS", role: "GIS, field monitoring", year: "2023",
      summary: "Tracking and plotting mangrove planting points with Avenza Maps, building the geodatabase and mapping monitoring results with five community groups for the Peatland and Mangrove Restoration Agency.",
      cover: "assets/img/ph-mangrove.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    },
    {
      slug: "rdtr-sidemen", title: "Detailed Spatial Plan, Sidemen", category: "Spatial planning", role: "Planning team", year: "2023",
      summary: "Field surveys, measurements and land-cover updates for the Detailed Spatial Plan (RDTR) of Sidemen District, Karangasem, Bali, with the Ministry of Agrarian Affairs and Spatial Planning.",
      cover: "assets/img/ph-rdtr-sidemen.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    },
    {
      slug: "osm-route-ops", title: "Route Data Operations", category: "Map operations", role: "Map ops agent", year: "2024",
      summary: "Fixing routing problems in OpenStreetMap data for Braga Technologies with JOSM and QGIS. Up to 300 tickets resolved a day, each one summarised for the team.",
      cover: "assets/img/ph-osm-ops.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    },
    {
      slug: "prompt-engineering-program", title: "Prompt Engineering Program", category: "AI", role: "AI prompt specialist, trainer", year: "2025",
      summary: "Designing and testing prompts for generative AI so outputs are accurate and on-brief, documenting what works, and running hands-on training so teams use AI well and responsibly.",
      cover: "assets/img/ph-prompt-program.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    },
    {
      slug: "security-product-suite", title: "Security Product Suite", category: "Product management", role: "Project manager, product documentation", year: "2025",
      summary: "Product planning and documentation for a suite of security-sector platforms at SIBERINDO: requirements, PRDs and delivery coordination between engineering and stakeholders. Client details stay confidential.",
      cover: "assets/img/ph-security-suite.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    },
    {
      slug: "ai-language-training", title: "Indonesian Language AI Training", category: "AI", role: "AI trainer", year: "2024",
      summary: "Training AI models at Outlier to use Indonesian precisely and naturally, so responses read like a person wrote them.",
      cover: "assets/img/ph-ai-training.jpg", coverAlt: "Contour pattern", ratio: 0.8, gallery: []
    }
  ]
};
