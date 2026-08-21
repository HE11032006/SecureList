import type { Checklist } from "../../types";

export const conteneursK8sChecklists: Checklist[] = [
  {
    slug: "container-hardening",
    title: "Durcissement des conteneurs",
    category: "conteneurs-k8s",
    icon: "Boxes",
    summary:
      "Les conteneurs partagent le noyau de l'hôte   un conteneur compromis peut impacter tout le nœud. Utilisez des images minimales, des utilisateurs non-root et l'analyse de vulnérabilités avant chaque déploiement.",
    items: [
      { group: "Images de base", title: "Images de base minimales et maintenues", description: "Utilisez des images légères et à jour (distroless, Alpine) et bannissez les tags 'latest' en production." },
      { group: "Images de base", title: "Images analysées contre les vulnérabilités", description: "Scannez les images de conteneurs pour détecter les CVE connues avant le déploiement (Trivy, Grype, Snyk Container)." },
      { group: "Sécurité à l'exécution", title: "Utilisateurs non-root dans les conteneurs", description: "Exécutez les conteneurs avec un utilisateur standard non-root et supprimez les capacités Linux superflues." },
      { group: "Sécurité à l'exécution", title: "Système de fichiers racine en lecture seule", description: "Montez le système de fichiers racine du conteneur en lecture seule (read-only) dès que possible." },
      { group: "Sécurité à l'exécution", title: "Aucun conteneur en mode privilégié", description: "N'exécutez jamais de conteneur en mode privileged sans justification absolue et documentée." },
      { group: "Secrets en conteneur", title: "Aucun secret dans les couches de l'image", description: "N'intégrez jamais d'identifiants dans les Dockerfiles ou les couches d'images   injectez-les au runtime via un gestionnaire de secrets." },
      { group: "Secrets en conteneur", title: "Secrets montés sous forme de fichiers", description: "Montez les secrets sous forme de fichiers sécurisés plutôt que de les passer par variables d'environnement quand c'est faisable." },
    ],
    related: ["conteneurs-k8s/kubernetes-security", "cloud/cloud-secrets-management"],
  },
  {
    slug: "kubernetes-security",
    title: "Sécurité Kubernetes",
    category: "conteneurs-k8s",
    icon: "Anchor",
    summary:
      "Les clusters Kubernetes constituent une surface d'attaque complexe. RBAC, politiques réseau et secrets chiffrés sont essentiels avant d'y héberger des charges de production.",
    items: [
      { group: "Contrôle d'accès", title: "RBAC de cluster configuré", description: "Restreignez strictement les accès à l'API Kubernetes   aucun droit cluster-admin pour les opérations courantes." },
      { group: "Contrôle d'accès", title: "Journalisation d'audit activée", description: "Activez les journaux d'audit Kubernetes pour toutes les requêtes adressées au serveur d'API." },
      { group: "Réseau", title: "Politiques réseau (NetworkPolicies) appliquées", description: "Restreignez le trafic entre pods au strict nécessaire   refus par défaut (default deny), autorisation explicite." },
      { group: "Réseau", title: "Terminaison TLS sur l'Ingress", description: "Terminez le chiffrement TLS sur le contrôleur d'Ingress avec des certificats valides." },
      { group: "Secrets", title: "Secrets chiffrés au repos", description: "Activez le chiffrement au repos des secrets Kubernetes via l'intégration KMS." },
      { group: "Secrets", title: "Aucun secret dans les ConfigMaps", description: "Ne stockez jamais d'identifiants dans des ConfigMaps   utilisez les Secrets Kubernetes ou un External Secrets Operator." },
      { group: "Sécurité des pods", title: "Pod Security Standards appliqués", description: "Appliquez le profil restreint (Restricted) des Pod Security Standards sur les espaces de noms de production." },
      { group: "Sécurité des pods", title: "Limites de ressources définies", description: "Définissez des quotas de CPU et de mémoire sur chaque pod pour empêcher les attaques par déni de service de ressources." },
    ],
    related: ["conteneurs-k8s/container-hardening", "cloud/cloud-iam"],
  },
];
