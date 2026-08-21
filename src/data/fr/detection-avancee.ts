import type { Checklist } from "../../types";

export const detectionAvanceeChecklists: Checklist[] = [
  {
    slug: "siem-detection-infrastructure",
    title: "SIEM & Infrastructure de détection",
    category: "detection-avancee",
    icon: "ServerCog",
    summary:
      "Une détection de niveau SOC requiert la centralisation des logs dans un SIEM ou équivalent. Ce niveau suppose une fonction de sécurité dédiée   assurez-vous d'avoir consolidé les checklists fondamentales au préalable.",
    items: [
      { group: "Avertissement préalable", title: "Contrôles fondamentaux prioritaires", description: "Les points ci-dessous supposent un responsable dédié à la détection ou un service MDR managé. Consolidez les checklists Identité, Sécurité Web et Gouvernance avant d'investir ici." },
      { group: "SIEM", title: "Collecte de logs centralisée (SIEM)", description: "Collectez et centralisez les journaux de tous les systèmes au sein d'une plateforme unique et indexée pour la recherche." },
      { group: "SIEM", title: "Sources de logs intégrées", description: "Ingérez les logs des pare-feux, postes de travail, services cloud, fournisseurs d'identité et applicatifs métier." },
      { group: "SIEM", title: "Rétention des logs infalsifiable", description: "Fixez une durée de rétention légale et technique, et assurez-vous que les logs ne peuvent être altérés ou effacés par un compte compromis." },
      { group: "Surveillance des privilèges", title: "Surveillance des actions d'administration", description: "Enregistrez et contrôlez de manière détaillée chaque commande exécutée par un compte à privilèges." },
      { group: "Surveillance des privilèges", title: "Alertes sur modifications suspectes de droits", description: "Déclenchez une alerte lors de l'attribution de rôles admin, création de comptes de service ou modifications d'ACL." },
    ],
    related: ["detection-logging/centralized-logging", "detection-avancee/privilege-escalation-detection"],
  },
  {
    slug: "privilege-escalation-detection",
    title: "Détection d'élévation de privilèges",
    category: "detection-avancee",
    icon: "TrendingUp",
    summary:
      "Un attaquant ayant obtenu un accès initial tente presque toujours d'élever ses privilèges. Détectez les tentatives d'escalade, patchez les CVE d'élévation connues et limitez les droits administrateur permanents.",
    items: [
      { group: "Détection", title: "Alertes sur tentatives d'élévation", description: "Alertez sur les exécutions anormales de sudo, runas ou mécanismes d'élévation inhabituels." },
      { group: "Détection", title: "Alertes sur création de comptes admin", description: "Alertez immédiatement dès qu'un compte administrateur est créé ou ajouté à un groupe à hauts privilèges." },
      { group: "Prévention", title: "Correctifs sur CVE d'élévation de privilèges appliqués", description: "Suivez et appliquez sans délai les correctifs sur les vulnérabilités d'escalade de privilèges touchant votre infrastructure." },
      { group: "Prévention", title: "Droits admin permanents minimisés", description: "Restreignez les commandes privilégiées au strict nécessaire   adoptez des accès temporaires Just-in-Time (JIT)." },
      { group: "Prévention", title: "Sessions d'administration limitées dans le temps", description: "Les sessions à privilèges doivent expirer automatiquement après une période d'inactivité définie." },
    ],
    related: ["detection-avancee/siem-detection-infrastructure", "detection-avancee/lateral-movement-detection"],
  },
  {
    slug: "lateral-movement-detection",
    title: "Détection de déplacement latéral",
    category: "detection-avancee",
    icon: "Footprints",
    summary:
      "Une fois infiltrés, les attaquants progressent latéralement pour atteindre des cibles à forte valeur. Segmentation réseau, détection de scans internes et surveillance des connexions anormales sont vos défenses clés.",
    items: [
      { group: "Détection de reconnaissance", title: "Alertes sur scans internes", description: "Déclenchez une alerte sur tout balayage de ports (port scan) ou balayage ICMP (ping sweep) provenant de l'intérieur du réseau." },
      { group: "Détection de reconnaissance", title: "Détection de reconnaissance Active Directory / LDAP", description: "Surveillez l'usage d'outils comme BloodHound ou les requêtes massives anormales contre vos annuaires d'entreprise." },
      { group: "Détection de déplacement", title: "Alertes sur connexions internes suspectes", description: "Alertez sur des connexions RDP, SMB, WinRM ou SSH inhabituelles entre machines d'utilisateurs." },
      { group: "Détection de déplacement", title: "Schémas d'authentification atypiques", description: "Détectez les ouvertures de session d'un utilisateur sur un poste ou serveur auquel il ne s'est jamais connecté auparavant." },
      { group: "Segmentation réseau", title: "Réseau segmenté par niveau de sensibilité", description: "Segmentez le réseau pour qu'une machine compromise ne puisse pas accéder librement à l'ensemble du système d'information." },
      { group: "Segmentation réseau", title: "Trafic Est-Ouest surveillé", description: "Surveillez les flux entre segments internes (Est-Ouest), pas uniquement les flux entrants/sortants d'Internet (Nord-Sud)." },
    ],
    related: ["detection-avancee/privilege-escalation-detection", "detection-avancee/data-exfiltration-detection"],
  },
  {
    slug: "data-exfiltration-detection",
    title: "Détection d'exfiltration de données",
    category: "detection-avancee",
    icon: "Upload",
    summary:
      "Le vol de données se produit souvent de façon discrète et progressive. Surveillez l'accès aux fichiers sensibles, les transferts massifs, les tunnels DNS et les flux sortants suspects.",
    items: [
      { group: "Accès aux données sensibles", title: "Alertes sur accès inhabituels aux fichiers", description: "Alertez sur les lectures massives de fichiers sensibles ou tables de base de données hors des flux applicatifs normaux." },
      { group: "Accès aux données sensibles", title: "Détection d'extractions massives de données", description: "Signalez les requêtes SQL volumineuses ou les exports anormaux dépassant les seuils habituels d'utilisation." },
      { group: "Détection de transferts", title: "Alertes sur transferts de données volumineux", description: "Détectez les transferts inhabituels vers des destinations externes, des périphériques USB ou du stockage cloud personnel." },
      { group: "Détection de transferts", title: "Détection de tunneling DNS", description: "Surveillez les requêtes DNS excessivement longues ou à fréquence anormale   vecteur classique d'exfiltration discrète." },
      { group: "Détection Command & Control", title: "Surveillance des connexions sortantes", description: "Surveillez et restreignez les flux sortants, en bloquant les connexions vers des domaines malveillants ou récemment enregistrés." },
      { group: "Détection Command & Control", title: "Détection d'outils de tunneling et VPN non autorisés", description: "Détectez les redirections de ports SSH inattendues, clients VPN non approuvés ou proxys contournant la sécurité du réseau." },
    ],
    related: ["detection-avancee/lateral-movement-detection", "detection-avancee/ransomware-impact-detection"],
  },
  {
    slug: "ransomware-impact-detection",
    title: "Détection des rançongiciels & Impacts",
    category: "detection-avancee",
    icon: "Skull",
    summary:
      "Les rançongiciels agissent à grande vitesse   la détection et la réaction doivent être quasi instantanées. Surveillez les chiffrements massifs, la destruction de clichés instantanés et conservez des sauvegardes immuables.",
    items: [
      { group: "Détection de rançongiciels", title: "Détection de chiffrement massif de fichiers", description: "Détectez les renommages ou chiffrements massifs de fichiers en temps réel et isolez immédiatement les machines infectées." },
      { group: "Détection de rançongiciels", title: "Alerte sur suppression des clichés instantanés (Shadow Copies)", description: "Déclenchez une alerte critique dès la suppression massive d'historique de fichiers ou de points de restauration VSS." },
      { group: "Détection de rançongiciels", title: "Détection de fichiers de rançon (Ransom notes)", description: "Alertez sur la création de fichiers textes ou modèles de rançon caractéristiques des groupes d'attaquants." },
      { group: "Défense des sauvegardes", title: "Sauvegardes hors-ligne et immuables maintenues", description: "Conservez au moins une copie de sauvegarde immuable (WORM) ou déconnectée, inaccessible aux attaquants." },
      { group: "Défense des sauvegardes", title: "Accès aux sauvegardes strictement cloisonné", description: "Les systèmes de sauvegarde doivent utiliser des identifiants et des chemins réseau totalement distincts de la production." },
      { group: "Automatisation de la réponse", title: "Isolation automatique des hôtes compromis", description: "Configurez l'isolation réseau automatique immédiate pour tout poste présentant un comportement de rançongiciel." },
    ],
    related: ["sauvegarde-reprise/backup-strategy", "reponse-incidents/incident-response-plan"],
  },
];
