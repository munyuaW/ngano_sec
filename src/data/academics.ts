import type { DownloadItem, ExternalResource, SubjectGroup } from "@/types";

const kicdGrade10 =
  "https://kicd.ac.ke/cbc-materials/curriculum-designs/grade-ten/";

export const cbeSubjectGroups: SubjectGroup[] = [
  {
    title: "Compulsory Subjects",
    subjects: [
      "English",
      "Kiswahili",
      "ICT Skills",
      "Essential Mathematics",
      "Physical Education",
      "Community Service Learning",
    ],
    description:
      "Mandatory for all students, designed to provide a foundation in communication, digital literacy, basic numeracy, physical well-being and civic engagement.",
    link: kicdGrade10,
  },
  {
    title: "STEM",
    subjects: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "General Science",
      "Computer Science",
      "Agriculture",
      "Home Science",
    ],
    description:
      "Ideal for learners with a strong interest in Science, Technology, Engineering, and Mathematics, preparing them for careers in these fields.",
    link: kicdGrade10,
  },
  {
    title: "Social Sciences",
    subjects: [
      "Literature in English",
      "Fasihi ya Kiswahili",
      "History & Citizenship",
      "Geography",
      "Business Studies",
      "Christian Religious Education",
    ],
    description:
      "Designed for learners interested in humanities and social sciences, providing insights into human society, culture, history, and business.",
    link: kicdGrade10,
  },
  {
    title: "Arts & Sports Science",
    subjects: ["Sports and Recreation", "Physical Education"],
    description:
      "For students with a passion for sports, promoting fitness, teamwork and sportsmanship, with pathways into sports science, coaching and fitness training.",
    link: kicdGrade10,
  },
];

const subjectFiles = [
  "ICT",
  "Biology",
  "Physics",
  "Mathematics",
  "Chemistry",
  "Agriculture",
  "Business Studies",
  "Computer Science",
  "General Science",
  "Kiswahili Lugha",
  "Physical Education",
  "Sports & Recreation",
];

export const downloads: DownloadItem[] = [
  {
    title: "CBE Senior School Guide",
    file: "/downloads/CBE-Implementation-guide.pdf",
  },
  ...subjectFiles.map((subject) => ({
    title: subject,
    file: `/downloads/${subject}.pdf`,
  })),
];

const elimu = "https://www.elimulibrary.com/site/category";

export const externalResources: ExternalResource[] = [
  { title: "Records of Work", url: `${elimu}/16/records-of-work` },
  { title: "Schemes of Work", url: `${elimu}/1/schemes-of-work` },
  { title: "Lesson Plans", url: `${elimu}/2/lesson-plans` },
  { title: "Secondary Exams", url: `${elimu}/3/exams-and-homework-sec` },
  { title: "Secondary Notes", url: `${elimu}/5/secondary-notes` },
  { title: "CBE Curriculum Designs", url: `${elimu}/7/cbc-curriculum-designs` },
  {
    title: "CBE Assessment Books",
    url: `${elimu}/22/cbc-assessment-books/class-grade/32/grade-10-25-03-25-15-26-37`,
  },
];
