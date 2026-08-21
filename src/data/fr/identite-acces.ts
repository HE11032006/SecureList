import type { Checklist } from "../../types";

export const identiteAccesChecklists: Checklist[] = [
  {
    slug: "authentication-mfa",
    title: "Authentification & MFA",
    category: "identite-acces",
    icon: "QrCode",
    summary:
      "Vérifiez que chaque compte   humain ou service   prouve son identité avant d'accéder à des données sensibles ou à des fonctions d'administration. L'authentification multifacteur est le contrôle le plus efficace pour la plupart des produits.",
    items: [
      { group: "Authentification multifacteur", title: "MFA disponible pour les comptes sensibles", description: "Proposez au moins une méthode MFA (TOTP, WebAuthn, clé matérielle) pour les comptes accédant à des données sensibles ou à des fonctions d'administration.", tip: "Le SMS est acceptable comme solution de repli mais pas comme seul second facteur   il est vulnérable aux attaques de type SIM-swap." },
      { group: "Authentification multifacteur", title: "MFA obligatoire pour les comptes administrateurs", description: "Exigez le MFA pour chaque compte administrateur, développeur et support   aucune exception par commodité." },
      { group: "Authentification multifacteur", title: "MFA résistant au phishing quand possible", description: "Privilégiez WebAuthn/FIDO2 ou les clés matérielles plutôt que les SMS ou codes par email pour les comptes à hauts privilèges." },
      { group: "Politique de mot de passe", title: "Exigences de mot de passe robustes", description: "Imposez une longueur minimale (12+ caractères), bloquez les mots de passe courants et vérifiez contre les bases de données de fuites (Have I Been Pwned)." },
      { group: "Politique de mot de passe", title: "Hachage sécurisé des mots de passe", description: "Hachez les mots de passe avec un algorithme lent et salé (bcrypt, scrypt ou Argon2)   ne stockez jamais de texte brut ou de hachages rapides comme MD5/SHA1." },
      { group: "Protection contre la force brute", title: "Limitation des tentatives & verrouillage", description: "Ralentissez ou verrouillez les comptes après plusieurs tentatives de connexion infructueuses, et tracez chaque événement." },
      { group: "Protection contre la force brute", title: "CAPTCHA ou preuve de travail en cas d'abus", description: "Ajoutez un CAPTCHA ou une limitation de débit après plusieurs échecs provenant de la même adresse IP ou du même compte." },
    ],
    related: ["identite-acces/session-management", "securite-web/web-data-protection"],
  },
  {
    slug: "session-management",
    title: "Gestion des sessions",
    category: "identite-acces",
    icon: "Clock",
    summary:
      "Les sessions constituent le pont entre l'authentification et l'autorisation. Une mauvaise gestion des sessions est l'une des failles les plus exploitées dans les applications web (OWASP ASVS V3).",
    items: [
      { group: "Jetons de session", title: "Identifiants de session sécurisés", description: "Générez des identifiants aléatoires à haute entropie stockés dans des cookies HttpOnly, Secure et SameSite.", tip: "Sur mobile, stockez les jetons dans le trousseau/keystore de l'OS, jamais en clair dans le stockage local." },
      { group: "Jetons de session", title: "Aucun identifiant de session dans l'URL", description: "Ne transmettez jamais d'identifiants de session dans les paramètres d'URL et ne les consignez pas dans les journaux d'accès." },
      { group: "Cycle de vie des sessions", title: "Délai d'expiration configuré", description: "Définissez un délai d'inactivité pour les sessions (15–30 min pour l'administration, plus long pour les applications grand public)." },
      { group: "Cycle de vie des sessions", title: "Ré-authentification pour les actions critiques", description: "Exigez une ré-authentification avant un paiement, un changement de mot de passe, un export de données ou une modification de privilèges." },
      { group: "Cycle de vie des sessions", title: "Déconnexion sécurisée", description: "Invalidez la session côté serveur lors de la déconnexion et supprimez tous les jetons côté client." },
      { group: "Cycle de vie des sessions", title: "Limitation des sessions simultanées", description: "Optionnellement, limitez le nombre de sessions actives par utilisateur pour détecter le partage de compte ou le vol d'identifiants." },
    ],
    related: ["identite-acces/authentication-mfa", "securite-mobile/mobile-authentication"],
  },
  {
    slug: "authorization-access-control",
    title: "Autorisations & Contrôle d'accès",
    category: "identite-acces",
    icon: "KeyRound",
    summary:
      "L'authentification prouve qui vous êtes ; l'autorisation décide de ce que vous avez le droit de faire. Chaque décision d'accès doit être appliquée côté serveur   masquer un bouton dans l'interface n'est pas une mesure de sécurité.",
    items: [
      { group: "Contrôle d'accès par rôle", title: "Rôles au moindre privilège", description: "Définissez des rôles avec les permissions strictement nécessaires et appliquez-les côté serveur, pas uniquement en cachant des options dans l'interface." },
      { group: "Contrôle d'accès par rôle", title: "Autorisation côté serveur sur chaque requête", description: "Vérifiez chaque appel d'API et chaque affichage de page par rapport aux permissions réelles de l'utilisateur.", tip: "Les vérifications côté client améliorent l'ergonomie mais ne constituent jamais une sécurité   elles peuvent toujours être contournées." },
      { group: "Accès au niveau de l'objet", title: "Prévention des failles IDOR", description: "Confirmez que l'utilisateur demandeur possède ou a légitimement le droit d'accéder à l'enregistrement spécifique référencé par son identifiant." },
      { group: "Accès au niveau de l'objet", title: "Escalade horizontale de privilèges bloquée", description: "Assurez-vous qu'un utilisateur A ne peut pas accéder aux données d'un utilisateur B en modifiant un identifiant dans la requête." },
      { group: "Escalade de privilèges", title: "Escalade verticale bloquée", description: "Vérifiez qu'un utilisateur standard ne peut pas exécuter d'actions administrateur en manipulant les paramètres de requête ou les endpoints d'API." },
      { group: "Escalade de privilèges", title: "Actions d'administration journalisées", description: "Tracez chaque changement de privilège, attribution de rôle et action administrative avec l'identité de l'auteur." },
    ],
    related: ["identite-acces/authentication-mfa", "securite-api/api-authentication"],
  },
  {
    slug: "identity-lifecycle",
    title: "Cycle de vie des identités",
    category: "identite-acces",
    icon: "UserCheck",
    summary:
      "L'accès accordé à l'arrivée d'un collaborateur doit être révoqué à son départ. Les comptes inactifs et les identifiants de service orphelins sont un point d'entrée fréquent pour les attaquants.",
    items: [
      { group: "Accès des collaborateurs", title: "Attribution selon le besoin d'en connaître", description: "N'accordez l'accès qu'au strict nécessaire lors de l'intégration et documentez qui l'a validé." },
      { group: "Accès des collaborateurs", title: "Révocation immédiate lors d'un départ", description: "Désactivez tous les comptes, clés d'API et accès physiques en quelques heures   pas en plusieurs jours   dès qu'un collaborateur quitte l'organisation ou change de poste." },
      { group: "Hygiène des comptes", title: "Revue périodique des comptes inactifs", description: "Identifiez et désactivez régulièrement les comptes qui n'ont pas été utilisés depuis plus de 90 jours." },
      { group: "Hygiène des comptes", title: "Inventaire des comptes de service", description: "Tenez un registre des comptes non humains (machines/API), avec leurs autorisations et leurs justifications." },
      { group: "Hygiène des comptes", title: "Rotation des comptes de service", description: "Renouvelez périodiquement les identifiants des comptes de service et immédiatement après toute exposition suspectée." },
      { group: "Identité cloud", title: "MFA sur tous les comptes console cloud", description: "Exigez l'authentification multifacteur pour chaque compte humain ayant accès à la console cloud ou aux API." },
      { group: "Identité cloud", title: "Aucun identifiant root / propriétaire permanent", description: "Évitez d'utiliser les clés de compte racine pour les opérations quotidiennes   créez des comptes dédiés aux périmètres restreints." },
    ],
    related: ["cloud/cloud-iam", "gouvernance/security-governance"],
  },
];
