import type { Checklist } from "../../types";

export const securiteWebChecklists: Checklist[] = [
  {
    slug: "input-validation-injection",
    title: "Validation des entrées & Injections",
    category: "securite-web",
    icon: "FileCode",
    summary:
      "Les failles d'injection (SQL, NoSQL, commandes système, LDAP) figurent toujours dans l'OWASP Top 10. Validez chaque entrée côté serveur et utilisez des requêtes paramétrées   ne concaténez jamais d'entrées utilisateur dans des commandes.",
    items: [
      { group: "Validation côté serveur", title: "Validation du type, longueur, format et plage", description: "Validez chaque entrée côté serveur quel que soit le contrôle déjà effectué côté client." },
      { group: "Validation côté serveur", title: "Liste d'autorisation plutôt que liste de blocage", description: "Définissez ce qui est explicitement autorisé plutôt que d'essayer de filtrer les motifs malveillants connus." },
      { group: "Injections SQL", title: "Requêtes paramétrées obligatoires", description: "Utilisez systématiquement des requêtes préparées ou un ORM   ne construisez jamais de SQL par concaténation de chaînes." },
      { group: "Injections SQL", title: "Comptes de base de données aux droits restreints", description: "L'utilisateur de base de données de l'application ne doit pas posséder les droits DROP, ALTER ou d'administration globale." },
      { group: "Autres injections", title: "Prévention des injections de commandes OS", description: "Ne passez jamais d'entrées utilisateur brutes aux commandes système. Utilisez les API du langage plutôt que des appels shell." },
      { group: "Autres injections", title: "Prévention des injections de templates (SSTI)", description: "Évitez d'évaluer du contenu utilisateur directement dans des moteurs de templates côté serveur. Utilisez un bac à sable (sandbox)." },
    ],
    related: ["securite-web/xss-csrf-protection", "securite-api/api-input-output"],
  },
  {
    slug: "xss-csrf-protection",
    title: "Protection contre les failles XSS & CSRF",
    category: "securite-web",
    icon: "Bug",
    summary:
      "Le Cross-Site Scripting (XSS) permet à un attaquant d'exécuter du code dans le navigateur de vos utilisateurs. Le CSRF force un utilisateur authentifié à exécuter des actions non sollicitées. Les deux requièrent des défenses actives.",
    items: [
      { group: "Prévention XSS", title: "Échappement et encodage des sorties", description: "Encodez ou échappez systématiquement tout contenu généré par les utilisateurs avant de l'insérer dans le HTML, JavaScript ou attributs." },
      { group: "Prévention XSS", title: "Revue du code contre le XSS basé sur le DOM", description: "Auditez les scripts manipulant directement le DOM à partir de données utilisateur (innerHTML, eval, document.write)." },
      { group: "Prévention XSS", title: "Aucun script inline issu de données utilisateur", description: "N'injectez jamais de données utilisateur directement dans des balises <script> ou des gestionnaires d'événements inline." },
      { group: "Prévention CSRF", title: "Jetons anti-CSRF mis en œuvre", description: "Exigez un jeton anti-CSRF valide pour chaque requête POST/PUT/DELETE reposant sur une authentification par cookies." },
      { group: "Prévention CSRF", title: "Attribut SameSite configuré sur les cookies", description: "Configurez SameSite=Lax ou Strict sur vos cookies de session pour limiter drastiquement l'exposition au CSRF." },
      { group: "Prévention CSRF", title: "Vérification des en-têtes Origin et Referer", description: "Contrôlez les en-têtes Origin ou Referer sur les requêtes modifiant l'état de l'application comme couche de protection supplémentaire." },
    ],
    related: ["securite-web/security-headers-csp", "securite-web/input-validation-injection"],
  },
  {
    slug: "security-headers-csp",
    title: "En-têtes HTTP de sécurité & CSP",
    category: "securite-web",
    icon: "SlidersHorizontal",
    summary:
      "Les en-têtes HTTP de sécurité sont des protections gratuites côté serveur contre le clickjacking, le détournement de type MIME et l'exécution de scripts non autorisés. Activez-les sur chaque réponse.",
    items: [
      { group: "En-têtes essentiels", title: "Strict-Transport-Security (HSTS) activé", description: "Imposez le protocole HTTPS sur tout le domaine avec HSTS et refusez tout repli vers le HTTP non sécurisé." },
      { group: "En-têtes essentiels", title: "X-Content-Type-Options: nosniff", description: "Empêchez les navigateurs d'interpréter un fichier sous un type MIME différent de celui déclaré." },
      { group: "En-têtes essentiels", title: "X-Frame-Options ou frame-ancestors configuré", description: "Interdisez l'intégration de vos pages dans des balises iframe tierces pour neutraliser les attaques par clickjacking." },
      { group: "Content Security Policy", title: "Politique CSP restrictive définie", description: "Mettez en place une politique CSP limitant strictement les domaines autorisés à exécuter des scripts ou charger des ressources." },
      { group: "Content Security Policy", title: "Bannissement de 'unsafe-inline' en production", description: "Évitez 'unsafe-inline' et 'unsafe-eval' dans votre CSP de production   privilégiez les nonces ou hachages cryptographiques." },
      { group: "En-têtes complémentaires", title: "Referrer-Policy configurée", description: "Contrôlez les informations transmises dans l'en-tête Referer (strict-origin-when-cross-origin recommandé)." },
      { group: "En-têtes complémentaires", title: "Permissions-Policy configurée", description: "Restreignez l'accès aux fonctionnalités du navigateur (caméra, micro, géolocalisation) aux seules pages indispensables." },
    ],
    related: ["securite-web/xss-csrf-protection", "securite-web/web-data-protection"],
  },
  {
    slug: "web-data-protection",
    title: "Protection des données web",
    category: "securite-web",
    icon: "ShieldCheck",
    summary:
      "Protégez les données en transit et au repos. Chiffrement, gestion des clés et configuration rigoureuse des cookies forment le socle indispensable de la sécurité applicative.",
    items: [
      { group: "Chiffrement en transit", title: "HTTPS généralisé sur tous les flux", description: "Toutes les pages et points de terminaison d'API doivent imposer TLS 1.2+ avec des certificats valides." },
      { group: "Chiffrement en transit", title: "Inscription sur la liste HSTS Preload envisagée", description: "Pour les services publics, soumettez votre domaine à la liste HSTS Preload des navigateurs pour bloquer le HTTP en dur." },
      { group: "Chiffrement au repos", title: "Chiffrement des colonnes et données sensibles", description: "Chiffrez les données personnelles, bancaires et médicales dans la base avec AES-256 ou standard équivalent." },
      { group: "Chiffrement au repos", title: "Séparation stricte des clés de chiffrement", description: "Stockez les clés de chiffrement séparément des données protégées   idéalement dans un KMS managé ou HSM." },
      { group: "Sécurité des cookies", title: "Balises Secure et HttpOnly obligatoires", description: "Appliquez impérativement les attributs Secure et HttpOnly sur tous les cookies d'authentification et de session." },
      { group: "Sécurité des cookies", title: "Aucune donnée personnelle non chiffrée dans les cookies", description: "Ne stockez jamais de données confidentielles ou jetons sensibles dans des cookies lisibles par JavaScript." },
    ],
    related: ["identite-acces/authentication-mfa", "securite-web/security-headers-csp"],
  },
];
