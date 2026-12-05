import { articleContent, articleSources } from "./articleContent.js";

const topics = [
  {
    id: 1,
    title: "Can Foreigners Visit Public Hospitals in China?",
    description:
      "A practical overview of public hospital access, registration, language needs, and payment preparation for international visitors.",
    slug: "foreigners-public-hospitals-china",
  },
  {
    id: 2,
    title: "Public vs Private Hospitals in China: Which One Should You Choose?",
    description:
      "Compare common hospital options in China based on medical need, comfort, cost, language support, and complexity.",
    slug: "public-vs-private-hospitals-china",
  },
  {
    id: 3,
    title: "What Is an International Department in a Chinese Hospital?",
    description:
      "Understand how international departments may differ from regular outpatient departments in appointment flow and service model.",
    slug: "international-department-chinese-hospital",
  },
  {
    id: 4,
    title: "How to Book a Hospital Appointment in China as a Foreigner",
    description:
      "Learn why appointment routes can vary and what documents or local access tools may be useful before your visit.",
    slug: "book-hospital-appointment-china-foreigner",
  },
  {
    id: 5,
    title: "What to Prepare Before Seeing a Doctor in China",
    description:
      "A non-clinical checklist covering questions, translations, payment methods, timing, and visit expectations.",
    slug: "prepare-before-doctor-visit-china",
  },
  {
    id: 6,
    title: "Do Chinese Hospitals Accept International Insurance?",
    description:
      "Key questions to ask about direct billing, reimbursement, self-pay expectations, and required documents.",
    slug: "chinese-hospitals-international-insurance",
  },
];

export const blogPosts = topics.map(post => ({
  ...post,
  ...articleContent[post.slug],
  date: '2026-12-05',
  dateModified: '2026-12-05',
  author: 'FlorishMed China',
  sources: articleContent[post.slug].sources.map(key => articleSources[key]),
}));
