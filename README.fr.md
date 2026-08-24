# SecureList 🛡️

[English](README.md) | **Français**

🔗 **Site en ligne** : [secure-list.vercel.app](https://secure-list.vercel.app/#/)

SecureList est une plateforme open-source et bilingue (anglais & français) de checklists interactives pour la cybersécurité et la conformité numérique. Conçue pour les développeurs, fondateurs et praticiens de la sécurité, elle propose des parcours d'audit structurés et actionnables pour vérifier les obligations légales (RGPD, gestion des cookies) et le durcissement de la sécurité (OWASP Top 10, NIST CSF 2.0, ISO 27001, CIS Controls) avant une mise en production.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Bilingue : EN / FR](https://img.shields.io/badge/Language-EN%20%2F%20FR-emerald.svg)](src/i18n/)
[![Construit avec Vite](https://img.shields.io/badge/Built%20with-Vite-purple.svg)](https://vitejs.dev/)

---

## ✨ Fonctionnalités

- 🌐 **100 % bilingue** : bascule instantanée entre anglais et français, sur toutes les checklists et l'interface.
- 🏷️ **Tags par norme/référentiel** : filtrez les checklists par **OWASP Top 10**, **RGPD**, **NIST CSF 2.0**, **ISO 27001** et **CIS Controls**.
- 📋 **15 catégories complètes** : de l'identité & accès à la sécurité cloud, en passant par le DevSecOps, l'IoT et la détection avancée.
- 💾 **Sauvegarde locale de la progression** : cochez les points en temps réel, persistance instantanée dans le navigateur (aucun compte ni backend requis).
- 📋 **Export texte en un clic** : exportez une checklist et sa progression directement dans le presse-papier, pour une pull request, un ticket, ou de la documentation.

---

## 🗂️ Catégories couvertes (15)

1. **Identité & Accès (`identite-acces`)** : authentification, MFA, sessions, cycle de vie des accès.
2. **Sécurité des applications web (`securite-web`)** : prévention des injections, XSS, CSRF, en-têtes de sécurité.
3. **Sécurité des API (`securite-api`)** : authentification des endpoints, limitation de débit, secrets.
4. **Sécurité mobile (`securite-mobile`)** : durcissement des apps natives iOS et Android.
5. **Sécurité desktop (`securite-desktop`)** : durcissement des postes de travail et ordinateurs portables.
6. **Sécurité cloud (`cloud`)** : IAM, secrets, stockage, contrôles cloud-natifs.
7. **Conteneurs & Kubernetes (`conteneurs-k8s`)** : hygiène des images, sécurité des pods, RBAC de cluster.
8. **IoT & Firmware (`iot-firmware`)** : appareils connectés, mises à jour OTA, confiance matérielle.
9. **Détection & Journalisation (`detection-logging`)** : logs centralisés, alertes, détection d'anomalies.
10. **Sauvegarde & Reprise (`sauvegarde-reprise`)** : sauvegardes, RTO/RPO, continuité d'activité.
11. **Réponse aux incidents (`reponse-incidents`)** : confinement, communication, procédures de violation.
12. **DevSecOps (`devsecops`)** : contrôles de sécurité dans le CI/CD, développement sécurisé.
13. **Gouvernance & Risques (`gouvernance`)** : politiques, registre des risques, gestion des fournisseurs.
14. **Conformité juridique (`conformite`)** : RGPD, consentement, cookies, lois de protection des données.
15. **Détection avancée (`detection-avancee`)** : threat hunting niveau SOC, détection entreprise.

---

## 🛠️ Stack technique

- **Framework** : React 18 avec TypeScript
- **Bundler & outillage** : Vite
- **Style** : Tailwind CSS
- **Icônes** : Lucide React

---

## 🚀 Démarrage

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

### Installation & exécution locale

```bash
# 1. Cloner le dépôt
git clone https://github.com/HE11032006/SecureList.git
cd SecureList

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur de développement
npm run dev

# 4. Build de production
npm run build
```

---

## ☁️ Déploiement

### Déployer sur Vercel

1. Poussez votre dépôt sur GitHub / GitLab.
2. Allez sur [Vercel](https://vercel.com) et cliquez sur **"Add New" > "Project"**.
3. Importez votre dépôt `SecureList`.
4. Le preset de framework détectera automatiquement **Vite**.
5. Cliquez sur **Deploy**.

Le dépôt inclut un `vercel.json` configuré avec des règles de réécriture SPA pour que la navigation par URL directe et le rechargement de page fonctionnent correctement.

---

## 🤝 Contribuer

Les contributions sont les bienvenues ! Si vous voulez ajouter ou améliorer des checklists en anglais ou en français :

1. Forkez le projet.
2. Créez votre branche de fonctionnalité (`git checkout -b feature/nouvelle-checklist`).
3. Ajoutez ou modifiez les checklists dans `src/data/en/` et `src/data/fr/`.
4. Testez le build : `npm run build`.
5. Commitez vos changements et ouvrez une Pull Request.

---

## 📄 Licence

Distribué sous licence **MIT**. Voir [`LICENSE`](LICENSE) pour plus d'informations.
