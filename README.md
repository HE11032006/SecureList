# SecureList 🛡️

**English** | [Français](README.fr.md)

🔗 **Live site**: [secure-list.vercel.app](https://secure-list.vercel.app/#/)

SecureList is an open-source, bilingual (English & French) interactive cybersecurity and legal compliance checklist platform. Designed for developers, founders, and security practitioners, it provides structured, actionable audit workflows to verify legal standards (GDPR, cookie policies) and security hardening (OWASP Top 10, NIST CSF 2.0, ISO 27001, CIS Controls) before shipping to production.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Bilingual: EN / FR](https://img.shields.io/badge/Language-EN%20%2F%20FR-emerald.svg)](src/i18n/)
[![Built with Vite](https://img.shields.io/badge/Built%20with-Vite-purple.svg)](https://vitejs.dev/)

---

## ✨ Features

- 🌐 **100% Bilingual**: Instant language toggle between English and French across all checklists and UI.
- 🏷️ **Framework & Standard Tags**: Filter checklists by **OWASP Top 10**, **GDPR / RGPD**, **NIST CSF 2.0**, **ISO 27001**, and **CIS Controls**.
- 📋 **15 Comprehensive Categories**: From Identity & Access to Cloud Security, DevSecOps, IoT, and Advanced Detection.
- 💾 **Local Progress Persistence**: Check off requirements in real-time with instant browser persistence (no account or backend required).
- 📋 **One-Click Plaintext Export**: Export audit checklists and progress directly to your clipboard for pull requests, issue trackers, or documentation.

---

## 🗂️ Supported Categories (15)

1. **Identity & Access (`identite-acces`)**: Authentication, MFA, sessions, and access lifecycle.
2. **Web Application Security (`securite-web`)**: Injection prevention, XSS, CSRF, and security headers.
3. **API Security (`securite-api`)**: Endpoint authentication, rate limiting, and secrets.
4. **Mobile Security (`securite-mobile`)**: Native app hardening for iOS and Android.
5. **Desktop Security (`securite-desktop`)**: Endpoint hardening for workstations and laptops.
6. **Cloud Security (`cloud`)**: IAM, secrets, storage, and cloud-native controls.
7. **Containers & Kubernetes (`conteneurs-k8s`)**: Image hygiene, pod security, and cluster RBAC.
8. **IoT & Firmware (`iot-firmware`)**: Connected devices, OTA updates, and hardware trust.
9. **Detection & Logging (`detection-logging`)**: Centralized logs, alerting, and anomaly detection.
10. **Backup & Recovery (`sauvegarde-reprise`)**: Backups, RTO/RPO, and business continuity.
11. **Incident Response (`reponse-incidents`)**: Containment, communication, and breach procedures.
12. **DevSecOps (`devsecops`)**: Security gates in CI/CD and secure development.
13. **Governance & Risk (`gouvernance`)**: Policies, risk registers, and vendor management.
14. **Legal Compliance (`conformite`)**: GDPR, consent, cookies, and data protection laws.
15. **Advanced Detection (`detection-avancee`)**: SOC-level threat hunting and enterprise detection.

---

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Bundler & Tooling**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

---

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation & Local Run

```bash
# 1. Clone the repository
git clone https://github.com/HE11032006/SecureList.git
cd SecureList

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Build for production
npm run build
```

---

## ☁️ Deployment

### Deploy on Vercel

1. Push your repository to GitHub / GitLab.
2. Go to [Vercel](https://vercel.com) and click **"Add New" > "Project"**.
3. Import your `securelist` repository.
4. Framework Preset will automatically detect **Vite**.
5. Click **Deploy**.

The repository includes a `vercel.json` configured with SPA routing rewrites to ensure direct URL navigation and page reloads work seamlessly.

---

## 🤝 Contributing

Contributions are welcome! If you want to add or improve checklists in English or French:

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/new-checklist`).
3. Add or modify checklists in `src/data/en/` and `src/data/fr/`.
4. Test the build: `npm run build`.
5. Commit your changes and open a Pull Request.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.
