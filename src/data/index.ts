import type { Checklist } from "../types";
import { websiteChecklists } from "./website";
import { webAppChecklists } from "./webApp";
import { mobileChecklists } from "./mobile";
import { designSystemChecklists } from "./designSystem";
import { flowsChecklists } from "./flows";

export const allChecklists: Checklist[] = [
  ...websiteChecklists,
  ...webAppChecklists,
  ...mobileChecklists,
  ...designSystemChecklists,
  ...flowsChecklists,
];

export const checklistsByCategory: Record<string, Checklist[]> = {
  website: websiteChecklists,
  "web-app": webAppChecklists,
  mobile: mobileChecklists,
  "design-system": designSystemChecklists,
  flows: flowsChecklists,
};

export function getChecklist(
  category: string,
  slug: string,
): Checklist | undefined {
  return allChecklists.find(
    (c) => c.category === category && c.slug === slug,
  );
}

export function getRelatedChecklists(checklist: Checklist): Checklist[] {
  if (!checklist.related) return [];
  return checklist.related
    .map((ref) => {
      const [cat, sl] = ref.split("/");
      return getChecklist(cat, sl);
    })
    .filter((c): c is Checklist => c !== undefined);
}
