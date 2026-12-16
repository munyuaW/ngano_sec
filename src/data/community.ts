import type { ImageAsset, Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    name: "Dennis King'ori",
    classYear: 2023,
    currentRole: "Clinical Medicine, Kirinyaga University",
    image: { src: "/images/alumni/denis.jpeg", alt: "" },
    quote:
      "I am deeply honored to be an alumnus of Ngano Secondary School, an institution that not only nurtured my academic pursuits but also instilled values that continue to guide my personal and professional journey.",
  },
  {
    name: "Hellen Wachira",
    classYear: 2023,
    currentRole: "History & Kiswahili, MKU",
    image: { src: "/images/alumni/hellen.JPG", alt: "" },
    quote:
      "My time at Ngano Secondary School was transformative. The dedicated teachers and supportive environment helped me grow both academically and personally.",
  },
  {
    name: "Joseph Kihia",
    classYear: 2023,
    currentRole: "B.Com, MKU",
    image: { src: "/images/alumni/kihia.JPG", alt: "" },
    quote:
      "Ngano Secondary School provided me with a solid foundational education and invaluable life skills. The supportive community and dedicated teachers made all the difference in my academic journey.",
  },
  {
    name: "John Wanderi",
    classYear: 2023,
    currentRole: "Computer Science, KU",
    image: { src: "/images/alumni/wanderi.jpeg", alt: "" },
    quote:
      "My experience at Ngano Secondary School shaped both my intellect and character. The balance between academics and values created a solid foundation for my growth. It is an institution that truly nurtures excellence and integrity in every student.",
  },
  {
    name: "Alex Muriu",
    classYear: 2019,
    currentRole: "Mathematics & Computer, TUM",
    image: { src: "/images/alumni/alex.png", alt: "" },
    quote:
      "Ngano Secondary School has a vibrant community that fosters personal growth and development. I am grateful for the experiences and opportunities I had during my time here.",
  },
];

const g = (file: string, alt: string): ImageAsset => ({
  src: `/images/gallery/${file}`,
  alt,
});
const agm = "2025 Prize-giving and Mega AGM";
const compound = "A view of a section of the school compound";
const charity =
  "Boarding students and staff on a charity mission at Talitha Kum, Nyahururu";

export const gallery: ImageAsset[] = [
  g("class-of-2026.webp", "Class of 2026"),
  g("class-of-2026-3.webp", "Class of 2026"),
  g("g10-b.webp", "Grade 10 students"),
  g("g10-c.webp", "Grade 10 students"),
  g("g10-d.webp", "Grade 10 students"),
  g("agm-1.webp", agm),
  g("agm-2.webp", agm),
  g("agm-3.webp", agm),
  g("agm-2025-bishop-ngoya.webp", "Bishop Ngoya presiding over the 2025 AGM"),
  g("agm-2025-BOM.webp", "Members of the Board of Management"),
  g("agm-2025-g9.webp", "Grade 9 students perform during the 2025 AGM"),
  g("agm-2025-mca.webp", "Charagita Ward MCA aspirants at the 2025 AGM"),
  g(
    "agm-2025-music-stidents.webp",
    "Music students awarded for exemplary performance",
  ),
  g("agm-2025-sing-a-song.webp", "Students singing at the 2025 AGM"),
  g("agm-2025.webp", "Guests at the 2025 AGM"),
  g("agm-4.webp", "Best students, class of 2023/2024"),
  g("art&music.webp", "Music students"),
  g("class-of-2025.webp", "Class of 2025"),
  g(
    "governor_bursary_cheque.webp",
    "Governor Badilisha presents the bursary cheque",
  ),
  g("handball-1.webp", "Girls' handball team"),
  g("handball-2.webp", "Girls' handball team"),
  g("handball-girls-in-thika.webp", "Girls' handball team in Thika"),
  g(
    "handball-muchira.webp",
    "M.P. Muchira donates games uniforms to the handball teams",
  ),
  g("mp-muchira.webp", "M.P. Muchira with the handball teams"),
  g("lab.webp", "Science laboratory prepared for a practical"),
  g("school-bus.jpg", "The school bus"),
  g("Talithakum-1 (1).jpeg", charity),
  g("Talithakum-2.jpeg", charity),
  g("view-1.jpg", compound),
  g("view-2.jpg", compound),
  g("view-3.jpg", compound),
  g("view-4.jpg", compound),
];
