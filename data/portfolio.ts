import {
  Achievement,
  Certification,
  EducationEntry,
  ExperienceEntry,
  OrganizationEntry,
  Profile,
  Project,
  SkillGroup,
} from "@/types/portfolio";

export const profile: Profile = {
  name: "Syamira Layna",
  firstName: "Syamira",
  lastName: "Layna",
  title: "Fashion Designer & Fashion Stylist",
  tagline: "Timeless by design, adaptive by nature.",
  bio: "Fashion designer and stylist with a Bachelor's degree in Textile and Fashion Craft from Telkom University (GPA 3.80) and BNSP certification in fashion design. Experienced in fashion design, styling, garment development, and production through collaborations with Putroh Ramadhan, Kiky Adam Dance Fashion, and Indonesia International Modest Fashion Festival (IN2MF) 2024.",
  longBio:
    "My practice moves between handcraft and structure — researching a story, building the mood board, illustrating the silhouette, and following it through pattern making, fabric selection, and finishing. I am drawn to the quiet power of timeless design: clothes that feel considered, adaptable, and deeply personal. Rooted in modest fashion and Indonesian craft, my work looks for the details that make a garment feel resolved — a clean seam, a balanced proportion, a trim that catches the light at the right moment.",
  portrait: {
    src: "/assets/img/profile/syamira_fot.jpeg",
    alt: "Syamira Layna, fashion designer and stylist",
  },
  cvHref: "/assets/pdf/cv/CV ATS SYAMIRA LAYNA_NEW_ATS.pdf",
  portfolioHref: "/assets/pdf/cv/Syamira Layna_Fashion Portofolio.pdf",
  location: "Jakarta Barat, Indonesia",
  email: "syamiraleen@gmail.com",
  phone: "+62 882 0005 64706",
  instagram: "@syamiralyna",
  availability: "Open to fashion design & styling opportunities",
  stats: [
    { value: "3.80", label: "GPA / 4.00" },
    { value: "BNSP", label: "Certified designer" },
    { value: "09", label: "Selected projects" },
    { value: "2026", label: "Telkom University" },
  ],
  tag_box: [
    {
      Icon: "Instagram",
      url: "https://www.instagram.com/syamiralyna/",
      name: "syamiralyna",
    },
    {
      Icon: "Linkedin",
      url: "https://www.linkedin.com/in/syamira-layna/",
      name: "Syamira Layna",
    },
    {
      Icon: "Behance",
      url: "https://www.behance.net/gallery/215852697/SYAMIRA_LAYNA",
      name: "Behance",
    },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "software",
    title: "Design Software",
    items: ["Adobe Illustrator", "Adobe Photoshop", "CorelDRAW", "Canva", "Ibis Paint"],
  },
  {
    id: "design",
    title: "Fashion Design",
    items: [
      "Fashion Illustration",
      "Garment Design",
      "Textile Pattern Design",
      "Mood Board Development",
      "Colour & Material Selection",
      "Collection Development",
    ],
  },
  {
    id: "styling",
    title: "Fashion Styling",
    items: [
      "Concepting",
      "Look Styling",
      "Outfit Coordination",
      "Trend Research",
      "Visual Styling",
      "Fashion Presentation",
    ],
  },
  {
    id: "production",
    title: "Production & Communication",
    items: [
      "Creative Concept Development",
      "Garment Production",
      "Fabric Selection",
      "Visual Communication",
      "Microsoft Word",
      "Microsoft Excel",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    id: "edu-01",
    period: "Sep 2022 — Aug 2026",
    title: "Bachelor of Design in Textile and Fashion Craft",
    place: "Telkom University · Faculty of Creative Industries",
    detail:
      "Coursework spans fashion illustration, pattern making, textile surface design, garment construction, and collection development. Graduated with a GPA of 3.80/4.00.",
    meta: "GPA 3.80 / 4.00",
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: "exp-01",
    period: "Sep 2026 — Oct 2026",
    role: "PIC Sew Vice",
    place: "Kiky Adam Dance Fashion",
    type: "Contract",
    detail:
      "Managed sewing and garment construction processes, supported fittings and necessary adjustments, and collaborated with the team to ensure quality and timely production.",
  },
  {
    id: "exp-02",
    period: "Jun 2025 — Aug 2025",
    role: "Fashion Designer & Finishing Team",
    place: "Putroh Ramadhan Official",
    type: "Contract",
    detail:
      "Developed mood boards and creative concepts, transformed production fabric waste into innovative textiles, designed Kawung-motif skirts and trousers from upcycled denim, and applied intricate 3D beadwork and finishing.",
  },
  {
    id: "exp-03",
    period: "Nov 2024",
    role: "Fashion Designer",
    place: "Indonesia International Modest Fashion Festival (IN2MF)",
    type: "Contract",
    detail:
      "Created the concept, mood board, and collection direction for “Malam Bainai,” developed 10 fashion illustrations with front and back views, and presented the final collection on the IN2MF 2024 runway.",
  },
  {
    id: "exp-04",
    period: "Oct 2024",
    role: "Fashion Fitter",
    place: "Swastamita",
    type: "Show production",
    detail:
      "Prepared runway garments by reviewing styling references and specifications, and assisted models with four complete runway looks featuring Indonesian and Thai fashion collections and accessories.",
  },
];

export const organizations: OrganizationEntry[] = [
  {
    id: "org-01",
    period: "Mar 2025 — May 2026",
    role: "Secretary",
    place: "FlicknFit · Start-Up",
    detail:
      "Prepared professional proposals and presentation materials, managed company documentation, and kept day-to-day administrative processes efficient.",
  },
  {
    id: "org-02",
    period: "Feb 2024 — Dec 2024",
    role: "Insight Division Staff",
    place: "SERAT · Textile Student Association",
    detail:
      "Developed social media content and creative campaigns, and helped plan the “Denim Sashiko × Bespoke Project” workshop and “Beauty Class × Emina.”",
  },
  {
    id: "org-03",
    period: "2023",
    role: "Volunteer Ticketing Team",
    place: "Allobank Festival",
    detail:
      "Supported ticketing operations and on-site guest handling during the festival, working closely with the volunteer and event teams.",
  },
];

export const certifications: Certification[] = [
  {
    id: "cert-01",
    name: "BNSP Certified Fashion Designer",
    issuer: "National Professional Certification Agency (BNSP)",
    period: "2025 — 2027",
  },
  {
    id: "cert-02",
    name: "Fashion Designer — IN2MF 2024",
    issuer: "Indonesia International Modest Fashion Festival",
    period: "2024",
  },
  {
    id: "cert-03",
    name: "Fashion Designer — SWASTAMITA “Shadow of Heritage”",
    issuer: "School of Creative Industries",
    period: "2024",
  },
  {
    id: "cert-04",
    name: "Fitter — SWASTAMITA “Shadow of Heritage”",
    issuer: "School of Creative Industries",
    period: "2024",
  },
  {
    id: "cert-05",
    name: "Internship Certificate",
    issuer: "Putroh Ramadhan",
    period: "2025",
  },
  {
    id: "cert-06",
    name: "EPR-T English Proficiency Score",
    issuer: "English Proficiency Record",
    period: "Certified",
  },
];

export const achievements: Achievement[] = [
  {
    id: "ach-01",
    year: "2024",
    title: "IN2MF 2024 — “Inai” Collection",
    venue: "Jakarta Convention Center",
    detail:
      "Presented the final “Inai” collection on the Indonesia International Modest Fashion Festival runway after developing its concept, illustrations, and tech pack.",
  },
  {
    id: "ach-02",
    year: "2025",
    title: "SWASTAMITA 2025 — Fashion Show in Mall",
    venue: "School of Creative Industries",
    detail:
      "Collection presented in the Swastamita 2025 showcase, continuing the program’s focus on heritage-led fashion and live presentation.",
  },
  {
    id: "ach-03",
    year: "2024",
    title: "SWASTAMITA 2024 — Fitter",
    venue: "“Shadow of Heritage”",
    detail:
      "Dressed models in four complete Indonesian and Thai runway looks, translating styling references into a coherent show presentation.",
  },
];

export const projects: Project[] = [
  {
    id: "inai",
    index: "01",
    title: "Inai",
    subtitle: "Malam Bainai, reimagined",
    year: "2024",
    category: "Fashion Design",
    tag: "High-End Fashion",
    role: "Fashion Designer · Concept & Tech Pack",
    description:
      "Inai draws from Malam Bainai, the Minangkabau ceremony of prayer, blessing, and transition. The collection translates that intimacy into sculpted modest silhouettes, songket panels, and hand-sewn beadwork — a modern heirloom for a woman stepping into a new chapter.",
    materials: "Satin, songket, velvet, gold satin ribbon, bamboo & sequin beadwork",
    highlights: [
      "Developed the concept, mood board, and collection direction for “Malam Bainai.”",
      "Created 10 fashion illustrations with front and back views.",
      "Built a complete tech pack with construction notes and measurements.",
      "Presented the final collection on the IN2MF 2024 runway.",
    ],
    tools: ["Fashion Illustration", "Tech Pack", "Beadwork", "Songket"],
    pdf: {
      file: "/assets/pdf/projects/inai.pdf",
      pages: 3,
      cover: "/assets/pdf/projects/covers/inai.webp",
      sourcePages: [18, 7, 8],
    },
    coverAlt: "Inai editorial — three looks in burgundy and gold",
    featured: true,
  },
  {
    id: "eywas-grace",
    index: "02",
    title: "Eywa’s Grace",
    subtitle: "Techno-textile in motion",
    year: "2025",
    category: "Fashion Design",
    tag: "Smart Fashion",
    role: "Fashion Designer · Concept Development",
    description:
      "A smart-fashion study inspired by ice skating under night light. LED-infused techno-textile details create a glow that moves with the body, while sheer, sporty layers keep the silhouette light and futuristic.",
    materials: "Techno-textile, integrated LED detailing, sheer mesh",
    highlights: [
      "Researched and developed the “Eywa’s Grace” mood board.",
      "Explored techno-textile and LED detailing for movement.",
      "Developed a light, athletic silhouette for the runway.",
    ],
    tools: ["Mood Board", "Material Exploration", "Silhouette Development"],
    pdf: {
      file: "/assets/pdf/projects/eywas-grace.pdf",
      pages: 1,
      cover: "/assets/pdf/projects/covers/eywas-grace.webp",
      sourcePages: [6],
    },
    coverAlt: "Eywa’s Grace techno-textile mood board with blue LED light",
  },
  {
    id: "kawung",
    index: "03",
    title: "Kawung",
    subtitle: "Upcycled denim, inherited motif",
    year: "2025",
    category: "Fashion Design",
    tag: "Internship",
    role: "Fashion Designer & Finishing Team",
    description:
      "Developed during an internship with Putroh Ramadhan, this project gives leftover production fabric a second life. Kawung motifs are reshaped on upcycled denim, then finished with dimensional beadwork for skirts and trousers photographed in motion.",
    materials: "Upcycled denim, Kawung motif, 3D beads and payet, production leftovers",
    highlights: [
      "Transformed production fabric waste into new textile materials.",
      "Designed skirts and trousers with the traditional Kawung motif.",
      "Applied 3D beadwork and precise garment finishing.",
      "Styled the pieces for an editorial photoshoot.",
    ],
    tools: ["Upcycling", "Beadwork", "Styling"],
    pdf: {
      file: "/assets/pdf/projects/kawung.pdf",
      pages: 1,
      cover: "/assets/pdf/projects/covers/kawung.webp",
      sourcePages: [5],
    },
    coverAlt: "Kawung upcycled denim looks with beadwork, styled for a photoshoot",
  },
  {
    id: "jejak",
    index: "04",
    title: "Jejak",
    subtitle: "Material studies, quiet traces",
    year: "2026",
    category: "Fashion Design",
    tag: "Final Project",
    role: "Fashion Designer",
    description:
      "The final project in the Fashion Design & Concept series is a tactile record of craft and memory. Hand-formed swatches, yarn studies, and layered surface experiments build a quiet material language around heritage.",
    materials: "Mixed textiles, yarn, hand-finished surface studies",
    highlights: [
      "Built a tactile material library through hand-formed swatches.",
      "Developed a heritage-led concept and mood board.",
      "Presented the final project as part of the graduation portfolio.",
    ],
    tools: ["Material Studies", "Surface Design", "Concept Development"],
    pdf: {
      file: "/assets/pdf/projects/jejak.pdf",
      pages: 1,
      cover: "/assets/pdf/projects/covers/jejak.webp",
      sourcePages: [9],
    },
    coverAlt: "Jejak final project material studies and portrait",
  },
  {
    id: "reverie",
    index: "05",
    title: "Reverie",
    subtitle: "Scarf studies for Klamby",
    year: "2025",
    category: "Surface & Textile",
    tag: "Scarf Design",
    role: "Scarf Designer",
    description:
      "A scarf collection for Klamby shaped by a dreamy, feminine garden narrative. Soft florals, scalloped edges, and a blush palette turn a single accessory into a versatile styling piece.",
    materials: "Satin, tulle, organza",
    highlights: [
      "Developed the concept and mood board for “Reverie.”",
      "Designed floral and scalloped-edge scarf compositions.",
      "Built a soft colour and material palette for Klamby.",
    ],
    tools: ["Print Design", "Colour Study", "Material Selection"],
    pdf: {
      file: "/assets/pdf/projects/reverie.pdf",
      pages: 1,
      cover: "/assets/pdf/projects/covers/reverie.webp",
      sourcePages: [10],
    },
    coverAlt: "Reverie scarf designs for Klamby in soft blush tones",
  },
  {
    id: "mores",
    index: "06",
    title: "Mores",
    subtitle: "Pattern systems in repeat",
    year: "2024",
    category: "Surface & Textile",
    tag: "Surface Design",
    role: "Surface Designer",
    description:
      "Mores explores pattern as a modular system. Hand-drawn motifs are digitised and tested across square, half-drop, and brick repeats, then prepared for textile printing.",
    materials: "Digital textile print · modular repeat systems",
    highlights: [
      "Developed a modular motif library from hand-drawn elements.",
      "Tested square, half-drop, and brick repeat systems.",
      "Prepared final artwork for fabric printing.",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Repeat Pattern"],
    pdf: {
      file: "/assets/pdf/projects/mores.pdf",
      pages: 2,
      cover: "/assets/pdf/projects/covers/mores.webp",
      sourcePages: [15, 16],
    },
    coverAlt: "Mores mood board and rich red patterned textile",
  },
  {
    id: "symphonic-wood",
    index: "07",
    title: "Symphonic Wood",
    subtitle: "Tailoring in rhythm",
    year: "2024",
    category: "Fashion Design",
    tag: "Tailoring",
    role: "Fashion Designer · Tech Pack",
    description:
      "A tailoring project built on rhythm: A-line silhouettes, tiered ruffles, and gathered volume, resolved through technical drawings, material specs, and a complete tech pack.",
    materials: "Satin, cotton Toyobo, tulle, viselin, Japanese zipper",
    highlights: [
      "Created technical drawings and specification sheets.",
      "Selected materials, trims, and construction details.",
      "Developed front and back looks for presentation.",
    ],
    tools: ["Technical Drawing", "Tech Pack", "Material Selection"],
    pdf: {
      file: "/assets/pdf/projects/symphonic-wood.pdf",
      pages: 3,
      cover: "/assets/pdf/projects/covers/symphonic-wood.webp",
      sourcePages: [20, 13, 14],
    },
    coverAlt: "Symphonic Wood front and back looks in sage green",
  },
  {
    id: "eleganza",
    index: "08",
    title: "Eleganza",
    subtitle: "A business project for Miraelabel.idn",
    year: "2024",
    category: "Business",
    tag: "Business Project",
    role: "Fashion Designer & Brand Strategist",
    description:
      "A brand and collection project for Miraelabel.idn. A business model canvas meets a feminine, minimal styling direction, showing how product, positioning, and image can move as one.",
    materials: "Outerwear, monochrome layering, floral accent",
    highlights: [
      "Built a business model canvas for Miraelabel.idn.",
      "Defined customer segments, channels, and value propositions.",
      "Developed a cohesive, feminine collection image.",
    ],
    tools: ["Business Model Canvas", "Brand Strategy", "Styling"],
    pdf: {
      file: "/assets/pdf/projects/eleganza.pdf",
      pages: 3,
      cover: "/assets/pdf/projects/covers/eleganza.webp",
      sourcePages: [19, 11, 12],
    },
    coverAlt: "Eleganza business project — two monochrome looks",
  },
  {
    id: "daily-wear-styling",
    index: "09",
    title: "Daily Wear",
    subtitle: "Monochrome, off-duty",
    year: "2025",
    category: "Styling",
    tag: "Fashion Styling",
    role: "Fashion Stylist",
    description:
      "An everyday styling study in monochrome — volume, texture, and quiet statement pieces layered for movement, work, and life outside the runway.",
    materials: "Personal wardrobe, outerwear, tailoring",
    highlights: [
      "Styled three looks with a restrained monochrome palette.",
      "Balanced volume, texture, and clean tailoring.",
      "Art-directed the looks for an editorial setting.",
    ],
    tools: ["Look Styling", "Outfit Coordination", "Visual Direction"],
    pdf: {
      file: "/assets/pdf/projects/daily-wear-styling.pdf",
      pages: 2,
      cover: "/assets/pdf/projects/covers/daily-wear-styling.webp",
      sourcePages: [21, 22],
    },
    coverAlt: "Daily wear styling — three monochrome looks",
  },
];

export const projectFilters = ["All", "Fashion Design", "Surface & Textile", "Styling", "Business"] as const;
