import type { Checklist } from "../../types";

export const iotFirmwareChecklists: Checklist[] = [
  {
    slug: "iot-device-security",
    title: "Sécurité des objets connectés (IoT)",
    category: "iot-firmware",
    icon: "Cpu",
    summary:
      "Les équipements IoT sont souvent livrés avec des identifiants par défaut, des communications en clair et sans mécanisme de mise à jour. Appliquez ces contrôles avant de connecter le moindre appareil à votre réseau ou au cloud.",
    items: [
      { group: "Identité de l'appareil", title: "Identifiants uniques par équipement", description: "Chaque équipement doit disposer d'identifiants uniques   ne livrez jamais de mots de passe par défaut génériques." },
      { group: "Identité de l'appareil", title: "Authentification de l'appareil auprès du cloud", description: "Les appareils doivent s'authentifier auprès de votre backend via certificats ou jetons, jamais par un secret partagé global." },
      { group: "Communications", title: "Trafic équipement-cloud chiffré", description: "Toutes les communications doivent utiliser TLS 1.2+   aucun protocole MQTT, HTTP ou CoAP en clair." },
      { group: "Communications", title: "TLS mutuel (mTLS) dès que possible", description: "Utilisez le mTLS pour que l'appareil et le serveur vérifient mutuellement leur identité cryptographique." },
      { group: "Isolation réseau", title: "Équipements IoT sur un segment réseau dédié", description: "Placez les objets IoT sur un VLAN ou segment dédié, strictement isolé des réseaux internes et de production." },
      { group: "Isolation réseau", title: "Connexions sortantes uniquement privilégiées", description: "Les équipements doivent initier les connexions vers le cloud sans accepter de connexions entrantes depuis Internet." },
      { group: "Sécurité matérielle", title: "Interfaces de débogage désactivées en production", description: "Désactivez physiquement ou logiquement les ports JTAG, UART et de test sur le matériel commercialisé." },
      { group: "Sécurité matérielle", title: "Démarrage sécurisé (Secure Boot) activé", description: "Vérifiez l'intégrité du firmware au démarrage grâce au Secure Boot ou au démarrage mesuré." },
    ],
    related: ["iot-firmware/firmware-updates-integrity", "cloud/cloud-iam"],
  },
  {
    slug: "firmware-updates-integrity",
    title: "Mises à jour & Intégrité du firmware",
    category: "iot-firmware",
    icon: "RefreshCw",
    summary:
      "Un firmware non patché est l'équivalent IoT d'un logiciel vulnérable. Mises à jour signées, protection contre le retour arrière et pipeline OTA éprouvé sont indispensables pour tout produit connecté.",
    items: [
      { group: "Mécanisme de mise à jour", title: "Mises à jour à distance (OTA) prises en charge", description: "Fournissez un mécanisme sécurisé pour pousser les mises à jour logicielles vers le parc d'appareils déployés." },
      { group: "Mécanisme de mise à jour", title: "Mises à jour signées et vérifiées", description: "Signez cryptographiquement les images de firmware et vérifiez la signature avant toute installation." },
      { group: "Mécanisme de mise à jour", title: "Protection contre le retour arrière (Anti-rollback)", description: "Empêchez l'installation d'anciennes versions vulnérables du firmware via des compteurs anti-rollback matériels." },
      { group: "Processus de mise à jour", title: "Déploiement progressif (Canary / Staged)", description: "Déployez les mises à jour sur un petit pourcentage d'appareils d'abord, surveillez le comportement, puis étendez." },
      { group: "Processus de mise à jour", title: "Récupération en cas d'échec de mise à jour", description: "Garantissez qu'un échec de mise à jour ne bloque pas l'appareil   maintenez une partition de secours saine (A/B partitioning)." },
      { group: "Gestion des vulnérabilités", title: "Inventaire des composants tenu à jour", description: "Suivez l'ensemble des bibliothèques tierces et composants de l'OS embarqué pour surveiller les vulnérabilités." },
      { group: "Gestion des vulnérabilités", title: "Veille CVE sur la pile embarquée", description: "Abonnez-vous aux bulletins de sécurité relatifs à votre plateforme matérielle, RTOS et bibliothèques embarquées." },
    ],
    related: ["iot-firmware/iot-device-security", "devsecops/pipeline-security-scanning"],
  },
];
