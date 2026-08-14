# SecureList

SecureList is an open-source, interactive compliance and security checklist platform designed for software engineers, product managers, and founders. It provides structured, actionable audit workflows to verify legal standards (GDPR, cookie policies, terms of service) and security hardening (HTTPS, SQL injection prevention, 2FA, session policies) prior to production launch.

---

## The Problem

Launching modern software products involves strict legal regulations and continuous security threats:

1. **Regulatory Non-Compliance Risk**: Many teams overlook essential legal requirements such as explicit cookie consent banners, privacy policies aligned with GDPR/CCPA, and terms of service, exposing organizations to severe financial penalties and legal liability.
2. **Security Blind Spots**: Basic security vulnerabilities (unhashed passwords, missing HTTPS, unauthenticated API endpoints, weak session management) frequently slip into production environments due to the absence of a standardized pre-launch verification workflow.
3. **Fragmented Resources**: Developers often have to search across disparate government websites, security guidelines, and legal articles to identify requirements relevant to their specific product type (website, web application, or mobile app).

---

## The Solution

SecureList addresses these challenges by offering a centralized, intuitive directory of domain-specific checklists:

- **Targeted Categories**: Dedicated verification lists covering Websites, Web Apps, Mobile Applications, Design Systems, and Critical User Flows.
- **Interactive Auditing**: Local progress persistence that allows developers to mark off items dynamically during code reviews and pre-release audits.
- **Actionable Guidance**: Every checklist item provides concrete implementation context rather than vague high-level concepts.
- **Export and Tool Integration**: Ability to copy audit results directly to clipboard as structured plain text or import them into issue trackers (Notion, GitHub, Linear, Slack, Trello).

---

## Supported Categories

- **Website**: Mentions legales, Privacy policy (GDPR/CCPA), Cookie consent manager, Terms of service, Right to erasure workflows.
- **Web App**: HTTPS and SSL/TLS configuration, SQL injection and XSS defenses, Two-factor authentication (2FA), Session management, Strong password validation.
- **Mobile App**: Native permissions, secure local storage, biometric authentication, secure network communication, push notification opt-in rules.
- **Design System**: Accessibility standards (WCAG 2.1), color contrast ratios, focus rings, screen reader labels, keyboard navigation.
- **Flows**: Authentication and password reset, payment and checkout security, account deletion protocols, file upload validation.

---

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Bundler & Tooling**: Vite
- **Styling**: Tailwind CSS
- **Component Primitives**: Radix UI
- **Animations**: Framer Motion
- **Icons**: Lucide React

---

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/securelist.git
   cd securelist
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

---

## Contributing

Contributions are welcome and encouraged. SecureList relies on community feedback and contributions from security specialists and legal practitioners to maintain up-to-date checklists.

### How to Add or Update a Checklist

1. Fork the repository.
2. Create a new branch:
   ```bash
   git checkout -b feature/add-new-checklist
   ```
3. Locate the appropriate category file in `src/data/` (e.g., `src/data/webApp.ts`, `src/data/website.ts`, `src/data/mobile.ts`).
4. Add your checklist following the TypeScript schema:
   ```typescript
   {
     slug: "your-checklist-slug",
     title: "Checklist Title",
     category: "web-app",
     icon: "Shield",
     summary: "A concise summary describing the purpose of this audit.",
     items: [
       {
         title: "Requirement Title",
         description: "Detailed guidance on how to verify and fulfill this requirement.",
         group: "Security"
       }
     ]
   }
   ```
5. Run tests and verify the build passes:
   ```bash
   npm run build
   ```
6. Commit your changes and open a Pull Request against the `main` branch with a clear description of the new checklist.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for full details.
