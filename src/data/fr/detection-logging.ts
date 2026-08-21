import type { Checklist } from "../../types";

export const detectionLoggingChecklists: Checklist[] = [
  {
    slug: "centralized-logging",
    title: "Journalisation centralisée",
    category: "detection-logging",
    icon: "ScrollText",
    summary:
      "Des logs dispersés sur des serveurs individuels sont inexploitables lors d'un incident. Centralisez les événements d'authentification, modifications de droits et erreurs   sans jamais consigner de mots de passe ou de jetons.",
    items: [
      { group: "Collecte des logs", title: "Plateforme de logs centralisée", description: "Agrégez les journaux de toutes les applications, serveurs et services cloud au sein d'une plateforme unique interrogeable." },
      { group: "Collecte des logs", title: "Format de log structuré", description: "Utilisez le format JSON ou un standard structuré pour des événements facilement analysables par machine." },
      { group: "Événements à tracer", title: "Événements d'authentification tracés", description: "Journalisez les tentatives de connexion (succès et échecs), les validations MFA et les cycles de vie des sessions." },
      { group: "Événements à tracer", title: "Modifications d'autorisations consignées", description: "Enregistrez les attributions de rôles, changements de permissions et actions admin avec l'identité exacte de l'auteur." },
      { group: "Événements à tracer", title: "Aucun secret dans les logs", description: "Ne consignez jamais de mots de passe bruts, jetons d'API, cookies de session ou numéros complets de carte bancaire." },
      { group: "Rétention", title: "Durée de rétention définie", description: "Fixez la durée de conservation des logs selon les exigences réglementaires et les besoins d'investigation (minimum 90 jours pour les logs de sécurité)." },
      { group: "Rétention", title: "Intégrité des logs protégée", description: "Assurez-vous que les logs ne peuvent être ni altérés ni supprimés, même en cas de compromission d'un compte administrateur." },
    ],
    related: ["detection-logging/security-monitoring-alerts", "detection-avancee/siem-detection-infrastructure"],
  },
  {
    slug: "security-monitoring-alerts",
    title: "Surveillance de sécurité & Alertes",
    category: "detection-logging",
    icon: "BellRing",
    summary:
      "Collecter les logs n'est que la première étape. La seconde consiste à alerter sur les anomalies   pics d'échecs de connexion, élévations de privilèges et trafics anormaux   avec un responsable désigné pour chaque alerte.",
    items: [
      { group: "Alertes", title: "Alerte sur pic d'échecs de connexion", description: "Déclenchez une alerte dès que les tentatives infructueuses dépassent un seuil critique dans une fenêtre temporelle donnée." },
      { group: "Alertes", title: "Alerte sur élévation de privilèges", description: "Alertez immédiatement lors de créations de comptes d'administration, de modifications de rôles sensibles ou d'octroi de droits élevés." },
      { group: "Alertes", title: "Alerte sur anomalies de trafic", description: "Détectez les pics de trafic anormaux, les incohérences géographiques ou les requêtes vers des endpoints sensibles hors des heures ouvrées." },
      { group: "Responsabilité des alertes", title: "Responsable nominatif pour chaque alerte", description: "Chaque catégorie d'alerte doit être assignée à une personne ou équipe identifiée   jamais à une boîte mail non surveillée." },
      { group: "Responsabilité des alertes", title: "SLA de prise en charge défini", description: "Définissez les délais maximums de prise en compte et de qualification selon la sévérité de l'alerte." },
      { group: "Couverture", title: "Systèmes critiques sous surveillance active", description: "Vérifiez que l'authentification, les paiements, les panneaux d'administration et les bases de données sont surveillés." },
      { group: "Couverture", title: "Gestion de la fatigue d'alerte", description: "Ajustez continuellement les seuils pour minimiser les faux positifs   des alertes non exploitables finissent toujours par être ignorées." },
    ],
    related: ["detection-logging/centralized-logging", "reponse-incidents/incident-response-plan"],
  },
];
