/* =====================================================================
   SITE CONTENT — edit this file to customize your portfolio.
   Semua teks, link, gambar dan proyek ada di sini. Tidak perlu
   menyentuh HTML/CSS/JS lain untuk mengganti konten.

   Gambar: boleh URL (https://...) atau path lokal, mis. "assets/img/foto.jpg".
   ===================================================================== */

window.SITE = {
  /* ---------- Identitas (muncul di nav kiri atas & judul tab) ---------- */
  name: "Theo Nolan",
  role: "Creative director",
  city: "Los Angeles, CA",
  timeLabel: "Your time",       // jam yang tampil = jam lokal pengunjung
  timeZone: null,               // isi mis. "Asia/Jakarta" untuk memakai jam kota Anda
  pageTitleSuffix: "Theo Nolan",
  description:
    "Independent designer in Los Angeles. Campaigns, logos and packaging for small brands, start to finish.",

  /* ---------- Warna & tipografi ---------- */
  theme: {
    background: "#ffffff",
    text: "#0a0a0a",
    muted: "#6f6f6f",
    line: "#ececec",
    accent: "#e5482d",
    font: "Switzer"            // dimuat dari Fontshare (gratis)
  },

  /* ---------- Navigasi ---------- */
  nav: [
    { label: "Work", href: "work.html" },
    { label: "About", href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Contact", href: "contact.html" }
  ],

  socials: [
    { short: "X",  label: "X",         url: "https://x.com/" },
    { short: "IG", label: "Instagram", url: "https://instagram.com/" },
    { short: "BE", label: "Behance",   url: "https://behance.net/" },
    { short: "LN", label: "LinkedIn",  url: "https://linkedin.com/" }
  ],

  /* ---------- Footer ---------- */
  footer: {
    copyright: "© 2026 Theo Nolan. All rights reserved.",
    imprint: { label: "Imprint", url: "#" },
    note: "Independent since 2019",
    noteProject: "Independent Designer",
    // Kredit desainer template asli. Hapus (set ke null) jika tidak ingin ditampilkan.
    credit: { label: "Designed by ASTRO", url: "https://x.com/KJurabaev" }
  },

  /* ---------- Intro loader (counter 000 → 100) ---------- */
  intro: {
    enabled: true,
    oncePerSession: true,       // false = tampil setiap kali halaman dibuka
    duration: 2.2,              // detik
    items: [
      { title: "Ojai Grove",   image: "assets/img/0YynObRreerYrXsVVM59DodS5s.jpg" },
      { title: "Ora Jewelry",  image: "assets/img/53DFMrBQnmUnbirSgxcbY6b5zU.jpg" },
      { title: "Westwind Air", image: "assets/img/ryCTu9cMNTjSduKljAix0uBzYGM.jpg" },
      { title: "Rally Motors", image: "assets/img/VDQBAVIdflNHBYfnb9xK0YI2hgA.jpg" },
      { title: "Kiln Studio",  image: "assets/img/AMpJR85OKAJR4cFf4Rch543f9E.jpg" }
    ]
  },

  /* ---------- HOME (ring 3D) ---------- */
  home: {
    lead: "Independent designer in Los Angeles. I do campaigns, logos and packaging for small brands, start to finish.",
    scrollLabel: "[ Scroll ]",
    tagline: "Brand, campaign and art direction",
    year: "© 2026",
    // Proyek yang tampil di ring (pakai slug). Kosongkan [] = semua proyek, urut abjad.
    ring: ["bramble-jam", "dune-house", "fieldwork-co", "halden-farm", "hone-knives", "kiln-studio",
           "merel-skin", "ojai-grove", "ora-jewelry", "rally-motors", "westwind-air"],
    ringSettings: {
      cards: 18,          // jumlah kartu di ring (proyek diulang untuk mengisi)
      cardWidth: 400,     // px
      cardHeight: 280,    // px
      corners: 0,         // 0 = tajam, 100 = bulat
      gap: 72,            // jarak antar kartu
      depth: 50,          // 0 = datar, 100 = miring maksimal
      motion: "push",     // "push" (berhenti tiap kartu) atau "linear"
      speed: 1,
      scrollTurn: true,   // scroll mouse memutar ring
      sound: true,        // bunyi "tick" saat ring diputar
      tone: "dial",       // "dial" | "click" | "wood" | "glass"
      volume: 60,
      edgeBlur: 64        // tinggi area blur di bawah layar (0 = mati)
    }
  },

  /* ---------- WORK ---------- */
  work: {
    title: "STUFF I MADE",
    subtitle: "(19-26)",
    driftSpeed: 14      // px per detik, strip proyek bergerak pelan
  },

  /* ---------- ABOUT ---------- */
  about: {
    portrait: "assets/img/bu9HiC9fraUXIvXU40q6LCn3dyc.jpg",
    portraitAlt: "Portrait of Theo Nolan in profile against a blue sky",
    lead: "I’m Theo. Fifteen years of ads, logos and a short film now and then. These days it’s me, a big table in Echo Park and a handful of clients I actually like.",
    clients: ["Halden Farm", "Fieldwork Co.", "Merel Skin", "Ojai Grove", "Dune House", "Casa Palma", "Lumen Bakery", "North Fork Coffee"],
    experience: [
      { role: "Independent",       place: "Los Angeles",    years: "2019 to now" },
      { role: "Creative director", place: "Field Office",   years: "2015 to 2019" },
      { role: "Art director",      place: "North and Pine", years: "2011 to 2015" }
    ],
    recognition: [
      { title: "West Coast Design Annual, gold", year: "2024" },
      { title: "Studio Press Review, feature",   year: "2023" },
      { title: "Pacific Type Awards, shortlist", year: "2022" }
    ]
    // "Social" diambil otomatis dari daftar socials di atas
  },

  /* ---------- SERVICES ---------- */
  services: {
    title: "THINGS I’M GOOD AT",
    items: [
      { title: "Creative direction", images: [
        "assets/img/Lx0vdO66fmthAnR11fdBMUbC8.jpg",
        "assets/img/VDQBAVIdflNHBYfnb9xK0YI2hgA.jpg",
        "assets/img/1fskr39Y4tTf8KCztymRfhIrM6s.jpg",
        "assets/img/hMWz6BbWkD6FeNvXgAG4mpzJU38.jpg"] },
      { title: "Brand identity", images: [
        "assets/img/XSLhDRYx1NtRqIsQ7Afc9bsENc.jpg",
        "assets/img/HApwxaWCpaKhaHEKSb3CwHM9maw.jpg",
        "assets/img/UeZf3JqEEwdV1KkpRyJbmvpMF4.jpg",
        "assets/img/mpCTQBng7MMEoFe2NlUxb11ek.jpg"] },
      { title: "Art direction", images: [
        "assets/img/lGYtJ6k8gGrtboOv4lBx8p94l9A.jpg",
        "assets/img/0tbHPUnAX6y15RxAsfQYmYgag.jpg",
        "assets/img/lVnS3JVijkZWntojMDk4E3JJPw.jpg",
        "assets/img/H4nGS7kKrZr64q8JKLfFIiHrJ58.jpg"] },
      { title: "Packaging", images: [
        "assets/img/ctCti1BHXX0o0pQ2rOuiakfg.jpg",
        "assets/img/C6gfJHCbG5SdylKjqHLQDR8eY.jpg",
        "assets/img/miMWz20S4aYZfP4zBQjnFhUWIE8.jpg",
        "assets/img/QMfTRFYADtoL3J4kkgoxmW61go.jpg"] }
    ]
  },

  /* ---------- CONTACT ---------- */
  contact: {
    image: "assets/img/kMIUXcl2V44FwfRRa7Bh4EtsABA.jpg",
    imageAlt: "Studio corner with a chair by a tall window",
    lead: "Got a project? Write to me.\nI read every email myself.",
    email: "hello@theonolan.example",
    details: [
      { label: "Phone",        lines: ["+1 (213) 555-0148"] },
      { label: "Studio",       lines: ["1180 Alvarado Lane, Studio 4", "Los Angeles, CA 90026"] },
      { label: "Elsewhere",    links: [{ label: "Instagram", url: "https://instagram.com/" }, { label: "LinkedIn", url: "https://linkedin.com/" }] },
      { label: "Availability", lines: ["From March 2027"] },
      { label: "Reply time",   lines: ["Within two working days"] }
    ],
    form: {
      // Kosongkan action = form membuka aplikasi email (mailto).
      // Isi dengan endpoint Formspree/Getform dll. agar pesan terkirim langsung.
      action: "",
      button: "Send message",
      success: "Thanks — your message is on its way.",
      fields: [
        { name: "name",    label: "Name",    placeholder: "Your name",            type: "text" },
        { name: "email",   label: "Email",   placeholder: "you@company.example",  type: "email" },
        { name: "company", label: "Company", placeholder: "Brand or studio",      type: "text" },
        { name: "project", label: "Project", placeholder: "A few lines about the project, timing and budget", type: "textarea" }
      ]
    }
  },

  /* ---------- PROYEK ----------
     Urutan di sini = urutan di halaman Work & tombol "Next project".
     cover   : gambar utama (dipakai di ring, strip Work, dan detail)
     gallery : gambar tambahan di halaman detail
     ---------------------------------------------------------------- */
  projects: [
    {
      slug: "halden-farm", title: "Halden Farm", category: "Campaign", role: "Creative direction, campaign", year: "2026",
      summary: "A campaign for a family farm north of Los Angeles. We spent a week with the animals and the people who raise them, and built the posters, labels and social from that one shoot.",
      cover: "assets/img/laB3UC6QHQqfuKItNzJef3bmSvo.jpg", coverAlt: "Animal portrait in studio light", ratio: 1050 / 1400,
      gallery: [
        "assets/img/PfbiZKYDEeiVT8JvUBBVdCcTlVI.jpg",
        "assets/img/INA3SoqD550zMpzhUs6j6HMsqw.jpg",
        "assets/img/9Nusz6RukZ0WPEnL9k3JNJQmk.jpg",
        "assets/img/p6uIVC9rZZKkcASDTUs5ovs1ajg.jpg",
        "assets/img/wzR16WHxx3zLo0AuDYPcaCCgZ70.jpg"]
    },
    {
      slug: "fieldwork-co", title: "Fieldwork Co.", category: "Brand identity", role: "Creative direction, identity, packaging", year: "2026",
      summary: "Brand identity for a maker of outdoor tools. A plain wordmark, a dark utility palette and studio still lifes that let each object speak for itself.",
      cover: "assets/img/NNS6D6tHFQkD07J1rxuUoYc8N0.jpg", coverAlt: "Dark utility object on pale grey", ratio: 1,
      gallery: [
        "assets/img/sDyjbWDpVZIdG34qhyCgg4zgUr8.jpg",
        "assets/img/XSLhDRYx1NtRqIsQ7Afc9bsENc.jpg",
        "assets/img/UeZf3JqEEwdV1KkpRyJbmvpMF4.jpg",
        "assets/img/HApwxaWCpaKhaHEKSb3CwHM9maw.jpg",
        "assets/img/mpCTQBng7MMEoFe2NlUxb11ek.jpg"]
    },
    {
      slug: "merel-skin", title: "Merel Skin", category: "Campaign", role: "Creative direction, campaign", year: "2025",
      summary: "A spring campaign for a skincare studio. Soft daylight, water and stone, shot outdoors over two mornings and cut for print, retail and social.",
      cover: "assets/img/BK46KQfpywjFHfTvB9hKuqzRnL4.jpg", coverAlt: "Woman resting in the grass in soft daylight", ratio: 933 / 1400,
      gallery: [
        "assets/img/AfHibrpCw3vYU2D8o95EjsA2k.jpg",
        "assets/img/x0GGhmVH8FFGiwlP9Gp1Ri9sZU.jpg",
        "assets/img/zQHKSo3vBRIRu9R6miV4JqVxe2Y.jpg",
        "assets/img/ZczPUrDMUxaV4Errz564remk8aA.jpg",
        "assets/img/86QnLP1IAE6Wa3EUd824fsr8N9c.jpg"]
    },
    {
      slug: "ojai-grove", title: "Ojai Grove", category: "Packaging", role: "Art direction, packaging", year: "2025",
      summary: "Packaging for a small-batch press in Ojai. One fixed mark, a still life per batch and labels that change with each harvest while the shelf stays calm.",
      cover: "assets/img/0YynObRreerYrXsVVM59DodS5s.jpg", coverAlt: "Still life object in the studio", ratio: 1086 / 1277,
      gallery: [
        "assets/img/WkxCCAqTPtBVDOwcSVRe4Lq8Z9Y.jpg",
        "assets/img/2vMrjilZciKgtPbepFBZgF1QA.jpg",
        "assets/img/tDJL8M4wF6h7bh1D6P9uuPCulIc.jpg",
        "assets/img/lPic9Djfb6jCddpCMWq8UZFSo.jpg",
        "assets/img/PQBSOUGHoZlaQa3PEqbc4hIcKb4.jpg"]
    },
    {
      slug: "dune-house", title: "Dune House", category: "Brand identity", role: "Creative direction, identity", year: "2024",
      summary: "Identity for a coastal guesthouse. Warm interiors, slow light and a quiet type system that carries from the booking site to the room key.",
      cover: "assets/img/7deEkDIteZgU4SLDvYrZFqGcZo.jpg", coverAlt: "Calm interior with natural light", ratio: 904 / 753,
      gallery: [
        "assets/img/vwhXkv6EgSVPaNNpc67W8aPOo.jpg",
        "assets/img/kMIUXcl2V44FwfRRa7Bh4EtsABA.jpg",
        "assets/img/xDpYNK9F75Mxwl7OmUReyWUe9eI.jpg",
        "assets/img/NitqDczPeze3jk12oA9cSGEDqOc.jpg",
        "assets/img/pt3iTxVIA1tetSDMpgOcOGEPD0.jpg"]
    },
    {
      slug: "casa-palma", title: "Casa Palma", category: "Art direction", role: "Art direction", year: "2024",
      summary: "Art direction for a desert retreat. We built its visual world from the land around it: bark, stone, water and the colours of late afternoon.",
      cover: "assets/img/5mEkPTN1QqnKE1412rqhMsoKQ.jpg", coverAlt: "Desert textures", ratio: 1008 / 1400,
      gallery: [
        "assets/img/zzjgLBNDUTY9gawU9V73Tj0MAIA.jpg",
        "assets/img/M1pxKhDRRpgPCRtnrjSOsISF26A.jpg",
        "assets/img/r74mSl0BjfaIR0dXpq15Xt539A.jpg",
        "assets/img/rG4fe1Fw5vHaaN2zYg4MDxza0vo.jpg",
        "assets/img/thklChJboY0Qc0B7YkwKgyLr6Y.jpg"]
    },
    {
      slug: "ora-jewelry", title: "Ora Jewelry", category: "Campaign", role: "Creative direction, campaign", year: "2023",
      summary: "A jewellery campaign shot close to the skin. Studio portraits, bare shoulders and warm light, planned so each piece reads at the size of a phone screen.",
      cover: "assets/img/53DFMrBQnmUnbirSgxcbY6b5zU.jpg", coverAlt: "Studio portrait with warm light", ratio: 1086 / 1206,
      gallery: [
        "assets/img/PQBSOUGHoZlaQa3PEqbc4hIcKb4.jpg",
        "assets/img/lGYtJ6k8gGrtboOv4lBx8p94l9A.jpg",
        "assets/img/lVnS3JVijkZWntojMDk4E3JJPw.jpg",
        "assets/img/0tbHPUnAX6y15RxAsfQYmYgag.jpg",
        "assets/img/H4nGS7kKrZr64q8JKLfFIiHrJ58.jpg"]
    },
    {
      slug: "westwind-air", title: "Westwind Air", category: "Brand identity", role: "Creative direction, identity", year: "2023",
      summary: "Brand identity for an outdoor travel company. Mountain light, small groups on foot and a system built for routes, tickets and field guides.",
      cover: "assets/img/ryCTu9cMNTjSduKljAix0uBzYGM.jpg", coverAlt: "Outdoor adventure in the mountains", ratio: 867 / 1400,
      gallery: [
        "assets/img/C8tDKSiovIgfT1KcsUg1dYx85Rk.jpg",
        "assets/img/nt7WjRM2LLpbgFEH9HAXhUp5TeY.jpg",
        "assets/img/TX9dHdwb5uoPVhyVebxBpqQAuuQ.jpg",
        "assets/img/RV9WhAxt7KaAgMk7S3P2Pl9KA64.jpg",
        "assets/img/m8fm2UFHu3fN9UV6zJNPhXid7bE.jpg"]
    },
    {
      slug: "rally-motors", title: "Rally Motors", category: "Campaign", role: "Art direction, campaign", year: "2022",
      summary: "A launch campaign for a trail running club. Real runners on real terrain, shot over one weekend in the hills and edited into film, print and posters.",
      cover: "assets/img/VDQBAVIdflNHBYfnb9xK0YI2hgA.jpg", coverAlt: "Hikers on rocky terrain", ratio: 1400 / 1272,
      gallery: [
        "assets/img/1fskr39Y4tTf8KCztymRfhIrM6s.jpg",
        "assets/img/wiav9FXTe4NB8IcB7KRvE0MP7BU.jpg",
        "assets/img/hMWz6BbWkD6FeNvXgAG4mpzJU38.jpg",
        "assets/img/KySNpAh5kpLoR4FMcGmxRFoWtQ.jpg",
        "assets/img/5XYtJ1vpnKd0TDAyK4SsGFJi5nE.jpg"]
    },
    {
      slug: "hone-knives", title: "Hone Knives", category: "Packaging", role: "Art direction, packaging", year: "2022",
      summary: "Packaging for a knife maker who sells direct. Chrome still lifes on a cold gradient, a black sleeve and a folded care card that customers keep.",
      cover: "assets/img/mX5DVpeq1qJDWChuFapFCaA8sI.jpg", coverAlt: "Chrome tool on a blue gradient", ratio: 1092 / 1400,
      gallery: [
        "assets/img/hrxR0ZL6RFwOklt2I16fTYrffk.jpg",
        "assets/img/ctCti1BHXX0o0pQ2rOuiakfg.jpg",
        "assets/img/miMWz20S4aYZfP4zBQjnFhUWIE8.jpg",
        "assets/img/C6gfJHCbG5SdylKjqHLQDR8eY.jpg",
        "assets/img/QMfTRFYADtoL3J4kkgoxmW61go.jpg"]
    },
    {
      slug: "kiln-studio", title: "Kiln Studio", category: "Brand identity", role: "Creative direction, identity", year: "2022",
      summary: "Brand identity for a ceramics and glass studio. Single objects on pale paper, generous space and a type system as quiet as the work itself.",
      cover: "assets/img/AMpJR85OKAJR4cFf4Rch543f9E.jpg", coverAlt: "Object on a pale backdrop", ratio: 952 / 1400,
      gallery: [
        "assets/img/nERL1K2sOpW8hHBzngzLdn2jW70.jpg",
        "assets/img/s3Z2umwfTAZZWnEBFuDFsvajbEM.jpg",
        "assets/img/NFPuflEdQGm2TcSUZzI1V0GVbYw.jpg",
        "assets/img/23S7IEF5BRzVuA43WzsgXhj6BkQ.jpg",
        "assets/img/vEppacHx0rmAstk62kj1bCUyTLw.jpg"]
    },
    {
      slug: "bramble-jam", title: "Bramble Jam", category: "Packaging", role: "Art direction, packaging", year: "2022",
      summary: "Packaging and campaign for an independent record label. Figures in silhouette against saturated colour, built into sleeves, posters and a launch film.",
      cover: "assets/img/FyJOpXyVCeKLa8A4cdvZepCX4.jpg", coverAlt: "Figure in silhouette against colour", ratio: 810 / 853,
      gallery: [
        "assets/img/PnZKmmVHJuNpO6SViz2dYN7zBY.jpg",
        "assets/img/oJJoB1oXEexxzEXsK6ietaR0lPQ.jpg",
        "assets/img/244xItYEEorWpy8R1ko4J7BbBRI.jpg",
        "assets/img/3RnlZlQ1t0O38tBkpRExbxMtPQ4.jpg"]
    },
    {
      slug: "marlow-pet-co", title: "Marlow Pet Co.", category: "Campaign", role: "Creative direction, campaign", year: "2021",
      summary: "A campaign for a pet supply brand. Studio portraits of real dogs, cats and horses, lit like fashion and cut into posters, packaging and a short film.",
      cover: "assets/img/957qZMyx1LqtqMefTyNFRt4GY3g.jpg", coverAlt: "Animal portrait in studio light", ratio: 1120 / 1400,
      gallery: [
        "assets/img/iHfT8JW4u4sTqOxu45BOvCk4X4.jpg",
        "assets/img/qkqBVwl63wbO8vhP7zjDukEDMU.jpg",
        "assets/img/P7AaGFszWIPapF953KHkdSXCc.jpg",
        "assets/img/wUEt0rMG9V8G8PIoyWO0bCPvGL0.jpg",
        "assets/img/TizmY5bRs1wEbp3yTYl043QzMis.jpg"]
    },
    {
      slug: "northbound", title: "Northbound", category: "Brand identity", role: "Identity, packaging", year: "2021",
      summary: "Brand identity for a luggage and travel gear maker. Objects shot as silhouettes, one strict grid and labels that read clearly at an airport carousel.",
      cover: "assets/img/ssszWAAf6QavuABtveuE6ZwLuto.jpg", coverAlt: "Travel object on pale grey", ratio: 980 / 1400,
      gallery: [
        "assets/img/B23VGl0bzZR2hlQn4KASHvAqhg.jpg",
        "assets/img/UBlGWWSLqt3T83gMyWy1LuVmk18.jpg",
        "assets/img/p8XxRciDdCJyFGL2XMSabypzU.jpg",
        "assets/img/S4RjaqVp887L7hl6b4yiLlWNCOg.jpg",
        "assets/img/BTBiZlANF5b4QSpqNadiEpsrN48.jpg"]
    },
    {
      slug: "saltmarsh-inn", title: "Saltmarsh Inn", category: "Brand identity", role: "Identity, art direction", year: "2020",
      summary: "Identity for a coastal inn beside a nature reserve. A calm wordmark, field-guide portraits of local wildlife and a palette taken from the marsh.",
      cover: "assets/img/x2K4WFRQv1RNuV8WaNEXDwRJEw.jpg", coverAlt: "Wildlife portrait on a plain backdrop", ratio: 1400 / 1217,
      gallery: [
        "assets/img/4nrKatCLZNHZFPP47UWPWq29k0.jpg",
        "assets/img/JtZjyL2N2Un8jMgR31m3bxgBE.jpg",
        "assets/img/5INLwPnuTFMjer5mowmRHwZFA5I.jpg",
        "assets/img/yH3pcoRQrDsduLpjVeKe6nhxko.jpg",
        "assets/img/K4ErTwPZ9T8bHrSAp28P8L7sf0.jpg"]
    },
    {
      slug: "pale-atlas", title: "Pale Atlas", category: "Editorial", role: "Art direction, editorial", year: "2020",
      summary: "Art direction for a travel journal. Long walks, open ground and slow light, edited into a printed issue and a set of large-format posters.",
      cover: "assets/img/JHfGrUcvJEB5sCsaAdC07XEV9D4.jpg", coverAlt: "Landscape on an outdoor journey", ratio: 1330 / 1400,
      gallery: [
        "assets/img/aMiBeP7lVbeQEr3RriAfvFkXDQ.jpg",
        "assets/img/iuhpVUoDPcmxyaXLjhUXpHN9w.jpg",
        "assets/img/tIElwEV5CQoQUHTXOZnBNenl2JI.jpg",
        "assets/img/EVGwbfkDUJhs8QWv5jleheYRZhM.jpg",
        "assets/img/0RCrUJaWH0Q5tvmC1IRHA6LPF70.jpg"]
    }
  ]
};
