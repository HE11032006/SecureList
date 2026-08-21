import type { Checklist } from "../../types";

export const gouvernanceChecklists: Checklist[] = [
  {
    slug: "security-governance",
    title: "Gouvernance de la sécurité",
    category: "gouvernance",
    icon: "Landmark",
    summary:
      "La sécurité est une discipline organisationnelle autant que technique. Formalisez les responsabilités, les politiques et les rythmes de revue   selon la fonction Govern du NIST Cybersecurity Framework 2.0.",
    items: [
      { group: "Responsabilité", title: "Responsable de la sécurité désigné", description: "Identifiez formellement qui porte les décisions de sécurité de l'entreprise (CISO, RSSI ou CTO)." },
      { group: "Responsabilité", title: "Politique de sécurité formalisée", description: "Rédigez une politique de sécurité couvrant les usages acceptables, le traitement des données et la gestion des incidents." },
      { group: "Responsabilité", title: "Politique diffusée et validée par les équipes", description: "Assurez-vous que chaque collaborateur a lu, compris et signé la politique de sécurité." },
      { group: "Rythme de contrôle", title: "Revues régulières des contrôles programmées", description: "Passez en revue les contrôles de sécurité, les accès et les règles chaque trimestre ou annuellement." },
      { group: "Rythme de contrôle", title: "Suivi documenté des conclusions de revues", description: "Consignez les écarts constatés et suivez les plans d'action   ne traitez pas la revue comme une simple case à cocher." },
      { group: "Cartographie réglementaire", title: "Réglementations applicables identifiées", description: "Identifiez l'ensemble des obligations légales applicables à votre produit (RGPD, PCI DSS, HIPAA, SOC 2).", tip: "Consultez la catégorie Conformité juridique pour les détails sur la protection des données." },
    ],
    related: ["gouvernance/risk-assessment", "gouvernance/vendor-third-party-risk"],
  },
  {
    slug: "risk-assessment",
    title: "Évaluation des risques",
    category: "gouvernance",
    icon: "PieChart",
    summary:
      "Vous ne pouvez pas protéger chaque élément avec la même intensité. Identifiez vos actifs les plus précieux, classez les menaces par probabilité et impact, et concentrez les investissements là où ils sont décisifs.",
    items: [
      { group: "Inventaire des actifs", title: "Inventaire des systèmes tenu à jour", description: "Maintenez une liste exhaustive des systèmes, serveurs, noms de domaine et services tiers utilisés." },
      { group: "Inventaire des actifs", title: "Schéma de classification des données", description: "Catégorisez les données selon leur sensibilité (Publique, Interne, Confidentielle, Restreinte) pour appliquer des contrôles proportionnés." },
      { group: "Analyse des menaces", title: "Menaces majeures identifiées", description: "Identifiez les principaux scénarios de menaces pesant sur vos données en fonction de votre secteur d'activité." },
      { group: "Analyse des menaces", title: "Registre des risques maintenu", description: "Consignez les risques identifiés avec leur niveau de probabilité, leur impact estimé, un responsable et un plan d'atténuation." },
      { group: "Priorisation", title: "Plans d'atténuation pour les risques élevés", description: "Chaque risque critique ou élevé doit faire l'objet d'un plan d'action assorti d'une date limite claire." },
      { group: "Priorisation", title: "Acceptation formelle des risques documentée", description: "Lorsqu'un risque résiduel est accepté sans contre-mesure technique, documentez qui l'a validé et pour quels motifs." },
    ],
    related: ["gouvernance/security-governance", "gouvernance/asset-data-classification"],
  },
  {
    slug: "vendor-third-party-risk",
    title: "Gestion des risques tiers & Sous-traitants",
    category: "gouvernance",
    icon: "Handshake",
    summary:
      "Votre niveau global de sécurité est limité par celui de votre sous-traitant le plus vulnérable. Évaluez les tiers qui traitent vos données avant de contractualiser et réévaluez-les régulièrement.",
    items: [
      { group: "Évaluation des tiers", title: "Questionnaire de sécurité fournisseurs", description: "Soumettez un questionnaire de sécurité (SIG Lite, CAIQ ou personnalisé) à tout sous-traitant avant son intégration." },
      { group: "Évaluation des tiers", title: "Rapports SOC 2 / ISO 27001 audités", description: "Exigez et examinez les rapports d'audit de sécurité des prestataires manipulant des données sensibles." },
      { group: "Évaluation des tiers", title: "Accord de traitement des données (DPA) signé", description: "Signez un DPA conforme aux exigences réglementaires avec chaque sous-traitant traitant des données personnelles." },
      { group: "Surveillance continue", title: "Accès des prestataires réévalués périodiquement", description: "Vérifiez régulièrement à quelles données chaque tiers a accès et si ce besoin est toujours justifié." },
      { group: "Surveillance continue", title: "Clause de notification de violation dans les contrats", description: "Exigez contractuellement que vos fournisseurs vous notifient toute violation impactant vos données dans un délai strict." },
      { group: "Désengagement", title: "Procédure de clôture des comptes et restitution", description: "Lors de la fin d'un contrat, assurez-vous de la restitution ou de la destruction certifiée des données et révoquez les accès." },
    ],
    related: ["gouvernance/security-governance", "conformite/data-collection-purpose"],
  },
  {
    slug: "asset-data-classification",
    title: "Classification des actifs & des données",
    category: "gouvernance",
    icon: "Tags",
    summary:
      "Toutes les données ne se valent pas. La classification détermine les contrôles applicables   chiffrement fort pour les données confidentielles, règles de partage pour les documents internes et protection maximale pour les données personnelles.",
    items: [
      { group: "Classification des données", title: "Niveaux de classification définis", description: "Définissez au minimum 4 niveaux clairs : Public, Interne, Confidentiel, Restreint   avec des critères objectifs pour chacun." },
      { group: "Classification des données", title: "Données cartographiées par niveau", description: "Documentez quels types de données (e-mails, coordonnées bancaires, données de santé) relèvent de chaque niveau." },
      { group: "Règles de manipulation", title: "Règles de manipulation formalisées par niveau", description: "Définissez comment chaque niveau doit être stocké, transmis, partagé et détruit en toute sécurité." },
      { group: "Règles de manipulation", title: "Marquage et étiquetage en pratique", description: "Appliquez des étiquettes de classification dans la gestion documentaire, les outils de tickets et les canaux de communication." },
      { group: "Gestion des actifs", title: "Inventaire du matériel informatique tenu à jour", description: "Suivez l'ensemble du matériel (ordinateurs, téléphones, serveurs) avec leur propriétaire, leur localisation et leur état de chiffrement." },
      { group: "Gestion des actifs", title: "Inventaire des logiciels et services SaaS", description: "Maintenez la liste des logiciels déployés et des abonnements SaaS avec les données auxquelles ils accèdent." },
    ],
    related: ["gouvernance/risk-assessment", "conformite/data-collection-purpose"],
  },
];
