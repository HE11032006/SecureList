import type { Checklist } from "../../types";

export const securiteDesktopChecklists: Checklist[] = [
  {
    slug: "endpoint-hardening",
    title: "Durcissement des postes de travail",
    category: "securite-desktop",
    icon: "Laptop",
    summary:
      "Les ordinateurs portables et postes d'entreprise sont une cible privilégiée. Comptes standards, règles de pare-feu et gestion des correctifs réduisent la surface d'attaque avant même qu'un attaquant n'atteigne vos applications.",
    items: [
      { group: "Hygiène des comptes", title: "Compte utilisateur standard au quotidien", description: "Réservez les privilèges administrateur/root aux installations et modifications système   ne les utilisez pas pour les tâches courantes." },
      { group: "Hygiène des comptes", title: "Mot de passe administrateur local unique par machine", description: "Chaque machine doit posséder un mot de passe administrateur local unique conservé dans un gestionnaire de mots de passe d'entreprise." },
      { group: "Réseau", title: "Pare-feu activé et configuré", description: "Bloquez les ports non utilisés par défaut et n'autorisez que les flux réseau indispensables." },
      { group: "Réseau", title: "Connexion automatique aux Wi-Fi ouverts désactivée", description: "Empêchez les ordinateurs de se connecter automatiquement aux réseaux sans fil publics et non sécurisés." },
      { group: "Correctifs", title: "Mises à jour de l'OS automatisées", description: "Activez l'installation automatique des mises à jour de sécurité du système d'exploitation et des applications critiques." },
      { group: "Correctifs", title: "Navigateurs et environnements d'exécution à jour", description: "Maintenez navigateurs, Node.js, Python et autres runtimes sur leurs dernières versions stables et sécurisées." },
    ],
    related: ["securite-desktop/device-encryption-access", "securite-desktop/endpoint-protection-edr"],
  },
  {
    slug: "device-encryption-access",
    title: "Chiffrement & Accès aux appareils",
    category: "securite-desktop",
    icon: "HardDrive",
    summary:
      "Un ordinateur portable perdu ou volé sans chiffrement équivaut à une fuite de données. Le chiffrement complet du disque et les politiques de verrouillage d'écran protègent les données même en cas de compromission physique.",
    items: [
      { group: "Chiffrement de disque", title: "Chiffrement complet du disque activé", description: "Activez BitLocker (Windows), FileVault (macOS) ou LUKS (Linux) sur chaque équipement d'entreprise.", tip: "Conservez impérativement les clés de récupération dans un coffre sécurisé distinct du disque lui-même." },
      { group: "Chiffrement de disque", title: "Chiffrement vérifié dès l'enrôlement", description: "Vérifiez l'état effectif du chiffrement lors de l'accueil de l'équipement   ne supposez pas qu'il est activé par défaut." },
      { group: "Verrouillage d'écran", title: "Verrouillage automatique après inactivité", description: "Configurez le verrouillage automatique de l'écran après 5 minutes d'inactivité maximum." },
      { group: "Verrouillage d'écran", title: "Identifiants de déverrouillage robustes", description: "Exigez un mot de passe ou code PIN robuste pour le déverrouillage   pas un simple balayage ou un schéma faible." },
      { group: "Gestion à distance", title: "Solution MDM déployée", description: "Utilisez un MDM (Intune, Jamf, Kandji) pour appliquer les politiques de sécurité et permettre l'effacement à distance." },
      { group: "Gestion à distance", title: "Capacité d'effacement à distance testée", description: "Vérifiez régulièrement votre capacité à effacer à distance un équipement égaré ou volé." },
    ],
    related: ["securite-desktop/endpoint-hardening", "identite-acces/identity-lifecycle"],
  },
  {
    slug: "endpoint-protection-edr",
    title: "Protection des postes & EDR",
    category: "securite-desktop",
    icon: "Crosshair",
    summary:
      "Un simple antivirus ne suffit plus face aux menaces modernes. Les outils EDR (Endpoint Detection and Response) offrent une analyse comportementale, la chasse aux menaces et une visibilité complète sur les postes.",
    items: [
      { group: "Antivirus / EDR", title: "Protection de poste (EDR) installée", description: "Déployez un antivirus ou EDR sur chaque machine avec l'analyse en temps réel activée en permanence." },
      { group: "Antivirus / EDR", title: "Signatures et agents mis à jour", description: "Assurez-vous que les agents de protection se mettent à jour automatiquement et ne peuvent pas être désactivés par l'utilisateur." },
      { group: "Surveillance", title: "Alertes EDR analysées quotidiennement", description: "Désignez un responsable pour traiter les alertes EDR chaque jour   une alerte non lue est inutile." },
      { group: "Surveillance", title: "Alertes sur processus suspects configurées", description: "Déclenchez des alertes sur les schémas d'exécution anormaux (PowerShell obfusqué, interpréteurs de scripts, extracteurs d'identifiants)." },
      { group: "USB & périphériques", title: "Stockage USB restreint", description: "Bloquez ou contrôlez strictement les supports de stockage USB pour empêcher l'exfiltration physique de données." },
      { group: "USB & périphériques", title: "Liste blanche de périphériques", description: "N'autorisez que les périphériques approuvés (claviers, écrans) sur le parc informatique quand cela est possible." },
    ],
    related: ["securite-desktop/endpoint-hardening", "detection-logging/security-monitoring-alerts"],
  },
];
