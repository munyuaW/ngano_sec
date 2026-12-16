import type { DepartmentCategory } from "@/types";

const placeholderHead = { src: "/images/teachers/dummy_img.jpg", alt: "" };

export const departmentCategories: DepartmentCategory[] = [
  {
    slug: "academics",
    name: "Academics",
    icon: "graduationCap",
    summary:
      "Our academic departments cover mathematics, the sciences, languages, humanities, technical subjects and examinations.",
    departments: [
      {
        name: "Mathematics",
        headImage: placeholderHead,
        subjects: ["Core Maths", "Essential Maths"],
        statementTitle: "From the Head of Department",
        statement:
          "Mathematics is the center of modern education. It is called the language of science. To equip our students with a scientific worldview, we use mathematics to nurture their curiosity, sharpen their analytical problem-solving skills, and instill a creative and objective approach to issues in social and professional life.",
      },
      {
        name: "Sciences",
        headImage: {
          src: "/images/teachers/mugo.jpg",
          alt: "Head of the Sciences department",
        },
        subjects: ["Physics", "Chemistry", "Biology"],
        statementTitle: "From the Head of Department",
        statement:
          "Science is the pursuit of knowledge and understanding of the natural world through observation and experimentation. Our department is committed to fostering a love for science in our students and encouraging them to think critically about the world around them.",
      },
      {
        name: "Languages",
        headImage: {
          src: "/images/teachers/kiruthi.jpg",
          alt: "Head of the Languages department",
        },
        subjects: ["English", "Kiswahili"],
        statementTitle: "From the Head of Department",
        statement:
          "Language is the foundation of communication and understanding. Since effective communication is a universal skill, our department is dedicated to helping students develop their language skills, enabling them to express themselves clearly and confidently, in both speech and writing.",
      },
      {
        name: "Humanities",
        headImage: {
          src: "/images/teachers/mbugua.jpg",
          alt: "Head of the Humanities department",
        },
        subjects: ["History", "Geography", "CRE"],
        statementTitle: "From the Head of Department",
        statement:
          "The human society is a complex web of interactions. Here we explore the human experience and culture, history and religion, encouraging our students to engage with diverse perspectives and ideas, helping them to become informed, active and well-adjusted citizens at home and in the world.",
      },
      {
        name: "Technical",
        headImage: placeholderHead,
        subjects: ["Agriculture", "Business Studies", "ICT"],
        statementTitle: "From the Head of Department",
        statement:
          "Our focus is to equip students with practical skills and knowledge in information technology, agriculture and entrepreneurship. We emphasize hands-on learning and real-world problem-solving.",
      },
      {
        name: "Exams",
        headImage: placeholderHead,
        statementTitle: "From the Head of Department",
        statement:
          "Examinations play a crucial role in the educational process, providing a means to assess student learning and understanding. Our department is dedicated to ensuring that assessments are fair, comprehensive, and aligned with the curriculum.",
      },
    ],
  },
  {
    slug: "games",
    name: "Games",
    icon: "volleyball",
    summary:
      "Sports and physical education that build fitness, teamwork and sportsmanship.",
    departments: [
      {
        name: "Games",
        headImage: placeholderHead,
        statementTitle: "From the Head of Department",
        statement:
          "Physical education and sports play a crucial role in the holistic development of students. Our department is dedicated to promoting physical fitness, teamwork, and sportsmanship through a variety of sports and activities. We believe that participation in sports helps students develop important life skills such as discipline, leadership, and resilience. We encourage all students to get involved, stay active, and strive for excellence in their chosen sports.",
        featureImage: {
          src: "/images/gallery/handball-girls-in-thika.webp",
          alt: "The girls' handball team at the Thika regionals",
        },
      },
    ],
  },
  {
    slug: "student-support",
    name: "Student Support",
    icon: "users",
    summary:
      "Guidance, counseling, clubs and societies that support every learner beyond the classroom.",
    departments: [
      {
        name: "Guidance & Counseling",
        headImage: {
          src: "/images/teachers/annG.JPG",
          alt: "Head of Guidance and Counseling",
        },
        statementTitle: "From the Head of Department",
        statement:
          "When life throws curveballs, we find ourselves in need of a hand to hold on to. While this is the normal human experience, it can be especially challenging for students navigating the complexities of adolescence and early adulthood. Our commitment is to provide a safe and supportive environment where students can feel seen, heard, and valued.",
      },
      {
        name: "Societies",
        headImage: placeholderHead,
        statementTitle: "From the Patrons",
        statement:
          "Clubs and societies offer an alternate avenue for socialization, exploration, creativity, and personal growth outside the traditional classroom setting. Religious societies foster a sense of community and belonging among students, besides helping them grow spiritually and morally upright. All students are encouraged to actively participate in these groups and make the most of their school experience.",
      },
    ],
  },
  {
    slug: "music",
    name: "Music",
    icon: "guitar",
    summary:
      "Art and music programmes that nurture creativity and self-expression.",
    departments: [
      {
        name: "Art and Music",
        headImage: placeholderHead,
        statementTitle: "From the Head of Department",
        statement:
          "Art and music are essential components of a well-rounded education. They foster creativity, self-expression, and cultural appreciation. Our department is dedicated to providing students with opportunities to explore their artistic talents and develop their skills in various mediums. We believe that every student has the potential to be an artist, and we are here to nurture that potential.",
        featureImage: {
          src: "/images/gallery/art&music.webp",
          alt: "Music students performing",
        },
      },
    ],
  },
];

export function getDepartmentCategory(slug: string | undefined) {
  return departmentCategories.find((category) => category.slug === slug);
}
