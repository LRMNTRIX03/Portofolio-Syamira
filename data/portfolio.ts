
import { EducationEntry, ExperienceEntry, Profile, Project } from "@/types/portfolio";



export const profile: Profile = {
  name: "Syamira Layna",
  title: "Fashion Designer | Fashion Stylist ",
  tagline: "Timeless by Design, Adaptive by Nature.",
  bio: "Fresh Graduate in Fashion and Textile Craft passionate about fashion design and styling with a focus on timeless and modest fashion. Combining creativity, attention to detail, and adaptability to create refined, functional, and meaningful fashion experiences while continuously exploring innovative design concepts.",
  portrait: {
    src: "/assets/img/profile/syamira_fot.jpeg",
    alt: "Syamira",
  },
  cvHref: "/assets/pdf/cv/CV ATS SYAMIRA LAYNA.pdf",
  location: "Jakarta, Indonesia",
  email: "syamiraleen@gmail.com",
  instagram: "@syamiralayna",
  tag_box:[
    {
      "Icon" : "Instagram",
      "url" : "https://www.instagram.com/syamiralyna/",
      "name" : "syamiralayna"
    },
    {
      "Icon" : "Linkedin",
      "url" : "https://www.linkedin.com/in/syamira-layna/",
      "name" : "syamiralayna"
    }
  ]
};

export const education: EducationEntry[] = [
  {
    id: "edu-01",
    period: "2016 — 2018",
    title: "MA Fashion Design",
    place: "Akademi Mode Ravel, Paris",
    detail: "Tesis akhir tentang konstruksi busur bahu pada mantel tanpa lapisan, dengan predikat mention très bien.",
  },
  {
    id: "edu-02",
    period: "2012 — 2016",
    title: "BA Desain Tekstil & Mode",
    place: "Sekolah Tinggi Desain Purwa, Jakarta",
    detail: "Fokus riset pada tenun ikat Nusantara dan penerapannya pada potongan busana kontemporer.",
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: "exp-01",
    period: "2022 — sekarang",
    role: "Creative Director",
    place: "Studio Wirawan",
    detail: "Memimpin arah kreatif label sendiri, merilis dua koleksi siap-pakai per tahun untuk pasar Asia Tenggara.",
  },
  {
    id: "exp-02",
    period: "2019 — 2022",
    role: "Senior Pattern Maker",
    place: "Rumah Mode Solstice",
    detail: "Mengawasi pengembangan pola untuk lini couture, menerjemahkan sketsa menjadi pola siap produksi.",
  },
  {
    id: "exp-03",
    period: "2018 — 2019",
    role: "Junior Designer",
    place: "Atelier Nocturne, Paris",
    detail: "Membantu proses draping dan fitting untuk koleksi haute couture musim gugur/dingin.",
  },
];

export const projects: Project[] = [
  {
    id: "look-01",
    look: "Look 01",
    title: "Struktur Kosong",
    season: "SS25",
    category: "Ready-to-wear",
    description:
      "Serangkaian mantel tanpa lapisan yang mengeksplorasi ruang negatif di antara kain dan tubuh. Garis bahu dibiarkan lepas, menciptakan bayangan yang berubah seiring gerak pemakainya.",
    materials: "Wol dobel, katun kanvas, kancing tanduk kerbau",
    images: [
      { src: "https://picsum.photos/seed/look01-a/1000/1300", alt: "Look 01 — tampak depan mantel wol monokrom" },
      { src: "https://picsum.photos/seed/look01-b/1000/1300", alt: "Look 01 — detail bahu dan jahitan" },
      { src: "https://picsum.photos/seed/look01-c/1000/1300", alt: "Look 01 — tampak samping" },
    ],
  },
  {
    id: "look-02",
    look: "Look 02",
    title: "Kulit Kedua",
    season: "AW24",
    category: "Capsule Collection",
    description:
      "Koleksi kapsul yang bermain dengan lapisan tipis dan transparansi, terinspirasi dari kain kasa medis. Setiap potongan dirancang untuk dikenakan berlapis tanpa terasa berat.",
    materials: "Organza sutra, jersey katun, kawat baja tipis",
    images: [
      { src: "https://picsum.photos/seed/look02-a/1000/1300", alt: "Look 02 — gaun berlapis organza" },
      { src: "https://picsum.photos/seed/look02-b/1000/1300", alt: "Look 02 — detail transparansi kain" },
    ],
  },
  {
    id: "look-03",
    look: "Look 03",
    title: "Garis Patah",
    season: "SS24",
    category: "Tailoring",
    description:
      "Eksperimen pada setelan jas dengan garis potong yang sengaja dipatahkan di titik-titik anatomis, menantang aturan klasik tailoring Savile Row.",
    materials: "Wol flanel, lining kupro, kancing logam disikat",
    images: [
      { src: "https://picsum.photos/seed/look03-a/1000/1300", alt: "Look 03 — setelan jas dengan garis potong asimetris" },
      { src: "https://picsum.photos/seed/look03-b/1000/1300", alt: "Look 03 — detail jahitan garis patah" },
      { src: "https://picsum.photos/seed/look03-c/1000/1300", alt: "Look 03 — tampak belakang" },
      { src: "https://picsum.photos/seed/look03-d/1000/1300", alt: "Look 03 — detail saku" },
    ],
  },
  {
    id: "look-04",
    look: "Look 04",
    title: "Arsip Abu",
    season: "AW23",
    category: "Ready-to-wear",
    description:
      "Terinspirasi dari arsip foto keluarga hitam-putih, koleksi ini menerjemahkan gradasi abu ke dalam teknik pencelupan kain manual.",
    materials: "Katun twill, celup alami arang, benang linen",
    images: [
      { src: "https://picsum.photos/seed/look04-a/1000/1300", alt: "Look 04 — gaun dengan gradasi abu" },
      { src: "https://picsum.photos/seed/look04-b/1000/1300", alt: "Look 04 — detail tekstur celup" },
    ],
  },
  {
    id: "look-05",
    look: "Look 05",
    title: "Ruang Antara",
    season: "SS23",
    category: "Capsule Collection",
    description:
      "Koleksi kecil yang berfokus pada rok lipit dengan volume berlebih, dirancang untuk bergerak mengikuti langkah alih-alih menahannya.",
    materials: "Sutra taffeta, tulle kaku, resleting tersembunyi",
    images: [
      { src: "https://picsum.photos/seed/look05-a/1000/1300", alt: "Look 05 — rok lipit volume besar" },
      { src: "https://picsum.photos/seed/look05-b/1000/1300", alt: "Look 05 — detail lipit kain" },
      { src: "https://picsum.photos/seed/look05-c/1000/1300", alt: "Look 05 — tampak dari atas" },
    ],
  },
  {
    id: "look-06",
    look: "Look 06",
    title: "Jahitan Terbuka",
    season: "AW22",
    category: "Tailoring",
    description:
      "Koleksi debut yang membiarkan jahitan bagian dalam tampak di luar, sebuah pernyataan tentang kejujuran proses pembuatan busana.",
    materials: "Denim mentah, kanvas keras, benang katun tebal",
    images: [
      { src: "https://picsum.photos/seed/look06-a/1000/1300", alt: "Look 06 — jaket dengan jahitan terbuka" },
      { src: "https://picsum.photos/seed/look06-b/1000/1300", alt: "Look 06 — detail jahitan tampak" },
    ],
  },
];
