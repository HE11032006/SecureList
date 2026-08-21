import type { Checklist } from "../../types";

export const conformiteChecklists: Checklist[] = [
  {
    slug: "data-collection-purpose",
    title: "Collecte de données & Finalités",
    category: "conformite",
    icon: "ClipboardList",
    summary:
      "Avant de collecter la moindre donnée personnelle, vous devez savoir exactement ce que vous collectez, pourquoi, et si cette donnée est indispensable. La minimisation des données est une obligation légale dans la plupart des juridictions   et une excellente pratique d'ingénierie.",
    items: [
      { group: "Avertissement préalable", title: "Aide au cadrage, pas un conseil juridique", description: "Les obligations de conformité numérique varient selon les pays. Utilisez cette checklist pour structurer votre audit, puis faites valider vos exigences spécifiques par un juriste ou avocat." },
      { group: "Inventaire des données", title: "Inventaire exhaustif des données personnelles", description: "Listez précisément les données collectées : nom, e-mail, localisation, détails de paiement, données comportementales, identifiants d'appareils." },
      { group: "Inventaire des données", title: "Cartographie des flux de données", description: "Cartographiez l'entrée des données dans le système, leur stockage, les personnes et services y ayant accès, et leur destination finale." },
      { group: "Limitation des finalités", title: "Finalité définie pour chaque type de donnée", description: "Précisez l'objectif légitime de chaque collecte et interdisez toute réutilisation pour un but incompatible sans information préalable des usagers." },
      { group: "Limitation des finalités", title: "Minimisation des données appliquée", description: "Ne collectez que le strict nécessaire   si une donnée n'est pas indispensable au service, ne la collectez pas." },
      { group: "Rétention & purge", title: "Durée de conservation fixée par catégorie", description: "Définissez et documentez la durée de conservation de chaque type de donnée, puis procédez à sa suppression ou son anonymisation une fois le délai atteint." },
    ],
    related: ["conformite/legal-basis-transparency", "gouvernance/asset-data-classification"],
  },
  {
    slug: "legal-basis-transparency",
    title: "Base légale & Transparence",
    category: "conformite",
    icon: "Scale",
    summary:
      "Tout traitement de données doit reposer sur une base juridique claire. Votre politique de confidentialité doit expliciter ce que vous collectez, pourquoi et comment   dans un langage limpide, avant ou au moment de la collecte.",
    items: [
      { group: "Base légale", title: "Base juridique identifiée pour chaque traitement", description: "Déterminez sur quel fondement vous traitez chaque catégorie de données (consentement, exécution d'un contrat, obligation légale, intérêt légitime)." },
      { group: "Base légale", title: "Test de mise en balance pour l'intérêt légitime", description: "Si vous invoquez l'intérêt légitime, documentez le test démontrant que vos intérêts ne prévalent pas sur les droits et libertés des personnes." },
      { group: "Transparence", title: "Politique de confidentialité facilement accessible", description: "Publiez une notice d'information claire expliquant ce que vous collectez et pourquoi, accessible avant ou au moment de la collecte." },
      { group: "Transparence", title: "Notice d'information maintenue à jour", description: "Mettez à jour votre notice dès que vos pratiques évoluent et notifiez les utilisateurs en cas de modification substantielle." },
      { group: "Transparence", title: "Information par strates sur mobile", description: "Proposez un résumé synthétique au moment de l'action avec un lien direct vers la politique de confidentialité complète." },
      { group: "Consentement", title: "Mécanisme de consentement explicite (Opt-in)", description: "Lorsque le consentement est requis, recueillez-le par un acte positif clair et non ambigu   jamais par une case précochée." },
    ],
    related: ["conformite/data-collection-purpose", "conformite/user-rights-gdpr"],
  },
  {
    slug: "user-rights-gdpr",
    title: "Droits des utilisateurs (RGPD & équivalents)",
    category: "conformite",
    icon: "UserCheck",
    summary:
      "Les réglementations confèrent aux personnes des droits forts sur leurs données personnelles : accès, rectification, suppression, portabilité. Votre produit doit fournir les mécanismes techniques pour satisfaire ces demandes.",
    items: [
      { group: "Accès & rectification", title: "Mécanisme de droit d'accès aux données", description: "Permettez aux utilisateurs de consulter l'ensemble des données personnelles détenues à leur sujet." },
      { group: "Accès & rectification", title: "Mécanisme de rectification des données", description: "Donnez la possibilité aux utilisateurs de corriger ou compléter leurs informations inexactes." },
      { group: "Effacement", title: "Droit à l'effacement (droit à l'oubli) géré", description: "Mettez en place un processus clair pour permettre la suppression définitive d'un compte et de ses données associées." },
      { group: "Effacement", title: "Propagation de l'effacement aux sous-traitants", description: "Assurez-vous que les demandes de suppression se répercutent sur l'ensemble des prestataires tiers traitant ces données." },
      { group: "Portabilité", title: "Export des données dans un format lisible par machine", description: "Permettez aux usagers d'exporter leurs données dans un format structuré et standard (JSON, CSV)." },
      { group: "Opposition & limitation", title: "Gestion du droit d'opposition et de limitation", description: "Permettez aux personnes de s'opposer aux traitements fondés sur l'intérêt légitime et de geler le traitement en cas de contestation." },
      { group: "Délai de réponse", title: "Réponse aux demandes dans les délais légaux", description: "Traitez et répondez à toute demande d'exercice de droit dans le délai imparti par la loi (généralement 30 jours sous le RGPD)." },
    ],
    related: ["conformite/legal-basis-transparency", "conformite/cookies-tracking-consent"],
  },
  {
    slug: "cookies-tracking-consent",
    title: "Cookies & Consentement aux traceurs",
    category: "conformite",
    icon: "Cookie",
    summary:
      "Les cookies et traceurs non essentiels requièrent un consentement préalable strict dans la plupart des juridictions. Inventoriez chaque traceur, catégorisez-les par finalité et offrez un mécanisme de retrait aussi simple que l'acceptation.",
    items: [
      { group: "Inventaire", title: "Inventaire complet des cookies et traceurs", description: "Listez l'ensemble des cookies, pixels et traceurs utilisés (analyse d'audience, publicité, session) et leur utilité exacte." },
      { group: "Inventaire", title: "Traceurs tiers identifiés", description: "Documentez les services tiers déposant des cookies sur votre site ou application (Google Analytics, Meta Pixel, etc.)." },
      { group: "Consentement", title: "Consentement préalable aux cookies non essentiels", description: "Bloquez le dépôt de traceurs non indispensables tant que l'utilisateur n'a pas donné son accord explicite (Opt-in)." },
      { group: "Consentement", title: "Options de consentement granulaires", description: "Permettez aux usagers d'accepter ou de refuser par catégorie (analytique, marketing, fonctionnel)   pas uniquement en tout ou rien." },
      { group: "Consentement", title: "Retrait du consentement aussi facile que le dépôt", description: "Fournissez un moyen accessible en permanence pour modifier ses choix de cookies (lien en pied de page ou paramètres)." },
      { group: "Consentement", title: "Preuves de consentement horodatées conservées", description: "Consignez la date, l'heure et le périmètre des choix de consentement pour être en mesure de les prouver en cas de contrôle." },
    ],
    related: ["conformite/legal-basis-transparency", "conformite/legal-documents-breach"],
  },
  {
    slug: "legal-documents-breach",
    title: "Documents légaux & Procédure de violation",
    category: "conformite",
    icon: "FileSignature",
    summary:
      "Conditions Générales d'Utilisation, Politique de Confidentialité et procédure de notification de violation sont les piliers indispensables de tout produit numérique. Rendez-les facilement accessibles et tenez-les à jour.",
    items: [
      { group: "Documents légaux", title: "Conditions Générales d'Utilisation (CGU) publiées", description: "Publiez des CGU claires définissant les règles d'utilisation du service, la responsabilité et le règlement des litiges." },
      { group: "Documents légaux", title: "Politique de confidentialité publiée et visible", description: "Rendez votre politique de confidentialité facilement accessible depuis chaque page et rédigée dans une langue compréhensible par vos utilisateurs." },
      { group: "Documents légaux", title: "Politique relative aux cookies publiée", description: "Détaillez dans une politique dédiée chaque cookie utilisé, sa finalité, sa durée de validité et son émetteur." },
      { group: "Protections spécifiques", title: "Règles de protection des mineurs appliquées", description: "Si le service est susceptible d'être utilisé par des mineurs, appliquez des règles renforcées de consentement parental et de minimisation." },
      { group: "Procédure de violation", title: "Procédure de gestion des violations de données formalisée", description: "Disposez d'un protocole écrit pour détecter, qualifier, circonscrire et notifier toute violation de données personnelles." },
      { group: "Procédure de violation", title: "Délais stricts de notification maîtrisés", description: "Connaissez les délais limites imposés par la loi pour avertir les autorités de régulation (72h max RGPD) et les personnes concernées." },
      { group: "Transferts hors-UE", title: "Garanties sur les transferts internationaux documentées", description: "Identifiez les flux de données transfrontaliers et assurez-vous de l'existence des garanties juridiques requises (Clauses Contractuelles Types, décisions d'adéquation)." },
    ],
    related: ["conformite/user-rights-gdpr", "reponse-incidents/breach-notification-communication"],
  },
];
