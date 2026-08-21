export type Lang = "en" | "fr";

export type CategoryId =
  | "identite-acces"
  | "securite-web"
  | "securite-api"
  | "securite-mobile"
  | "securite-desktop"
  | "cloud"
  | "conteneurs-k8s"
  | "iot-firmware"
  | "detection-logging"
  | "sauvegarde-reprise"
  | "reponse-incidents"
  | "devsecops"
  | "gouvernance"
  | "conformite"
  | "detection-avancee";

export interface ChecklistItem {
  /** Optional sub-group within a checklist */
  group?: string;
  /** Short title of the checklist item */
  title: string;
  /** Short description / guidance */
  description: string;
  /** Optional short nuance, caveat, or exception shown below the description */
  tip?: string;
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
    id: "identite-acces",
    name: "Identity & Access",
    tagline: "Authentication, MFA, sessions, and access lifecycle",
    accent: "blue",
    icon: "KeyRound",
  },
  {
    id: "securite-web",
    name: "Web Application Security",
    tagline: "Injection prevention, XSS, CSRF, and security headers",
    accent: "emerald",
    icon: "ShieldCheck",
  },
  {
    id: "securite-api",
    name: "API Security",
    tagline: "Endpoint authentication, rate limiting, and secrets",
    accent: "violet",
    icon: "Code",
  },
  {
    id: "securite-mobile",
    name: "Mobile Security",
    tagline: "Native app hardening for iOS and Android",
    accent: "rose",
    icon: "Smartphone",
  },
  {
    id: "securite-desktop",
    name: "Desktop Security",
    tagline: "Endpoint hardening for workstations and laptops",
    accent: "amber",
    icon: "Monitor",
  },
  {
    id: "cloud",
    name: "Cloud Security",
    tagline: "IAM, secrets, storage, and cloud-native controls",
    accent: "sky",
    icon: "Cloud",
  },
  {
    id: "conteneurs-k8s",
    name: "Containers & Kubernetes",
    tagline: "Image hygiene, pod security, and cluster RBAC",
    accent: "cyan",
    icon: "Container",
  },
  {
    id: "iot-firmware",
    name: "IoT & Firmware",
    tagline: "Connected devices, OTA updates, and hardware trust",
    accent: "orange",
    icon: "Cpu",
  },
  {
    id: "detection-logging",
    name: "Detection & Logging",
    tagline: "Centralized logs, alerting, and anomaly detection",
    accent: "lime",
    icon: "Activity",
  },
  {
    id: "sauvegarde-reprise",
    name: "Backup & Recovery",
    tagline: "Backups, RTO/RPO, and business continuity",
    accent: "teal",
    icon: "HardDrive",
  },
  {
    id: "reponse-incidents",
    name: "Incident Response",
    tagline: "Containment, communication, and breach procedures",
    accent: "red",
    icon: "AlertTriangle",
  },
  {
    id: "devsecops",
    name: "DevSecOps",
    tagline: "Security gates in CI/CD and secure development",
    accent: "indigo",
    icon: "GitBranch",
  },
  {
    id: "gouvernance",
    name: "Governance & Risk",
    tagline: "Policies, risk registers, and vendor management",
    accent: "slate",
    icon: "Building2",
  },
  {
    id: "conformite",
    name: "Legal Compliance",
    tagline: "GDPR, consent, cookies, and data protection laws",
    accent: "purple",
    icon: "Scale",
  },
  {
    id: "detection-avancee",
    name: "Advanced Detection",
    tagline: "SOC-level threat hunting and enterprise detection",
    accent: "fuchsia",
    icon: "Radar",
  },
];
