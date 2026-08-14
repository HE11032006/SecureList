export type CategoryId = "website" | "web-app" | "mobile" | "design-system" | "flows";

export interface ChecklistItem {
  /** Optional sub-group within a checklist */
  group?: string;
  /** Short title of the checklist item */
  title: string;
  /** Short description / guidance */
  description: string;
}

export interface Checklist {
  slug: string;
  title: string;
  category: CategoryId;
  /** Longer description shown on the detail page */
  summary: string;
  /** Icon name from lucide-react */
  icon: string;
  items: ChecklistItem[];
  /** Slugs of related checklists (same or other categories) */
  related?: string[];
}

export interface Category {
  id: CategoryId;
  name: string;
  /** Short tagline shown on the home section header */
  tagline: string;
  /** Accent color class for the category */
  accent: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "website",
    name: "Website",
    tagline: "Marketing pages and public sites",
    accent: "sky",
    icon: "Globe",
  },
  {
    id: "web-app",
    name: "Web App",
    tagline: "Logged-in product surfaces",
    accent: "emerald",
    icon: "LayoutDashboard",
  },
  {
    id: "mobile",
    name: "Mobile app",
    tagline: "Native iOS and Android screens",
    accent: "violet",
    icon: "Smartphone",
  },
  {
    id: "design-system",
    name: "Design system",
    tagline: "Reusable components and tokens",
    accent: "amber",
    icon: "Component",
  },
  {
    id: "flows",
    name: "Flows",
    tagline: "Multi-step user journeys",
    accent: "rose",
    icon: "Workflow",
  },
];
