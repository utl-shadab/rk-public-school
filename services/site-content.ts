import { siteConfig } from "@/services/site-config";

export type NavigationItem = {
  href: string;
  label: string;
};

export type StageKey =
  | "early-years"
  | "primary"
  | "middle"
  | "secondary"
  | "senior-secondary";

export type DocumentCategory =
  | "syllabus"
  | "admission"
  | "calendar"
  | "holiday"
  | "notice"
  | "timetable"
  | "policy";

export type SchoolClass = {
  slug: string;
  label: string;
  shortLabel: string;
  stage: StageKey;
  overview: string;
  subjects: string[];
  syllabusSummary: string;
  teacher?: {
    name: string;
    role: string;
  };
  timetable: {
    day: string;
    slots: string[];
  }[];
  downloads: {
    title: string;
    href: string;
    category: DocumentCategory;
  }[];
  streams?: string[];
};

export type SchoolDocument = {
  id: string;
  title: string;
  category: DocumentCategory;
  classFilter: string;
  updatedOn: string;
  href: string;
  important?: boolean;
  summary: string;
};

export type SchoolNotice = {
  id: string;
  title: string;
  badge: string;
  date: string;
  description: string;
  important?: boolean;
  audience: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  description: string;
  width: number;
  height: number;
  category: "events" | "campus" | "activities";
};

export const siteNav: NavigationItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/admissions", label: "Admissions" },
  { href: "/academics", label: "Academics" },
  { href: "/parent-desk", label: "Parent Desk" },
  { href: "/documents", label: "Documents" },
  { href: "/notices", label: "Notices" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const schoolProfile = {
  name: siteConfig.schoolName,
  board: "CBSE aligned",
  sinceYear: siteConfig.sinceYear,
  address: siteConfig.address,
  phone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  whatsapp: siteConfig.whatsappHref,
  officeHours: "Monday to Saturday, 8:00 AM to 3:30 PM",
};

export const schoolStory =
  "R.K. Public School is a parent-trusted campus that combines disciplined academics, clear parent communication, and structured student support from nursery to class 12.";

export const schoolFacts = [
  { value: "Since 2011", label: "Established school community" },
  { value: "Nursery-12", label: "Complete academic pathway" },
  { value: "CBSE", label: "Curriculum and exam structure" },
];

export const whyChooseUs = [
  {
    short: "01",
    title: "Admission clarity",
    description:
      "Parents can move from enquiry to application to follow-up without confusion or missing paperwork.",
  },
  {
    short: "02",
    title: "Class-wise structure",
    description:
      "Every class has its own overview, subjects, timetable, downloads, and syllabus support.",
  },
  {
    short: "03",
    title: "Parent communication",
    description:
      "Notices, holiday lists, circulars, and document access stay grouped in one calm interface.",
  },
  {
    short: "04",
    title: "Trust and operations",
    description:
      "Transport, timings, fee guidance, rules, and local contact details are easy to find on mobile.",
  },
];

const timetableByStage: Record<StageKey, { day: string; slots: string[] }[]> = {
  "early-years": [
    { day: "Monday", slots: ["Circle time", "Phonics", "Play lab", "Story corner"] },
    { day: "Tuesday", slots: ["Numeracy", "Rhymes", "Art", "Outdoor play"] },
    { day: "Wednesday", slots: ["Language", "Motor skills", "Music", "Story corner"] },
    { day: "Thursday", slots: ["Numeracy", "Theme work", "Craft", "Free reading"] },
    { day: "Friday", slots: ["Phonics", "Activity lab", "Games", "Reflection"] },
  ],
  primary: [
    { day: "Monday", slots: ["English", "Mathematics", "EVS", "Computer"] },
    { day: "Tuesday", slots: ["Hindi", "Mathematics", "EVS", "Art"] },
    { day: "Wednesday", slots: ["English", "Science", "GK", "Sports"] },
    { day: "Thursday", slots: ["Hindi", "Mathematics", "Social studies", "Library"] },
    { day: "Friday", slots: ["English", "Science", "Value education", "Activity"] },
  ],
  middle: [
    { day: "Monday", slots: ["English", "Mathematics", "Science", "Computer"] },
    { day: "Tuesday", slots: ["Hindi", "Mathematics", "Social science", "Art"] },
    { day: "Wednesday", slots: ["English", "Science", "Sanskrit", "Sports"] },
    { day: "Thursday", slots: ["Hindi", "Mathematics", "Social science", "Library"] },
    { day: "Friday", slots: ["English", "Science", "Work education", "Activity"] },
  ],
  secondary: [
    { day: "Monday", slots: ["English", "Mathematics", "Science", "IT"] },
    { day: "Tuesday", slots: ["Hindi", "Mathematics", "Social science", "Lab"] },
    { day: "Wednesday", slots: ["English", "Science", "Skill", "Sports"] },
    { day: "Thursday", slots: ["Hindi", "Mathematics", "Social science", "Library"] },
    { day: "Friday", slots: ["English", "Science", "Assessment prep", "Activity"] },
  ],
  "senior-secondary": [
    { day: "Monday", slots: ["Core 1", "Core 2", "Language", "Practical"] },
    { day: "Tuesday", slots: ["Core 1", "Core 3", "Core 2", "Tutorial"] },
    { day: "Wednesday", slots: ["Language", "Core 3", "Practical", "Sports"] },
    { day: "Thursday", slots: ["Core 1", "Core 2", "Core 3", "Library"] },
    { day: "Friday", slots: ["Revision", "Assessment", "Mentoring", "Activity"] },
  ],
};

function createClassData(
  slug: string,
  label: string,
  stage: StageKey,
  subjects: string[],
  overview: string,
  syllabusSummary: string,
  teacherName: string,
  teacherRole: string,
  streams?: string[],
): SchoolClass {
  const shortLabel = label.replace("Class ", "").trim();

  return {
    slug,
    label,
    shortLabel,
    stage,
    overview,
    subjects,
    syllabusSummary,
    teacher: {
      name: teacherName,
      role: teacherRole,
    },
    timetable: timetableByStage[stage],
    downloads: [
      {
        title: `${label} syllabus`,
        href: "/docs/syllabus-pack.pdf",
        category: "syllabus",
      },
      {
        title: `${label} timetable`,
        href: "/docs/timetable-pack.pdf",
        category: "timetable",
      },
      {
        title: `${label} circulars`,
        href: "/docs/parent-circular-pack.pdf",
        category: "notice",
      },
    ],
    streams,
  };
}

export const classes: SchoolClass[] = [
  createClassData(
    "nursery",
    "Nursery",
    "early-years",
    ["Phonics readiness", "Number sense", "Motor skills", "Creative play"],
    "Nursery introduces school routines gently through language play, movement, storytelling, and guided social development.",
    "The early-years syllabus focuses on readiness: listening, speaking, sensory learning, fine-motor practice, and joyful participation.",
    "Anjali Mehra",
    "Early years coordinator",
  ),
  createClassData(
    "lkg",
    "LKG",
    "early-years",
    ["Language building", "Numeracy", "Art and expression", "Theme learning"],
    "LKG strengthens speaking confidence, pre-writing patterns, numeracy foundations, and classroom independence.",
    "Students build stronger recognition, pattern awareness, language comfort, and activity-based learning habits.",
    "Priya Saini",
    "Kindergarten mentor",
  ),
  createClassData(
    "ukg",
    "UKG",
    "early-years",
    ["Reading readiness", "Numeracy", "Environmental awareness", "Music and rhythm"],
    "UKG prepares children for primary school through structured pre-literacy, number readiness, and confidence in routine work.",
    "The UKG plan bridges early learning to formal schooling with reading readiness, number operations, and social confidence.",
    "Meenakshi Rao",
    "Senior kindergarten mentor",
  ),
  createClassData(
    "class-1",
    "Class 1",
    "primary",
    ["English", "Hindi", "Mathematics", "EVS", "Art"],
    "Class 1 builds foundational literacy, classroom discipline, reading habits, and a confident transition into formal schooling.",
    "The syllabus covers language basics, number operations, EVS concepts, handwriting, and oral participation.",
    "Shikha Malhotra",
    "Primary class teacher",
  ),
  createClassData(
    "class-2",
    "Class 2",
    "primary",
    ["English", "Hindi", "Mathematics", "EVS", "Computer basics"],
    "Class 2 expands fluency in reading, writing, and foundational maths while keeping activity-led learning visible.",
    "Students move into stronger reading comprehension, basic computation, EVS understanding, and computer exposure.",
    "Pooja Arora",
    "Primary class teacher",
  ),
  createClassData(
    "class-3",
    "Class 3",
    "primary",
    ["English", "Hindi", "Mathematics", "EVS", "Computer", "GK"],
    "Class 3 introduces more structured subject learning and strengthens writing, numeracy, and environmental understanding.",
    "The class syllabus focuses on subject rhythm, notebook practice, reading fluency, and basic digital awareness.",
    "Nidhi Chauhan",
    "Primary academic mentor",
  ),
  createClassData(
    "class-4",
    "Class 4",
    "primary",
    ["English", "Hindi", "Mathematics", "EVS", "Computer", "Art"],
    "Class 4 deepens concept clarity and encourages more independent classwork and presentation skills.",
    "Syllabus coverage includes stronger arithmetic, reading comprehension, EVS detail, and project-based tasks.",
    "Rashmi Kapoor",
    "Primary academic mentor",
  ),
  createClassData(
    "class-5",
    "Class 5",
    "primary",
    ["English", "Hindi", "Mathematics", "Science readiness", "Social readiness", "Computer"],
    "Class 5 prepares students for middle school by strengthening subject stamina, assessment habits, and writing structure.",
    "Students start moving toward more distinct science and social studies thinking with stronger revision routines.",
    "Vikas Tandon",
    "Upper primary lead",
  ),
  createClassData(
    "class-6",
    "Class 6",
    "middle",
    ["English", "Hindi", "Mathematics", "Science", "Social science", "Sanskrit", "Computer"],
    "Class 6 marks the transition into middle school with distinct subjects, clearer note-making, and stronger homework accountability.",
    "The syllabus is CBSE-aligned and emphasizes concept building, reading habits, and subject-specific vocabulary.",
    "Neha Talwar",
    "Middle school coordinator",
  ),
  createClassData(
    "class-7",
    "Class 7",
    "middle",
    ["English", "Hindi", "Mathematics", "Science", "Social science", "Sanskrit", "Computer"],
    "Class 7 strengthens analytical learning, subject depth, and regular revision while keeping teacher support close.",
    "Students work through a more demanding curriculum in maths, science, social science, and languages.",
    "Karan Awasthi",
    "Middle school coordinator",
  ),
  createClassData(
    "class-8",
    "Class 8",
    "middle",
    ["English", "Hindi", "Mathematics", "Science", "Social science", "Sanskrit", "Computer"],
    "Class 8 consolidates middle-school concepts and prepares students for the expectations of secondary classes.",
    "The syllabus sharpens note-making, assessment discipline, and readiness for board-pattern thinking in the next stage.",
    "Ritu Anand",
    "Middle school academic lead",
  ),
  createClassData(
    "class-9",
    "Class 9",
    "secondary",
    ["English", "Hindi", "Mathematics", "Science", "Social science", "IT"],
    "Class 9 introduces a board-oriented rhythm with more structured tests, lab work, and revision planning.",
    "The syllabus follows the CBSE pattern closely and requires stronger consistency in classwork, assignments, and unit tests.",
    "Sanjay Bhatia",
    "Secondary mentor",
  ),
  createClassData(
    "class-10",
    "Class 10",
    "secondary",
    ["English", "Hindi", "Mathematics", "Science", "Social science", "IT"],
    "Class 10 focuses on concept mastery, board preparation habits, time management, and performance tracking.",
    "The syllabus is planned with revision blocks, mock assessments, and structured teacher intervention before board exams.",
    "Aditi Nanda",
    "Board exam coordinator",
  ),
  createClassData(
    "class-11",
    "Class 11",
    "senior-secondary",
    ["English core", "Subject combination", "Practical / project work", "Career guidance"],
    "Class 11 opens the stream-based senior secondary structure and helps students settle into deeper academic specialization.",
    "Students choose among science, commerce, and arts streams with subject grouping, project work, and progression tracking.",
    "Raghav Sethi",
    "Senior secondary mentor",
    ["Science", "Commerce", "Arts"],
  ),
  createClassData(
    "class-12",
    "Class 12",
    "senior-secondary",
    ["English core", "Stream subjects", "Practical / project work", "Exam strategy"],
    "Class 12 focuses on board readiness, stream-specific depth, revision cycles, and admission-oriented counseling support.",
    "The final-year plan is built around board preparedness, practical files, targeted assessments, and mentoring support.",
    "Sonal Khurana",
    "Senior secondary mentor",
    ["Science", "Commerce", "Arts"],
  ),
];

export const classFilters = [
  { slug: "all", label: "All classes" },
  ...classes.map((item) => ({ slug: item.slug, label: item.label })),
];

export const academicPrograms = [
  {
    stage: "Early years",
    title: "Nursery to UKG",
    description:
      "Foundational schooling built around language readiness, number sense, social comfort, and predictable routines.",
    points: [
      "Readiness before pressure",
      "Teacher-guided play and activity",
      "Fine motor and phonics support",
      "Daily parent visibility on routines",
    ],
  },
  {
    stage: "Primary",
    title: "Classes 1 to 5",
    description:
      "Primary school strengthens reading, writing, numeracy, and curiosity while giving students clear study habits early.",
    points: [
      "Reading and writing confidence",
      "Core subject consistency",
      "Activity and computer exposure",
      "Simple assessment rhythm",
    ],
  },
  {
    stage: "Middle to senior secondary",
    title: "Classes 6 to 12",
    description:
      "From structured subject learning to board readiness and stream specialization, the academic system becomes progressively sharper.",
    points: [
      "CBSE-aligned subject progression",
      "Exam preparation and revision systems",
      "Stream planning for 11th-12th",
      "Documented timetables, syllabus, and downloads",
    ],
  },
];

export const cbseFramework = [
  {
    title: "Curriculum alignment",
    description:
      "Lesson planning follows CBSE subject structure and expected learning progression, with updates mapped into yearly teaching plans.",
  },
  {
    title: "Assessment rhythm",
    description:
      "Classwork, periodic tests, half-yearly reviews, practicals, and annual exams are organized in a predictable sequence.",
  },
  {
    title: "Documentation and circulars",
    description:
      "Syllabus packs, class notices, holiday lists, and parent circulars are grouped so distribution stays clean and consistent.",
  },
];

export const streams = [
  {
    name: "Science",
    subjects: ["Physics", "Chemistry", "Mathematics / Biology", "English", "Optional"],
    description:
      "Built for students planning engineering, medical, data, or scientific pathways with practical and concept depth.",
  },
  {
    name: "Commerce",
    subjects: ["Accountancy", "Business studies", "Economics", "English", "Optional"],
    description:
      "Designed for business, finance, management, and commerce-oriented higher education tracks.",
  },
  {
    name: "Arts",
    subjects: ["History", "Political science", "Geography / Sociology", "English", "Optional"],
    description:
      "A balanced stream for humanities, law, public policy, design thinking, and social sciences.",
  },
];

export const examStructure = [
  {
    title: "Periodic assessment",
    description:
      "Smaller tests identify gaps early and help teachers adjust support before major exams.",
  },
  {
    title: "Term reviews",
    description:
      "Half-yearly and annual examinations measure cumulative understanding with clearer revision milestones.",
  },
  {
    title: "Board preparation",
    description:
      "Classes 9 to 12 follow a more disciplined revision, mock test, and intervention cycle.",
  },
];

export const parentDesk = {
  timings: [
    "School office: 8:00 AM to 3:30 PM",
    "Student dispersal support available by route",
    "Saturday remains active for school operations and selected activities",
  ],
  guidelines: [
    "Uniform, punctuality, and diary communication are expected daily.",
    "Leave information should be shared in advance where possible.",
    "Parent queries are routed through class teachers or the front desk for faster resolution.",
  ],
  transport: [
    "Route planning is shared in advance with timing windows.",
    "Students are released only through confirmed pickup or route systems.",
    "Transport updates are distributed through notice and circular channels.",
  ],
  feeInfo: [
    "Fee information is shared clearly at the time of admission.",
    "Schedule reminders and circulars are grouped in the parent document system.",
    "No online payment integration is included in this UI layer.",
  ],
  communicationChannels: [
    {
      title: "Notice board",
      description: "Date-based updates for academic, operational, and holiday information.",
      href: "/notices",
    },
    {
      title: "Document centre",
      description: "Syllabus packs, holiday lists, admission documents, and circulars.",
      href: "/documents",
    },
    {
      title: "Contact support",
      description: "Phone, email, and campus visit options for direct parent communication.",
      href: "/contact",
    },
  ],
};

export const facilities = [
  {
    title: "Transport",
    description:
      "Organized route communication and safer student movement for everyday school travel.",
    icon: "bus",
  },
  {
    title: "Library",
    description:
      "Quiet reading spaces that support habit-building, reference work, and independent learning.",
    icon: "library",
  },
  {
    title: "Smart classes",
    description:
      "Technology supports concept clarity without turning the classroom into a distracting screen-heavy environment.",
    icon: "screen",
  },
  {
    title: "Sports",
    description:
      "Daily movement, games, and activity zones that support confidence, fitness, and school participation.",
    icon: "trophy",
  },
  {
    title: "Safety",
    description:
      "Structured campus discipline, supervised movement, and clear release routines for students.",
    icon: "shield",
  },
];

export const staffHighlights = [
  { name: "Anjali Mehra", role: "Early years coordinator" },
  { name: "Neha Talwar", role: "Middle school coordinator" },
  { name: "Aditi Nanda", role: "Board exam coordinator" },
  { name: "Sonal Khurana", role: "Senior secondary mentor" },
];

export const galleryItems: GalleryItem[] = [
  {
    src: "/gallery/campus-courtyard.svg",
    alt: "School courtyard illustration",
    title: "Campus arrival zone",
    description: "A calm and organized entry experience that supports safety and first impressions.",
    width: 1280,
    height: 760,
    category: "campus",
  },
  {
    src: "/gallery/class-discussion.svg",
    alt: "Students in guided classroom discussion",
    title: "Guided classroom discussion",
    description: "Teacher-led participation that keeps the room focused and supportive.",
    width: 960,
    height: 760,
    category: "activities",
  },
  {
    src: "/gallery/science-lab.svg",
    alt: "Science lab illustration",
    title: "Practical science learning",
    description: "Hands-on sessions that help older students connect theory with disciplined practice.",
    width: 960,
    height: 760,
    category: "activities",
  },
  {
    src: "/gallery/assembly-stage.svg",
    alt: "School assembly illustration",
    title: "Assembly and events",
    description: "Stage-facing activities that build confidence and school identity.",
    width: 1280,
    height: 760,
    category: "events",
  },
  {
    src: "/gallery/library-lab.svg",
    alt: "Library and lab spaces illustration",
    title: "Library and lab spaces",
    description: "Academic infrastructure designed for reading, exploration, and study support.",
    width: 960,
    height: 760,
    category: "campus",
  },
  {
    src: "/gallery/activity-court.svg",
    alt: "Student activity court illustration",
    title: "Sports and movement",
    description: "Activity zones that encourage healthy routines and participation.",
    width: 960,
    height: 760,
    category: "events",
  },
];

export const galleryCategories = [
  { slug: "all", label: "All" },
  { slug: "campus", label: "Campus" },
  { slug: "events", label: "Events" },
  { slug: "activities", label: "Activities" },
];

export const testimonials = [
  {
    name: "Ritu Sharma",
    role: "Parent of class 4 student",
    quote:
      "The school feels organized, and we always know where to find the right circular, timing, or academic update.",
  },
  {
    name: "Arjun Verma",
    role: "Student, class 10",
    quote:
      "The schedule and revision structure helped me stay calmer before exams because expectations were always clear.",
  },
  {
    name: "Neha Gupta",
    role: "Parent of nursery student",
    quote:
      "From admission enquiry to the first week of school, the process felt transparent and easy to follow.",
  },
];

export const notices: SchoolNotice[] = [
  {
    id: "notice-1",
    badge: "Admissions",
    date: "2026-04-24",
    title: "Admissions open for the 2026-27 session",
    description:
      "Application enquiries are open from nursery to class 9, with campus visits scheduled on working days.",
    important: true,
    audience: "All parents",
  },
  {
    id: "notice-2",
    badge: "Orientation",
    date: "2026-04-21",
    title: "Parent orientation for newly admitted students",
    description:
      "A structured orientation will cover school timings, uniform, transport, and communication channels.",
    audience: "New admissions",
  },
  {
    id: "notice-3",
    badge: "Holiday",
    date: "2026-04-17",
    title: "Updated holiday list released for summer term",
    description:
      "The holiday calendar is now available in the document centre for all classes.",
    audience: "All parents",
  },
  {
    id: "notice-4",
    badge: "Examination",
    date: "2026-04-12",
    title: "Periodic test timetable uploaded for classes 6 to 10",
    description:
      "Parents can download the latest assessment timetable through the class-wise academic section.",
    audience: "Classes 6-10",
  },
  {
    id: "notice-5",
    badge: "Transport",
    date: "2026-04-08",
    title: "Transport route revision for the new session",
    description:
      "Updated route timing windows and pickup guidance are available for review.",
    audience: "Transport users",
  },
  {
    id: "notice-6",
    badge: "Documents",
    date: "2026-04-03",
    title: "Prospectus, fee summary, and checklist refreshed",
    description:
      "The admission document set has been refreshed with the latest session information.",
    audience: "Admission enquiries",
  },
];

export function isNoticeNew(date: string) {
  const current = new Date("2026-04-26T00:00:00.000Z");
  const updated = new Date(date);
  const diff = current.getTime() - updated.getTime();

  return diff <= 1000 * 60 * 60 * 24 * 10;
}

export const documents: SchoolDocument[] = [
  {
    id: "doc-1",
    title: "Admission checklist",
    category: "admission",
    classFilter: "all",
    updatedOn: "2026-04-20",
    href: "/docs/admission-checklist.pdf",
    important: true,
    summary: "Essential paperwork and parent guidance for the enquiry-to-admission process.",
  },
  {
    id: "doc-2",
    title: "School prospectus",
    category: "admission",
    classFilter: "all",
    updatedOn: "2026-04-18",
    href: "/docs/school-prospectus.pdf",
    summary: "Overview of school culture, academics, campus systems, and parent information.",
  },
  {
    id: "doc-3",
    title: "Fee information pack",
    category: "policy",
    classFilter: "all",
    updatedOn: "2026-04-16",
    href: "/docs/fee-structure.pdf",
    summary: "Session-wise general fee guidance and related operational notes.",
  },
  {
    id: "doc-4",
    title: "CBSE syllabus pack",
    category: "syllabus",
    classFilter: "all",
    updatedOn: "2026-04-22",
    href: "/docs/syllabus-pack.pdf",
    important: true,
    summary: "Consolidated syllabus pack aligned with the class-level academic structure.",
  },
  {
    id: "doc-5",
    title: "Class timetable pack",
    category: "timetable",
    classFilter: "all",
    updatedOn: "2026-04-19",
    href: "/docs/timetable-pack.pdf",
    summary: "Static timetable sheets organized by class stage for quick parent reference.",
  },
  {
    id: "doc-6",
    title: "Parent circular pack",
    category: "notice",
    classFilter: "all",
    updatedOn: "2026-04-15",
    href: "/docs/parent-circular-pack.pdf",
    summary: "Important circulars covering operations, assessments, and school routines.",
  },
  {
    id: "doc-7",
    title: "Holiday list",
    category: "holiday",
    classFilter: "all",
    updatedOn: "2026-04-17",
    href: "/docs/holiday-list.pdf",
    summary: "Session holiday schedule and key non-instructional dates.",
  },
  {
    id: "doc-8",
    title: "Class 10 exam guide",
    category: "policy",
    classFilter: "class-10",
    updatedOn: "2026-04-11",
    href: "/docs/cbse-exam-guide.pdf",
    summary: "Board-facing academic guidance for exam planning and revision.",
  },
  {
    id: "doc-9",
    title: "Class 12 stream guide",
    category: "policy",
    classFilter: "class-12",
    updatedOn: "2026-04-10",
    href: "/docs/cbse-exam-guide.pdf",
    summary: "Senior secondary stream and board preparation guidance.",
  },
];

export const assessmentPoints = [
  {
    title: "Low-pressure checkpoints",
    description:
      "Shorter assessments catch learning gaps early without making the system feel chaotic.",
  },
  {
    title: "Teacher intervention windows",
    description:
      "Students needing support are identified through classwork, tests, and visible review patterns.",
  },
  {
    title: "Parent visibility",
    description:
      "Parents can understand what changed, what matters now, and what to download next.",
  },
];

export const leadershipPrinciples = [
  {
    title: "Clarity before complexity",
    description:
      "The school experience should feel easier to understand, not more difficult to decode.",
  },
  {
    title: "Discipline with care",
    description:
      "Calm order helps children feel secure enough to learn, participate, and grow.",
  },
  {
    title: "Progress that can be seen",
    description:
      "Parents should be able to track what is being taught, shared, and expected.",
  },
];

export const timeline = [
  {
    year: "2011",
    title: "Foundation years",
    description:
      "The school began with an emphasis on stable classroom systems and close parent relationships.",
  },
  {
    year: "2017",
    title: "Infrastructure expansion",
    description:
      "Additional academic spaces and operational systems allowed the campus to support more grades effectively.",
  },
  {
    year: "2023",
    title: "Senior academic strengthening",
    description:
      "The school refined board-facing revision and stream planning for secondary and senior secondary learners.",
  },
];

export const contactDetails = [
  {
    title: "Call admissions",
    value: schoolProfile.phone,
  },
  {
    title: "Email support",
    value: schoolProfile.email,
  },
  {
    title: "Visit the campus",
    value: schoolProfile.address,
  },
  {
    title: "Office hours",
    value: schoolProfile.officeHours,
  },
  {
    title: "Legacy",
    value: `Serving families since ${schoolProfile.sinceYear}`,
  },
];

export const admissionsChecklist = [
  {
    title: "Send an enquiry",
    description:
      "Parents start with a phone call, WhatsApp message, or form enquiry to confirm class availability.",
  },
  {
    title: "Receive the document set",
    description:
      "Admission checklist, prospectus, and fee guidance are shared in a clean downloadable package.",
  },
  {
    title: "Submit the form",
    description:
      "The school reviews core student details and required documents before confirmation steps.",
  },
  {
    title: "Follow-up and campus visit",
    description:
      "A final call or visit helps complete the process with clarity on timings, transport, and rules.",
  },
];

export const faqItems = [
  {
    question: "How does the admission process work?",
    answer:
      "Parents can start through enquiry, review the document pack, submit the required form details, and then complete school follow-up through phone or campus visit.",
  },
  {
    question: "Does the school provide class-wise syllabus and timetable documents?",
    answer:
      "Yes. The academic system is organized class by class, and syllabus packs, timetables, circulars, and related downloads are grouped for easy access.",
  },
  {
    question: "Is the curriculum aligned with CBSE?",
    answer:
      "The site is structured around a CBSE-aligned academic model with subject grouping, exam rhythm, and senior-secondary streams for classes 11 and 12.",
  },
  {
    question: "How do parents receive notices and school updates?",
    answer:
      "Important notices, circulars, holiday lists, and operational updates are organized in a server-rendered notice board and document centre.",
  },
  {
    question: "Is transport information available online?",
    answer:
      "Yes. The parent-facing sections include route communication guidance, school timings, and transport-related updates.",
  },
  {
    question: "Can parents see general fee-related information online?",
    answer:
      "Yes. A fee information pack is included in the document system for clarity, though no payment integration is part of this interface.",
  },
];

export function getClassBySlug(slug: string) {
  return classes.find((item) => item.slug === slug);
}

export function getDocumentsByFilter(filter: string) {
  if (filter === "all") {
    return documents;
  }

  return documents.filter(
    (item) => item.classFilter === "all" || item.classFilter === filter,
  );
}

export function getGalleryByCategory(category: string) {
  if (category === "all") {
    return galleryItems;
  }

  return galleryItems.filter((item) => item.category === category);
}
