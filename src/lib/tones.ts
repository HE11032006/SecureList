import type { CategoryId } from "../types";

export type Tone = "sand" | "powder" | "lavender" | "sage" | "blush";

/** Subtle pastel tones grouped by domain so adjacent bento tiles stay visually distinct. */
export const CATEGORY_TONES: Record<CategoryId, Tone> = {
  "identite-acces": "powder",
  "securite-web": "sage",
  "securite-api": "lavender",
  "securite-mobile": "blush",
  "securite-desktop": "sand",
  cloud: "powder",
  "conteneurs-k8s": "lavender",
  "iot-firmware": "sand",
  "detection-logging": "sage",
  "sauvegarde-reprise": "powder",
  "reponse-incidents": "blush",
  devsecops: "lavender",
  gouvernance: "sand",
  conformite: "blush",
  "detection-avancee": "sage",
};

export function getCategoryTone(id: CategoryId): Tone {
  return CATEGORY_TONES[id] ?? "sand";
}
