import type { Checklist } from "../../types";

export const devsecopsChecklists: Checklist[] = [
  {
    slug: "pipeline-security-scanning",
    title: "Analyses de sécurité en pipeline CI/CD",
    category: "devsecops",
    icon: "GitPullRequest",
    summary:
      "Les contrôles de sécurité automatisés en CI/CD bloquent les vulnérabilités avant leur arrivée en production. SAST, analyse des dépendances et détection des secrets doivent s'exécuter à chaque pull request.",
    items: [
      { group: "Analyse statique", title: "SAST dans le pipeline CI", description: "Exécutez un outil d'analyse statique du code source (Semgrep, SonarQube, etc.) automatiquement à chaque pull request." },
      { group: "Analyse statique", title: "Blocage des fusions sur anomalie critique", description: "Faites échouer le pipeline dès qu'une analyse remonte une vulnérabilité critique ou de sévérité haute." },
      { group: "Analyse des dépendances", title: "SCA intégré dans le build", description: "Analysez les bibliothèques tierces pour détecter les vulnérabilités connues (CVE) lors de chaque build." },
      { group: "Analyse des dépendances", title: "Pull requests de mise à jour automatisées", description: "Utilisez Dependabot, Renovate ou un équivalent pour proposer automatiquement les correctifs de sécurité des dépendances." },
      { group: "Détection de secrets", title: "Scan des secrets au push / commit", description: "Scannez les commits et pull requests pour intercepter les clés d'API ou mots de passe ajoutés par inadvertance." },
      { group: "Détection de secrets", title: "Procédure de révocation immédiate en cas de fuite", description: "Si un secret est commis dans l'historique, révoquez-le et renouvelez-le immédiatement   ne vous contentez pas d'effacer le commit." },
      { group: "Analyse de conteneurs", title: "Images de conteneurs scannées en CI", description: "Scannez les images Docker / OCI contre les vulnérabilités système avant de les pousser sur le registre." },
    ],
    related: ["devsecops/security-testing-dast", "devsecops/secure-development-process"],
  },
  {
    slug: "security-testing-dast",
    title: "Tests dynamiques & Tests d'intrusion (DAST & Pentest)",
    category: "devsecops",
    icon: "Target",
    summary:
      "L'analyse statique repère les erreurs de code. Les tests dynamiques découvrent les failles à l'exécution. Les deux approches sont indispensables   complétées par des tests d'intrusion périodiques adaptés aux enjeux.",
    items: [
      { group: "Tests dynamiques", title: "DAST sur l'environnement de pré-production", description: "Testez l'application en cours d'exécution (OWASP ZAP, Burp Suite) sur la pré-production avant toute mise en ligne." },
      { group: "Tests dynamiques", title: "DAST intégré dans le pipeline de release", description: "Exécutez des scans DAST comme point de contrôle obligatoire avant le déploiement en production des applications critiques." },
      { group: "Tests d'intrusion", title: "Audit d'intrusion périodique planifié", description: "Faites auditer votre application par des experts en sécurité offensifs (internes ou externes) à fréquence régulière." },
      { group: "Tests d'intrusion", title: "Suivi des vulnérabilités jusqu'à remédiation", description: "Chaque constat d'audit doit être attribué à un responsable avec un niveau de priorité et une date limite de correction." },
      { group: "Tests de robustesse (Fuzzing)", title: "Fuzz testing des API critiques", description: "Pour les API exposées et critiques, mettez en place des tests de fuzzing pour déceler les comportements inattendus face aux entrées malformées." },
    ],
    related: ["devsecops/pipeline-security-scanning", "securite-web/input-validation-injection"],
  },
  {
    slug: "secure-development-process",
    title: "Processus de développement sécurisé (SSDLC)",
    category: "devsecops",
    icon: "BookOpenCheck",
    summary:
      "Les outils seuls ne garantissent pas la sécurité   c'est le processus qui fait la différence. Revues de sécurité, modélisation des menaces et backlog priorisé transforment la sécurité en une pratique continue.",
    items: [
      { group: "Phase de conception", title: "Revue de sécurité avant changements majeurs", description: "Évaluez les impacts de sécurité des évolutions d'architecture ou d'infrastructure avant même d'écrire le code." },
      { group: "Phase de conception", title: "Modélisation des menaces (Threat Modeling)", description: "Identifiez les menaces et les contre-mesures pour toute fonctionnalité manipulant des données sensibles ou de l'authentification." },
      { group: "Développement", title: "Guide de développement sécurisé documenté", description: "Fournissez aux développeurs des règles de codage sécurisé adaptées à leurs langages (Aide-mémoires OWASP)." },
      { group: "Développement", title: "Security Champions désignés", description: "Identifiez des développeurs référents en sécurité au sein de chaque équipe pour relire les aspects sécurité des PRs." },
      { group: "Gestion du backlog", title: "Backlog de sécurité tenu à jour", description: "Suivez l'ensemble des vulnérabilités connues et de la dette technique de sécurité avec un responsable et des échéances." },
      { group: "Gestion du backlog", title: "SLA de remédiation défini", description: "Fixez des délais stricts selon la sévérité : critique sous 48h, haute sous 7 jours, moyenne sous 30 jours." },
      { group: "Formation", title: "Sensibilisation et formation des développeurs", description: "Formez les développeurs à l'OWASP Top 10 et au codage sécurisé dès leur arrivée puis annuellement." },
    ],
    related: ["devsecops/pipeline-security-scanning", "gouvernance/security-governance"],
  },
];
