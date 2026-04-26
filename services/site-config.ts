export const siteConfig = {
  schoolName: "R.K. Public School",
  shortName: "RKPS",
  boardLabel: "CBSE School",
  sinceYear: "2011",
  address: "Rataul - Dhikauli Road Rataul Petrol Pump (Baghpat)",
  phoneDisplay: "8535003806",
  phoneHref: "tel:8535003806",
  email: "rkpublicschool2103@gmail.com",
  emailHref: "mailto:rkpublicschool2103@gmail.com",
  whatsappNumber: "918535003806",
  whatsappHref: "https://wa.me/918535003806",
  mapQuery:
    "Rataul%20Dhikauli%20Road%20Rataul%20Petrol%20Pump%20Baghpat",
  baseUrl: "https://rkpublicschool.example",
} as const;

export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact" },
] as const;

export const megaMenuGroups = [
  {
    title: "School",
    links: [
      { href: "/about", label: "About School" },
      { href: "/gallery", label: "Campus Gallery" },
      { href: "/notices", label: "Notice Board" },
      { href: "/contact", label: "Address & Contact" },
    ],
  },
  {
    title: "Academics",
    links: [
      { href: "/academics", label: "Academic System" },
      { href: "/academics/nursery", label: "Nursery to UKG" },
      { href: "/academics/class-1", label: "Primary Classes" },
      { href: "/academics/class-11", label: "11th & 12th Streams" },
    ],
  },
  {
    title: "Parents",
    links: [
      { href: "/parent-desk", label: "Parent Desk" },
      { href: "/documents", label: "Documents" },
      { href: "/documents/class-10", label: "Class-wise Downloads" },
      { href: "/notices", label: "Circulars & Updates" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { href: "/admissions", label: "Admission Process" },
      { href: "/documents", label: "Admission Forms" },
      { href: "/contact", label: "Campus Visit" },
      { href: "https://wa.me/918535003806", label: "WhatsApp Enquiry" },
    ],
  },
] as const;
