import type { Checklist } from "../types";
import { identiteAccesChecklists } from "./identite-acces";
import { securiteWebChecklists } from "./securite-web";
import { securiteApiChecklists } from "./securite-api";
import { securiteMobileChecklists } from "./securite-mobile";
import { securiteDesktopChecklists } from "./securite-desktop";
import { cloudChecklists } from "./cloud";
import { conteneursK8sChecklists } from "./conteneurs-k8s";
import { iotFirmwareChecklists } from "./iot-firmware";
import { detectionLoggingChecklists } from "./detection-logging";
import { sauvegardeRepriseChecklists } from "./sauvegarde-reprise";
import { reponseIncidentsChecklists } from "./reponse-incidents";
import { devsecopsChecklists } from "./devsecops";
import { gouvernanceChecklists } from "./gouvernance";
import { conformiteChecklists } from "./conformite";
import { detectionAvanceeChecklists } from "./detection-avancee";

export const allChecklists: Checklist[] = [
  ...identiteAccesChecklists,
  ...securiteWebChecklists,
  ...securiteApiChecklists,
  ...securiteMobileChecklists,
  ...securiteDesktopChecklists,
  ...cloudChecklists,
  ...conteneursK8sChecklists,
  ...iotFirmwareChecklists,
  ...detectionLoggingChecklists,
  ...sauvegardeRepriseChecklists,
  ...reponseIncidentsChecklists,
  ...devsecopsChecklists,
  ...gouvernanceChecklists,
  ...conformiteChecklists,
  ...detectionAvanceeChecklists,
];

export const checklistsByCategory: Record<string, Checklist[]> = {
  "identite-acces": identiteAccesChecklists,
  "securite-web": securiteWebChecklists,
  "securite-api": securiteApiChecklists,
  "securite-mobile": securiteMobileChecklists,
  "securite-desktop": securiteDesktopChecklists,
  cloud: cloudChecklists,
  "conteneurs-k8s": conteneursK8sChecklists,
  "iot-firmware": iotFirmwareChecklists,
  "detection-logging": detectionLoggingChecklists,
  "sauvegarde-reprise": sauvegardeRepriseChecklists,
  "reponse-incidents": reponseIncidentsChecklists,
  devsecops: devsecopsChecklists,
  gouvernance: gouvernanceChecklists,
  conformite: conformiteChecklists,
  "detection-avancee": detectionAvanceeChecklists,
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
