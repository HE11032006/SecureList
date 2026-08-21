import type { CategoryId, Lang } from "../types";

export interface TagDefinition {
  id: string;
  name: Record<Lang, string>;
  categoryMatches?: CategoryId[];
  slugMatches?: string[];
  color: string;
}

export const TAG_DEFINITIONS: TagDefinition[] = [
  {
    id: "owasp",
    name: { en: "OWASP Top 10", fr: "OWASP Top 10" },
    categoryMatches: ["securite-web", "securite-api", "securite-mobile"],
    color: "bg-[#eef2ff] text-[#3730a3] border-[#c7d2fe]",
  },
  {
    id: "rgpd",
    name: { en: "GDPR / RGPD", fr: "RGPD / GDPR" },
    categoryMatches: ["conformite"],
    slugMatches: ["breach-notification-communication"],
    color: "bg-[#fdf2f8] text-[#9d174d] border-[#fbcfe8]",
  },
  {
    id: "nist",
    name: { en: "NIST CSF 2.0", fr: "NIST CSF 2.0" },
    categoryMatches: ["gouvernance", "detection-avancee", "detection-logging", "reponse-incidents"],
    color: "bg-[#f0fdf4] text-[#166534] border-[#bbf7d0]",
  },
  {
    id: "iso27001",
    name: { en: "ISO 27001", fr: "ISO 27001" },
    categoryMatches: ["identite-acces", "sauvegarde-reprise", "cloud"],
    color: "bg-[#f8fafc] text-[#334155] border-[#cbd5e1]",
  },
  {
    id: "cis",
    name: { en: "CIS Controls", fr: "CIS Controls" },
    categoryMatches: ["securite-desktop", "conteneurs-k8s", "iot-firmware", "devsecops"],
    color: "bg-[#fffbeb] text-[#92400e] border-[#fde68a]",
  },
];

export function getChecklistTags(category: CategoryId, slug: string): TagDefinition[] {
  return TAG_DEFINITIONS.filter(
    (tag) =>
      tag.categoryMatches?.includes(category) ||
      tag.slugMatches?.includes(slug)
  );
}
