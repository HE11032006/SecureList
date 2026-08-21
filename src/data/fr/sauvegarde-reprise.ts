import type { Checklist } from "../../types";

export const sauvegardeRepriseChecklists: Checklist[] = [
  {
    slug: "backup-strategy",
    title: "Stratégie de sauvegarde",
    category: "sauvegarde-reprise",
    icon: "Archive",
    summary:
      "Des sauvegardes dont la restauration n'a jamais été testée ne sont pas des sauvegardes   ce ne sont que des vœux pieux. Planifiez des sauvegardes régulières, isolez-les de la production et validez leur restauration.",
    items: [
      { group: "Périmètre de sauvegarde", title: "Bases de données sauvegardées régulièrement", description: "Automatisez les sauvegardes quotidiennes de l'ensemble des bases de données de production." },
      { group: "Périmètre de sauvegarde", title: "Fichiers critiques et configurations sauvegardés", description: "Intégrez les configurations d'applications, l'infrastructure-as-code et les clés de chiffrement dans le périmètre de sauvegarde." },
      { group: "Stockage des sauvegardes", title: "Sauvegardes isolées hors-production", description: "Stockez les sauvegardes dans un compte cloud distinct, une région différente ou un emplacement physique séparé de la production." },
      { group: "Stockage des sauvegardes", title: "Copie de sauvegarde immuable (WORM)", description: "Conservez au moins une copie immuable inaccessible et non modifiable même par un compte administrateur compromis.", tip: "Élément capital contre les rançongiciels   voir Détection avancée pour les détails." },
      { group: "Tests de sauvegarde", title: "Restauration testée chaque trimestre", description: "Effectuez une restauration réelle depuis les sauvegardes au moins une fois par trimestre   ne vous contentez pas de vérifier le bon déroulement du script." },
      { group: "Tests de sauvegarde", title: "Durée de restauration mesurée", description: "Chiffrez le temps nécessaire à une restauration complète et confrontez-le à vos objectifs de reprise (RTO)." },
      { group: "Chiffrement", title: "Sauvegardes chiffrées au repos", description: "Chiffrez les sauvegardes au repos avec des clés distinctes du lieu de stockage." },
    ],
    related: ["sauvegarde-reprise/disaster-recovery-bcp", "detection-avancee/ransomware-impact-detection"],
  },
  {
    slug: "disaster-recovery-bcp",
    title: "Plan de reprise d'activité (PRA / PCA)",
    category: "sauvegarde-reprise",
    icon: "LifeBuoy",
    summary:
      "En cas d'arrêt de la production (attaque par rançongiciel, panne cloud majeure, erreur humaine), un plan de reprise documenté avec des objectifs RTO et RPO clairs détermine la vitesse de remise en service.",
    items: [
      { group: "Planification", title: "Plan de reprise après sinistre documenté", description: "Rédigez les procédures de restauration étape par étape pour chaque système critique." },
      { group: "Planification", title: "RTO et RPO définis", description: "Fixez le délai maximal d'interruption admissible (RTO) et la perte de données maximale tolérée (RPO)." },
      { group: "Planification", title: "Plan de continuité d'activité (PCA) existant", description: "Définissez comment maintenir les opérations métier critiques pendant et immédiatement après un incident majeur." },
      { group: "Exercices", title: "Exercice de PRA réalisé annuellement", description: "Organisez un exercice complet de reprise d'activité au moins une fois par an en simulant une panne réelle." },
      { group: "Exercices", title: "Résultats des exercices analysés et intégrés", description: "Consignez les points forts et les échecs constatés, puis mettez à jour la documentation du plan de reprise." },
      { group: "Redondance", title: "Déploiement multi-zones ou multi-régions", description: "Répartissez la production sur plusieurs zones de disponibilité (Multi-AZ) ou régions pour assurer la résilience." },
      { group: "Redondance", title: "Basculement automatique (failover) testé", description: "Validez le basculement automatique des bases de données, des répartiteurs de charge et du DNS." },
    ],
    related: ["sauvegarde-reprise/backup-strategy", "reponse-incidents/incident-response-plan"],
  },
];
