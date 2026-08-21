import type { Checklist } from "../../types";

export const cloudChecklists: Checklist[] = [
  {
    slug: "cloud-iam",
    title: "IAM Cloud",
    category: "cloud",
    icon: "UserCog",
    summary:
      "L'identité cloud est la porte d'entrée principale de votre infrastructure. Politiques IAM au moindre privilège, MFA et bannissement des clés root permanentes sont non négociables avant de traiter des données de production.",
    items: [
      { group: "Moindre privilège", title: "Politiques IAM restreintes", description: "N'accordez aux rôles cloud que les permissions strictement requises   évitez les jokers (*) dans les autorisations.", tip: "Il est normal d'être plus permissif au début du développement ; resserrez impérativement les règles avant de traiter de vraies données utilisateur." },
      { group: "Moindre privilège", title: "Audits réguliers des permissions", description: "Passez en revue les politiques IAM chaque trimestre et supprimez les accès et rôles inutilisés." },
      { group: "Accès humains", title: "MFA sur tous les comptes console", description: "Exigez l'authentification multifacteur pour chaque compte humain accédant à la console ou aux API d'administration." },
      { group: "Accès humains", title: "Aucun identifiant root / propriétaire permanent", description: "Évitez d'utiliser les clés du compte racine pour les opérations quotidiennes   créez des comptes dédiés aux rôles restreints." },
      { group: "Comptes de service", title: "Rôles de service cloisonnés par charge", description: "Chaque service (API, worker, tâche cron) doit disposer de son propre rôle IAM avec un périmètre minimal." },
      { group: "Comptes de service", title: "Accès inter-comptes audités", description: "Auditez et minimisez les relations de confiance entre comptes et les politiques d'usurpation de rôle (assume-role)." },
    ],
    related: ["identite-acces/identity-lifecycle", "cloud/cloud-secrets-management"],
  },
  {
    slug: "cloud-secrets-management",
    title: "Gestion des secrets cloud",
    category: "cloud",
    icon: "Lock",
    summary:
      "Les secrets de production doivent résider dans un coffre-fort managé   jamais dans des variables d'environnement versionnées sous git, ni dans des fichiers de configuration en clair sur les serveurs.",
    items: [
      { group: "Stockage des secrets", title: "Service de gestion de secrets managé", description: "Utilisez AWS Secrets Manager, Azure Key Vault, GCP Secret Manager ou HashiCorp Vault pour les secrets de production." },
      { group: "Stockage des secrets", title: "Aucun secret dans le contrôle de version", description: "Analysez automatiquement les dépôts pour détecter les identifiants commis par erreur et révoquez immédiatement tout secret exposé." },
      { group: "Rotation", title: "Rotation automatisée des secrets", description: "Faites tourner périodiquement les clés d'API et identifiants de base de données   au minimum tous les 90 jours." },
      { group: "Rotation", title: "Rotation immédiate en cas de fuite", description: "Maintenez une procédure documentée pour renouveler l'ensemble des secrets en quelques heures en cas de compromission suspectée." },
      { group: "Contrôle d'accès", title: "Accès aux secrets journalisés", description: "Consignez qui consulte les secrets et déclenchez des alertes sur les accès anormaux ou massifs." },
      { group: "Contrôle d'accès", title: "Accès aux secrets au moindre privilège", description: "Chaque service ne doit pouvoir lire que les secrets dont il a besoin   jamais l'intégralité du coffre." },
    ],
    related: ["cloud/cloud-iam", "securite-api/api-secrets-config"],
  },
  {
    slug: "cloud-storage-exposure",
    title: "Stockage cloud & Exposition des données",
    category: "cloud",
    icon: "Server",
    summary:
      "Les compartiments S3 publics et les bases de données non chiffrées sont à l'origine des plus grandes fuites de données de l'histoire. Vérifiez que tout stockage est privé et chiffré par défaut.",
    items: [
      { group: "Accès au stockage", title: "Aucun stockage public par défaut", description: "Vérifiez que les buckets de stockage (S3, Blob Storage, Cloud Storage) sont privés à moins d'une justification explicite." },
      { group: "Accès au stockage", title: "Blocage de l'accès public activé au niveau du compte", description: "Activez le verrouillage global des accès publics au niveau du compte pour prévenir toute fausse manipulation." },
      { group: "Chiffrement", title: "Chiffrement au repos activé", description: "Activez le chiffrement au repos sur l'ensemble des bases de données, disques et stockages d'objets." },
      { group: "Chiffrement", title: "Clés gérées par le client (CMK) pour les données sensibles", description: "Utilisez des clés gérées par le client pour les bases de données contenant des données personnelles (PII) ou de paiement." },
      { group: "Réseau", title: "Bases de données inaccessibles publiquement", description: "Les instances de base de données doivent résider dans des sous-réseaux privés sans adresse IP publique." },
      { group: "Réseau", title: "Segmentation VPC / VNet", description: "Segmentez vos réseaux cloud pour isoler strictement la production, la pré-production et l'administration." },
    ],
    related: ["cloud/cloud-iam", "conteneurs-k8s/kubernetes-security"],
  },
  {
    slug: "cloud-threat-detection",
    title: "Détection des menaces & Dérive de configuration",
    category: "cloud",
    icon: "Cloud",
    summary:
      "Les environnements cloud évoluent en continu. La détection de dérive et les services de détection de menaces managés repèrent les mauvaises configurations et les activités suspectes avant qu'elles ne se transforment en brèches.",
    items: [
      { group: "Dérive de configuration", title: "Surveillance de configuration activée", description: "Utilisez AWS Config, Azure Policy ou GCP Organization Policy pour détecter tout changement inattendu sur les ressources." },
      { group: "Dérive de configuration", title: "Alertes sur violation de règles", description: "Avertissez l'équipe dès qu'une ressource enfreint une règle de sécurité (bucket public, groupe de sécurité ouvert au monde)." },
      { group: "Détection de menaces", title: "Service de détection managé activé", description: "Activez GuardDuty, Microsoft Defender for Cloud ou Google Security Command Center.", tip: "Indispensable même pour les petites équipes : c'est généralement une simple activation sans développement complexe." },
      { group: "Détection de menaces", title: "Résultats analysés régulièrement", description: "Désignez un responsable pour trier et traiter les conclusions de sécurité cloud chaque semaine." },
      { group: "Journalisation", title: "CloudTrail / Journaux d'activité activés", description: "Activez la journalisation d'audit de tous les appels API et actions administratives du compte cloud." },
      { group: "Journalisation", title: "Intégrité des journaux protégée", description: "Stockez les journaux d'audit dans un compte séparé ou avec des droits en écriture seule (WORM) pour empêcher toute altération." },
    ],
    related: ["cloud/cloud-storage-exposure", "detection-logging/centralized-logging"],
  },
];
