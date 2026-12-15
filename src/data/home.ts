import type {
  ContentBlock,
  HeroSlide,
  ImageAsset,
  LeadershipStatement,
  NewsItem,
} from "@/types";

const agmCaption = "Celebrating 2023/2025 class achievements";

export const heroSlides: HeroSlide[] = [
  {
    image: {
      src: "/images/hero-slides/classes-1.webp",
      alt: "Students in class",
    },
    title: "Our Motto",
    caption: "In Pursuit of Excellence",
  },
  {
    image: {
      src: "/images/hero-slides/class-of-2026.webp",
      alt: "The class of 2026",
    },
    title: "Class of 2026",
    caption: "Victory is Ours",
  },
  {
    image: { src: "/images/hero-slides/g10-b.webp", alt: "Grade 10 students" },
    title: "Grade 10",
    caption: "Welcome to Ngano",
  },
  {
    image: {
      src: "/images/hero-slides/class-of-2023-prize-giving.webp",
      alt: "Prize giving at the 2025 AGM",
    },
    title: "2025 AGM",
    caption: agmCaption,
  },
  {
    image: {
      src: "/images/hero-slides/governor-Badilisha.webp",
      alt: "Governor Badilisha addressing students",
    },
    title: "H.E. Governor Badilisha",
    caption: "The Governor addressing the students",
  },
  {
    image: {
      src: "/images/hero-slides/tree-planting-day.webp",
      alt: "Students planting trees on Mazingira Day",
    },
    title: "Mazingira Day",
    caption: "Planting the future",
  },
  {
    image: {
      src: "/images/hero-slides/class-of-2023-prize-giving-2.webp",
      alt: "Students receiving prizes at the 2025 AGM",
    },
    title: "2025 AGM",
    caption: agmCaption,
  },
  {
    image: {
      src: "/images/hero-slides/class-of-2023-prize-giving-3.webp",
      alt: "Award winners at the 2025 AGM",
    },
    title: "2025 AGM",
    caption: agmCaption,
  },
  {
    image: {
      src: "/images/hero-slides/teaching-staff-2025.webp",
      alt: "The 2025 teaching staff",
    },
    title: "Teachers",
    caption: "Members of the teaching staff, 2025",
  },
  {
    image: {
      src: "/images/hero-slides/handball-girls-2025.webp",
      alt: "The girls' handball team",
    },
    title: "Girls' Handball Team",
    caption:
      "Representing Nyandarua County at the Thika Handball Regionals, 2025",
  },
];

export const welcome: ContentBlock & { image: ImageAsset } = {
  title: "Welcome",
  image: {
    src: "/images/hero-slides/flag-square.webp",
    alt: "The school flag square",
  },
  paragraphs: [
    "Ngano Secondary School is a mixed day and boarding, sub-county school located in Ngano, near Ngano Shopping Centre. It is one of the 11 sub-county schools in Gathanji sub-county, Nyandarua county.",
    "The school stands out as the school of choice for many students within the region, due to its above average academic performance and exemplary performance in both games and music.",
    "An aspiration for all and sundry, here students are shaped to be all-rounded and grounded in character, discipline and academic excellence.",
  ],
};

export const leadership: LeadershipStatement[] = [
  {
    role: "From the Principal",
    name: "Mr. Kimani",
    image: {
      src: "/images/teachers/principal.jpg",
      alt: "Mr. Kimani, the Principal",
    },
    paragraphs: [
      "At Ngano Secondary School, we believe in nurturing the whole child. Our dedicated staff is committed to providing a safe and supportive environment where students can thrive academically and personally.",
      "We strive to create a culture of respect, integrity, and excellence. Our mission is to empower students to become confident, responsible, and compassionate individuals who contribute positively to society.",
    ],
  },
  {
    role: "From the Deputy Principal",
    name: "Mr. Wang'ondu",
    image: {
      src: "/images/teachers/deputy.jpeg",
      alt: "Mr. Wang'ondu, the Deputy Principal",
    },
    paragraphs: [
      "Our commitment to discipline ensures that students understand the importance of responsibility and accountability in their academic journey.",
      "We believe that discipline is the bridge between goals and accomplishment, and we strive to instill this value in our students.",
      "Motivation only gets you so far, but discipline is what sustains success.",
    ],
  },
];

export const middleLeadership: LeadershipStatement[] = [
  {
    role: "Dean of Studies",
    name: "Md. Kahuha",
    image: {
      src: "/images/teachers/kahuha.jpg",
      alt: "Md. Kahuha, the Dean of Studies",
    },
    paragraphs: [
      "Education is the most powerful weapon which you can use to change the world. At Ngano Secondary School, we are committed to providing quality education that equips our students with the knowledge and skills they need to succeed in life.",
    ],
  },

  {
    role: "Dean of Students",
    name: "Mr. Muriithi",
    image: {
      src: "/images/teachers/mwai-1.jpg",
      alt: "Mr. Muriithi, the Dean of Students",
    },
    paragraphs: [
      "Students are at the heart of everything we do. Our goal is to create a supportive and inclusive environment where students feel valued and empowered to reach their full potential.",
    ],
  },
];

export const missionVision: ContentBlock[] = [
  {
    title: "Our Mission",
    paragraphs: [
      "To foster a conducive environment for quality teaching and learning to enable learners explore their full potential through effective participation in curricular and co-curricular activities.",
    ],
  },
  {
    title: "Our Vision",
    paragraphs: [
      "To foster a conducive environment for quality teaching and learning to enable learners explore their full potential through effective participation in curricular and co-curricular activities.",
    ],
  },
];

export const about: ContentBlock[] = [
  {
    title: "Our History",
    paragraphs: [
      "On 2nd February 1987, the foundation stone was laid by John M. Njuguna, then District Education Officer (D.E.O), Nyandarua District. The school was named Ngano Secondary School after the Ngano sub-location, which is located in the Gathanji Sub-County of Nyandarua County.",
      "Located along the KALRO-Charagita Road, approximately 1.5km from Gathanji town, the school was started by the initiative of the local community as a day school offering the 8-4-4 curriculum.",
      "Ngano has since grown in both size and reputation, attracting students from the surrounding areas and producing notable alumni who have excelled in various fields.",
    ],
  },
  {
    title: "Boarding and CBE",
    paragraphs: [
      "In January 2022, a boarding section for both boys and girls was introduced with an initial enrolment of 42 students, a population which has since grown to 150+ students.",
      "The introduction of the boarding section has greatly enriched the school's learning environment, allowing for more focused study and extracurricular activities.",
      "Ngano Secondary School has adapted to the changing educational landscape, becoming a cluster 4 institution under the new CBE curriculum, offering a wide range of subjects and programs in all the pathways to meet the diverse needs of its students.",
      "The school is committed to providing a holistic education that not only focuses on academic excellence but also promotes character development, leadership skills, and social responsibility among its students.",
    ],
  },
];

export const newsItems: NewsItem[] = [
  {
    kind: "event",
    title: "Regional Ball Games",
    date: "2026-05-29T18:00",
    displayDate: "May 29, 2026 · 6:00 PM",
    body: "Ngano Secondary School is proud to host the upcoming regional ball games tournament, bringing together students from across the region to compete in a spirit of sportsmanship and camaraderie. The event promises to be an exciting showcase of talent and teamwork, fostering community spirit and promoting physical fitness among our students.",
  },
  {
    kind: "news",
    title: "Grade 10 Admission Day",
    date: "2026-01-29",
    displayDate: "January 29, 2026",
    body: "The first cohort of CBE Grade 10 students was successfully admitted in January 2026. The school is excited to welcome these students and looks forward to supporting their academic journey under the new curriculum.",
  },
];
