import type { Checklist } from "../../types";

export const securiteApiChecklists: Checklist[] = [
  {
    slug: "api-authentication",
    title: "Authentification des API",
    category: "securite-api",
    icon: "Network",
    summary:
      "Chaque point de terminaison d'API   y compris les routes internes et administratives   doit exiger une authentification stricte. Les endpoints non authentifiés constituent la vulnérabilité la plus fréquente des API.",
    items: [
      { group: "Couverture d'authentification", title: "Authentification sur chaque endpoint", description: "Vérifiez qu'aucune route, y compris interne ou administrative, n'est accessible sans authentification valide." },
      { group: "Couverture d'authentification", title: "Autorisation par refus par défaut", description: "Les nouveaux endpoints doivent être protégés par défaut et requérir une ouverture de droits explicite." },
      { group: "Gestion des jetons", title: "Jetons d'accès à courte durée de vie", description: "Émettez des jetons d'accès de durée limitée (15 à 60 min) et utilisez des jetons de rafraîchissement (refresh tokens) pour le renouvellement." },
      { group: "Gestion des jetons", title: "Révocation immédiate des jetons prise en charge", description: "Prévoyez un mécanisme pour invalider instantanément les jetons compromis sans attendre leur date d'expiration." },
      { group: "Clés d'API", title: "Clés d'API aux permissions limitées", description: "Les clés d'API doivent être restreintes à des permissions et périmètres précis, jamais dotées d'un accès administrateur global." },
      { group: "Clés d'API", title: "Procédure de rotation des clés sans coupure", description: "Documentez la procédure de renouvellement des clés d'API sans interruption de service et imposez une rotation périodique." },
    ],
    related: ["identite-acces/authorization-access-control", "securite-api/api-secrets-config"],
  },
  {
    slug: "api-rate-limiting-abuse",
    title: "Limitation de débit & Prévention des abus",
    category: "securite-api",
    icon: "Gauge",
    summary:
      "La limitation de débit (rate limiting) freine les attaques par force brute, le scraping massif et l'épuisement des ressources serveur. Appliquez des quotas par utilisateur, par IP et par sensibilité d'endpoint.",
    items: [
      { group: "Limitation de débit", title: "Quotas par utilisateur authentifié", description: "Appliquez des seuils de requêtes par compte utilisateur pour empêcher l'abus d'usage ou le détournement d'API." },
      { group: "Limitation de débit", title: "Quotas par adresse IP", description: "Limitez les requêtes par IP sur les routes publiques non authentifiées pour bloquer le flood et le déni de service." },
      { group: "Limitation de débit", title: "Seuils stricts sur les endpoints sensibles", description: "Appliquez des restrictions très strictes sur les routes sensibles (connexion, réinitialisation de mot de passe, export)." },
      { group: "Prévention des abus", title: "Limitation de la taille des requêtes", description: "Plafonnez la taille des corps de requêtes (payload size) pour prévenir les attaques par saturation de mémoire." },
      { group: "Prévention des abus", title: "Pagination obligatoire sur les listes", description: "Imposez une pagination stricte sur les endpoints renvoyant des collections pour empêcher l'extraction massive de données." },
      { group: "Prévention des abus", title: "Configuration CORS restrictive", description: "Restreignez les origines autorisées   n'utilisez jamais le joker (*) conjointement avec l'activation des identifiants (credentials)." },
    ],
    related: ["securite-api/api-authentication", "securite-api/api-input-output"],
  },
  {
    slug: "api-input-output",
    title: "Sécurité des entrées & sorties d'API",
    category: "securite-api",
    icon: "EyeOff",
    summary:
      "Les API représentent la surface d'attaque directe des applications modernes. Validez strictement les entrées, filtrez les sorties et évitez d'exposer des détails internes d'infrastructure dans les messages d'erreur.",
    items: [
      { group: "Validation des entrées", title: "Validation de schéma sur chaque requête", description: "Contrôlez les corps de requêtes entrants contre un schéma strict (JSON Schema, OpenAPI, Zod)." },
      { group: "Validation des entrées", title: "Contrôle strict de l'en-tête Content-Type", description: "Rejetez systématiquement les requêtes dont l'en-tête Content-Type est absent, inattendu ou non supporté." },
      { group: "Sécurité des sorties", title: "Filtrage des données sensibles en réponse", description: "Supprimez les identifiants techniques internes, traces de pile (stack traces) et métadonnées de debug des réponses de production." },
      { group: "Sécurité des sorties", title: "Format d'erreur générique et unifié", description: "Renvoyez des messages d'erreur génériques aux clients ; conservez les détails techniques dans les journaux d'audit serveur." },
      { group: "Conception de l'API", title: "Stratégie de versioning pérenne", description: "Versionnez vos API (/v1, /v2) pour pouvoir corriger les failles de sécurité sans casser brutalement les intégrations existantes." },
      { group: "Conception de l'API", title: "Limitation de profondeur pour GraphQL", description: "Si vous utilisez GraphQL, imposez une limite de profondeur et de complexité des requêtes pour bloquer les requêtes récursives destructrices." },
    ],
    related: ["securite-web/input-validation-injection", "securite-api/api-rate-limiting-abuse"],
  },
  {
    slug: "api-secrets-config",
    title: "Secrets d'API & Configurations",
    category: "securite-api",
    icon: "Lock",
    summary:
      "Les clés d'API et identifiants exposés figurent parmi les causes majeures de compromission cloud. Ne commettez jamais de secrets dans le contrôle de version   utilisez un gestionnaire de secrets dédié.",
    items: [
      { group: "Gestion des secrets", title: "Gestionnaire de secrets en production", description: "Stockez les clés d'API, accès de base de données et jetons dans un coffre-fort dédié   jamais dans des fichiers de code sous git." },
      { group: "Gestion des secrets", title: "Aucun secret dans le code côté client", description: "N'intégrez jamais de clés d'API privées dans les bundles JavaScript web ou les applications mobiles compilées." },
      { group: "Chaîne d'approvisionnement", title: "Analyse continue des dépendances", description: "Automatisez les scans de vulnérabilités sur vos packages tiers (npm audit, Snyk, Dependabot) et mettez-les à jour régulièrement." },
      { group: "Chaîne d'approvisionnement", title: "Fichiers lock versionnés", description: "Versionnez les fichiers de verrouillage (package-lock.json, yarn.lock) pour garantir des builds strictement déterministes et auditables." },
      { group: "Configuration", title: "Cloisonnement strict des environnements", description: "Utilisez des identifiants, secrets et configurations totalement distincts entre développement, test et production." },
      { group: "Configuration", title: "Mode debug désactivé en production", description: "Désactivez complètement les logs verbeux, panneaux de debug et endpoints d'inspection sur les serveurs de production." },
    ],
    related: ["cloud/cloud-secrets-management", "devsecops/pipeline-security-scanning"],
  },
];
