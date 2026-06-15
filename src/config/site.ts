export const siteConfig = {
  projectName: "[PROJECT_NAME]",
  shortName: "[SHORT_PROJECT_NAME]",
  tagline:
    "Helping stroke survivors and families find clarity, support, and a path forward.",
  founderName: "[FOUNDER_NAME]",
  fatherName: "[FATHER_NAME]",
  location: "[CITY, STATE OR NATIONAL]",
  contactEmail: "[CONTACT_EMAIL]",
  domain: "[DOMAIN_NAME]",
  projectStatus:
    "An independent educational and resource project in development.",
  legalStatus:
    "This project is not currently a registered nonprofit or tax-exempt organization.",
  socialLinks: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
  features: {
    donationsEnabled: false,
    eventsEnabled: false,
    storiesEnabled: true,
    newsletterEnabled: true,
    resourceSuggestionsEnabled: true,
  },
  dataRetention: {
    contactSubmissionDays: 365,
    volunteerInterestDays: 730,
    resourceSuggestionDays: 730,
  },
  fatherPortrait: undefined as
    | {
        src: string;
        alt: string;
        caption?: string;
      }
    | undefined,
  founderReviewItems: [
    "Project name, short name, domain, contact email, and service area",
    "Founder name, father name, portrait choice, and story placeholders",
    "Response-time expectations for contact submissions",
    "Volunteer and partnership intake ownership",
  ],
  clinicalReviewItems: [
    "Warning signs page",
    "What is a stroke page",
    "Hospital and discharge guide",
    "Recovery hub summaries",
    "Caregiver checklist language related to health and safety",
  ],
  legalReviewItems: [
    "Privacy policy starter draft",
    "Terms starter draft",
    "Medical disclaimer starter draft",
    "Community guidelines starter draft",
    "Future fundraising-interest language",
  ],
};

export const navigation = [
  { href: "/learn", label: "Learn" },
  { href: "/recovery", label: "Recovery" },
  { href: "/caregivers", label: "Caregivers" },
  { href: "/resources", label: "Resources" },
  { href: "/our-story", label: "Our Story" },
  { href: "/get-involved", label: "Get Involved" },
] as const;

export const resourceCategories = [
  "Emergency and warning signs",
  "Rehabilitation",
  "Aphasia and communication",
  "Mobility and equipment",
  "Caregiver support",
  "Mental and emotional health",
  "Transportation",
  "Disability and benefits",
  "Insurance and care navigation",
  "Home accessibility",
  "Support groups",
  "Employment and return to work",
  "Veterans",
  "Rural support",
  "Financial assistance",
  "Legal planning",
  "General stroke education",
] as const;

export const audienceOptions = [
  "Stroke survivors",
  "Caregivers",
  "Family members",
  "Clinicians",
  "Older adults",
  "Veterans",
  "Rural families",
] as const;

export const resourceTypeOptions = [
  "Education",
  "Government program",
  "Helpline",
  "Directory",
  "Support organization",
  "Checklist",
  "Guide",
] as const;

export const volunteerInterestOptions = [
  "Resource research",
  "Content review",
  "Caregiver perspective",
  "Survivor perspective",
  "Clinical review",
  "Accessibility review",
  "Translation",
  "Community outreach",
  "Legal or nonprofit guidance",
  "Design or technology",
  "Event support",
] as const;

export const contactTopics = [
  "General question",
  "Suggest a resource",
  "Partnership",
  "Volunteer",
  "Share feedback",
  "Media inquiry",
  "Website issue",
  "Other",
] as const;

export const consentVersion = "2026-06-15";
