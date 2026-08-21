import type { Checklist, Lang } from "../types";
import * as en from "./en";
import * as fr from "./fr";

type DataModule = typeof en;

function buildAll(mod: DataModule): Checklist[] {
  return [
    ...mod.identiteAccesChecklists,
    ...mod.securiteWebChecklists,
    ...mod.securiteApiChecklists,
    ...mod.securiteMobileChecklists,
    ...mod.securiteDesktopChecklists,
    ...mod.cloudChecklists,
    ...mod.conteneursK8sChecklists,
    ...mod.iotFirmwareChecklists,
    ...mod.detectionLoggingChecklists,
    ...mod.sauvegardeRepriseChecklists,
    ...mod.reponseIncidentsChecklists,
    ...mod.devsecopsChecklists,
    ...mod.gouvernanceChecklists,
    ...mod.conformiteChecklists,
    ...mod.detectionAvanceeChecklists,
  ];
}

function buildByCategory(mod: DataModule): Record<string, Checklist[]> {
  return {
    "identite-acces": mod.identiteAccesChecklists,
    "securite-web": mod.securiteWebChecklists,
    "securite-api": mod.securiteApiChecklists,
    "securite-mobile": mod.securiteMobileChecklists,
    "securite-desktop": mod.securiteDesktopChecklists,
    cloud: mod.cloudChecklists,
    "conteneurs-k8s": mod.conteneursK8sChecklists,
    "iot-firmware": mod.iotFirmwareChecklists,
    "detection-logging": mod.detectionLoggingChecklists,
    "sauvegarde-reprise": mod.sauvegardeRepriseChecklists,
    "reponse-incidents": mod.reponseIncidentsChecklists,
    devsecops: mod.devsecopsChecklists,
    gouvernance: mod.gouvernanceChecklists,
    conformite: mod.conformiteChecklists,
    "detection-avancee": mod.detectionAvanceeChecklists,
  };
}

const DATA: Record<Lang, { all: Checklist[]; byCategory: Record<string, Checklist[]> }> = {
  en: { all: buildAll(en), byCategory: buildByCategory(en) },
  fr: { all: buildAll(fr), byCategory: buildByCategory(fr) },
};

export function getAllChecklists(lang: Lang): Checklist[] {
  return DATA[lang].all;
}

export function getChecklistsByCategory(lang: Lang): Record<string, Checklist[]> {
  return DATA[lang].byCategory;
}

export function getChecklist(
  lang: Lang,
  category: string,
  slug: string,
): Checklist | undefined {
  return DATA[lang].all.find((c) => c.category === category && c.slug === slug);
}

export function getRelatedChecklists(lang: Lang, checklist: Checklist): Checklist[] {
  if (!checklist.related) return [];
  return checklist.related
    .map((ref) => {
      const [cat, sl] = ref.split("/");
      return getChecklist(lang, cat, sl);
    })
    .filter((c): c is Checklist => c !== undefined);
}
