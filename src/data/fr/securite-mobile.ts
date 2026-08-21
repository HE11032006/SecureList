import type { Checklist } from "../../types";

export const securiteMobileChecklists: Checklist[] = [
  {
    slug: "mobile-authentication",
    title: "Authentification mobile",
    category: "securite-mobile",
    icon: "Fingerprint",
    summary:
      "Les applications mobiles présentent des défis d'authentification uniques : biométrie, liaison d'appareil et stockage sécurisé des jetons. Maîtrisez ces aspects avant de manipuler des données utilisateur sur l'appareil.",
    items: [
      { group: "Authentification biométrique", title: "Biométrie comme facteur supplémentaire", description: "Utilisez Face ID / empreinte digitale comme couche de confort par-dessus une authentification robuste, jamais comme substitut unique." },
      { group: "Authentification biométrique", title: "Repli sécurisé par code PIN/mot de passe", description: "Prévoyez un repli sécurisé lorsque la biométrie échoue ou n'est pas configurée." },
      { group: "Stockage des jetons", title: "Keychain / Keystore pour les jetons", description: "Stockez les jetons d'authentification dans l'enclave sécurisée de l'OS (iOS Keychain, Android Keystore)   jamais dans SharedPreferences ou des fichiers bruts." },
      { group: "Stockage des jetons", title: "Épinglage de certificat pour les endpoints d'authentification", description: "Épinglez le certificat TLS pour les appels d'authentification afin d'éviter l'interception de jetons par attaque Man-in-the-Middle." },
      { group: "Gestion de session", title: "Verrouillage automatique en arrière-plan", description: "Exigez une ré-authentification quand l'application revient du mode arrière-plan après un délai configurable." },
      { group: "Gestion de session", title: "Déconnexion sécurisée effaçant toutes les données locales", description: "Lors de la déconnexion, purgez les jetons, les données utilisateur en cache et tous les identifiants locaux." },
    ],
    related: ["identite-acces/session-management", "securite-mobile/mobile-data-storage"],
  },
  {
    slug: "mobile-data-storage",
    title: "Stockage des données mobiles",
    category: "securite-mobile",
    icon: "Database",
    summary:
      "Les données stockées sur un appareil mobile sont accessibles à quiconque possède un accès physique et à d'autres applications si le stockage est mal configuré. Chiffrez les données sensibles et minimisez le stockage local.",
    items: [
      { group: "Stockage local", title: "Aucune donnée sensible en clair", description: "Ne stockez jamais de mots de passe, jetons ou données personnelles dans UserDefaults, SharedPreferences ou SQLite sans chiffrement fort." },
      { group: "Stockage local", title: "Base de données locale chiffrée", description: "Utilisez SQLCipher ou les API de chiffrement de la plateforme pour toute base de données locale contenant des données utilisateur." },
      { group: "Stockage local", title: "Rétention minimale des données locales", description: "Ne mettez en cache que ce dont l'application a réellement besoin hors-ligne et purgez périodiquement les données obsolètes." },
      { group: "Presse-papiers & captures d'écran", title: "Champs sensibles exclus du presse-papiers", description: "Empêchez la copie des champs de mot de passe et de jetons dans le presse-papiers du système." },
      { group: "Presse-papiers & captures d'écran", title: "Prévention des captures d'écran sur les vues sensibles", description: "Bloquez les captures d'écran sur les écrans affichant des données de paiement, de santé ou des identifiants." },
      { group: "Sauvegarde", title: "Exclusion des données sensibles des sauvegardes cloud", description: "Marquez les fichiers sensibles pour les exclure des sauvegardes iCloud/Google (NSFileProtectionComplete, allowBackup=false)." },
    ],
    related: ["securite-mobile/mobile-authentication", "securite-mobile/mobile-app-hardening"],
  },
  {
    slug: "mobile-network-communication",
    title: "Communications réseau mobiles",
    category: "securite-mobile",
    icon: "Wifi",
    summary:
      "Les applications mobiles communiquent sur des réseaux non fiables (Wi-Fi public, cellulaire). Imposez TLS, l'épinglage de certificat et une conception d'API sécurisée pour tout le trafic réseau.",
    items: [
      { group: "Sécurité du transport", title: "TLS 1.2+ obligatoire", description: "Refusez les connexions utilisant TLS 1.0/1.1 ou des suites cryptographiques obsolètes." },
      { group: "Sécurité du transport", title: "Épinglage de certificat mis en place", description: "Épinglez les certificats serveurs ou les clés publiques pour bloquer les attaques MITM sur les réseaux non fiables." },
      { group: "Sécurité du transport", title: "Aucun trafic en clair (HTTP)", description: "Désactivez complètement le trafic HTTP en clair (Android networkSecurityConfig, iOS ATS)." },
      { group: "Sécurité de l'API", title: "Mêmes exigences d'authentification que le web", description: "Appliquez les mêmes standards d'authentification, d'autorisation et de limitation de débit que pour votre API web." },
      { group: "Sécurité de l'API", title: "Surveillance de la transparence des certificats (CT)", description: "Surveillez les logs de transparence des certificats pour détecter les certificats non autorisés émis pour vos domaines." },
      { group: "Liens profonds (Deep Links)", title: "Validation stricte des liens profonds", description: "Validez et assainissez tous les paramètres de liens profonds avant d'exécuter des actions   ils peuvent être forgés par des applications malveillantes." },
    ],
    related: ["securite-api/api-authentication", "securite-mobile/mobile-authentication"],
  },
  {
    slug: "mobile-app-hardening",
    title: "Durcissement d'application mobile",
    category: "securite-mobile",
    icon: "SmartphoneCharging",
    summary:
      "L'ingénierie inverse, la falsification et le débridage (jailbreak/root) sont des menaces concrètes pour les applications manipulant des paiements ou des données sensibles. Appliquez les mesures de durcissement spécifiques à chaque plateforme.",
    items: [
      { group: "Protection du code", title: "Obfuscation de code activée", description: "Activez ProGuard/R8 (Android) et le dépouillement des symboles (iOS) pour compliquer fortement l'ingénierie inverse." },
      { group: "Protection du code", title: "Aucun secret en dur dans le binaire", description: "Analysez le binaire compilé pour vous assurer qu'aucune clé d'API, mot de passe ou clé de chiffrement n'y est intégrée." },
      { group: "Protection à l'exécution", title: "Détection de Root / Jailbreak", description: "Détectez les appareils débridés et avertissez les utilisateurs ou restreignez les fonctionnalités sensibles.", tip: "La détection peut être contournée : considérez-la comme une mesure dissuasive, pas une garantie absolue." },
      { group: "Protection à l'exécution", title: "Détection du débogueur", description: "Détectez les débogueurs attachés dans les versions de production pour empêcher la manipulation dynamique." },
      { group: "Intégrité de l'application", title: "Attestation de l'application (Play Integrity / App Attest)", description: "Utilisez les API d'attestation natives pour vérifier que le binaire de l'application n'a pas été altéré." },
      { group: "Permissions", title: "Permissions minimales requises", description: "Ne demandez que les permissions strictement nécessaires au fonctionnement de l'application et expliquez clairement leur utilité." },
    ],
    related: ["securite-mobile/mobile-data-storage", "securite-mobile/mobile-network-communication"],
  },
];
