import type { Checklist } from "../../types";

export const reponseIncidentsChecklists: Checklist[] = [
  {
    slug: "incident-response-plan",
    title: "Plan de réponse aux incidents",
    category: "reponse-incidents",
    icon: "Flame",
    summary:
      "Face à un incident de sécurité, la panique est la réaction par défaut. Un plan de réponse formalisé   qui contacter, comment confiner, quelles preuves préserver   transforme le chaos en une réaction structurée et efficace.",
    items: [
      { group: "Préparation", title: "Procédure de réponse aux incidents documentée", description: "Documentez les étapes à suivre dès la détection d'un incident de sécurité : identification, confinement, éradication, rétablissement." },
      { group: "Préparation", title: "Équipe de réponse aux incidents désignée", description: "Nommez les personnes responsables de la gestion de crise, avec des contacts principaux et des suppléants." },
      { group: "Préparation", title: "Annuaire d'urgence maintenu à jour", description: "Tenez à jour une liste de contacts : équipe sécurité, juriste/DPO, hébergeur, prestataires de secours, forces de l'ordre." },
      { group: "Détection & qualification", title: "Critères de classification des incidents", description: "Définissez des niveaux de sévérité (P1 à P4) avec des critères objectifs pour adapter l'effort de réponse." },
      { group: "Détection & qualification", title: "Procédure de préservation des preuves numériques", description: "Documentez la façon d'extraire les journaux, images disques et captures réseau sans altérer les preuves médicolégales (forensics)." },
      { group: "Confinement", title: "Procédures d'isolation définies", description: "Sachez isoler rapidement un serveur, un compte ou un sous-réseau compromis sans détruire les indices." },
      { group: "Confinement", title: "Bouton d'urgence (kill switch) pour comptes compromis", description: "Prévoyez une procédure d'urgence pour révoquer en quelques secondes les comptes utilisateurs, clés d'API et accès de service compromis." },
      { group: "Post-incident", title: "Processus de retour d'expérience (Post-mortem)", description: "Après chaque incident, menez un débriefing bienveillant sans blâme et renforcez les défenses pour éviter toute récidive." },
    ],
    related: ["reponse-incidents/breach-notification-communication", "detection-logging/security-monitoring-alerts"],
  },
  {
    slug: "breach-notification-communication",
    title: "Notification de violation & Communication",
    category: "reponse-incidents",
    icon: "Megaphone",
    summary:
      "Les lois sur la notification des violations de données diffèrent selon les pays, mais la plupart imposent une notification rapide aux autorités et aux utilisateurs affectés. Préparez votre communication avant d'en avoir besoin.",
    items: [
      { group: "Obligations légales", title: "Législations applicables identifiées", description: "Identifiez les exigences légales de notification en fonction de la localisation de vos utilisateurs (RGPD 72h, lois sectorielles, réglementations locales)." },
      { group: "Obligations légales", title: "Délais réglementaires de notification documentés", description: "Consignez précisément les délais légaux stricts pour avertir les autorités de protection et les personnes concernées." },
      { group: "Plan de communication", title: "Chaîne d'escalade interne formalisée", description: "Définissez qui prend la décision formelle de déclarer un incident, qui alerte la direction et qui mandate le conseil juridique." },
      { group: "Plan de communication", title: "Modèle de notification aux utilisateurs prêt", description: "Rédigez à l'avance un modèle de communication : nature de l'incident, données concernées, mesures prises et conseils aux usagers." },
      { group: "Plan de communication", title: "Procédure de déclaration à l'autorité (CNIL, etc.)", description: "Sachez auprès de quelle autorité de protection déclarer l'incident et via quel portail officiel avant qu'une crise ne survienne." },
      { group: "Communication externe", title: "Plan de communication de crise & relations presse", description: "Préparez des déclarations d'attente (holding statements) et désignez un porte-parole officiel unique pour les médias." },
      { group: "Communication externe", title: "Notification aux clients et partenaires B2B", description: "Définissez comment et quand informer vos clients entreprises, partenaires et sous-traitants." },
    ],
    related: ["reponse-incidents/incident-response-plan", "conformite/legal-documents-breach"],
  },
];
