import type { Checklist } from "../../types";

export const conformiteChecklists: Checklist[] = [
  {
    slug: "data-collection-purpose",
    title: "Data Collection & Purpose",
    category: "conformite",
    icon: "ClipboardList",
    summary:
      "Before collecting any personal data, you must know what you collect, why, and whether you actually need it. Data minimization is a legal requirement in most frameworks   and good engineering practice.",
    items: [
      { group: "Before you start", title: "This is orientation, not legal advice", description: "Digital compliance obligations differ by country. Use this checklist to structure your audit, then verify specific requirements with a lawyer." },
      { group: "Data inventory", title: "Personal data inventory complete", description: "List exactly what personal data you collect: name, email, location, payment details, behavioral data, device data." },
      { group: "Data inventory", title: "Data flows documented", description: "Map how data enters your system, where it's stored, who accesses it, and where it exits." },
      { group: "Purpose limitation", title: "Purpose defined for each data type", description: "Define why each piece of data is collected and avoid reusing it for an unrelated purpose without informing users." },
      { group: "Purpose limitation", title: "Data minimization applied", description: "Collect only what you need   if you don't use it, don't collect it." },
      { group: "Retention", title: "Retention period defined per data category", description: "Set and document how long each category of data is kept, and delete or anonymize it once that period ends." },
    ],
    related: ["conformite/legal-basis-transparency", "gouvernance/asset-data-classification"],
  },
  {
    slug: "legal-basis-transparency",
    title: "Legal Basis & Transparency",
    category: "conformite",
    icon: "Scale",
    summary:
      "Every processing activity needs a legal basis. Your privacy notice must explain what you collect, why, and how   in clear language, before or at the point of collection.",
    items: [
      { group: "Legal basis", title: "Legal basis identified per processing activity", description: "Determine on what basis you process each type of data (consent, contract, legal obligation, legitimate interest)." },
      { group: "Legal basis", title: "Legitimate interest assessment if applicable", description: "If relying on legitimate interest, document the balancing test showing your interest doesn't override user rights." },
      { group: "Transparency", title: "Privacy notice accessible", description: "Publish a privacy policy explaining what you collect, why, and how   in clear language, before or at collection." },
      { group: "Transparency", title: "Privacy notice kept up to date", description: "Update the privacy notice when you change data practices and notify users of material changes." },
      { group: "Transparency", title: "Layered notice for mobile", description: "Provide a concise summary at collection with a link to the full privacy policy." },
      { group: "Consent", title: "Opt-in consent mechanism", description: "Where consent is the legal basis, collect it through a clear, unambiguous, opt-in action   not a pre-checked box." },
    ],
    related: ["conformite/data-collection-purpose", "conformite/user-rights-gdpr"],
  },
  {
    slug: "user-rights-gdpr",
    title: "User Rights (GDPR & equivalents)",
    category: "conformite",
    icon: "UserCheck",
    summary:
      "Data protection laws grant users rights over their personal data: access, correction, deletion, portability. Your product must provide mechanisms to exercise these rights.",
    items: [
      { group: "Access & correction", title: "Data access mechanism", description: "Provide a way for users to view the personal data you hold about them." },
      { group: "Access & correction", title: "Data rectification mechanism", description: "Allow users to correct inaccurate personal data." },
      { group: "Erasure", title: "Right to erasure supported", description: "Provide a process for users to request deletion of their account and associated data." },
      { group: "Erasure", title: "Deletion cascades to subprocessors", description: "Ensure deletion requests propagate to third-party processors who hold the user's data." },
      { group: "Portability", title: "Data export in machine-readable format", description: "Where applicable, allow users to export their data in JSON, CSV, or another common format." },
      { group: "Objection & restriction", title: "Processing objection supported", description: "Allow users to object to processing based on legitimate interest and restrict processing while disputes are resolved." },
      { group: "Response SLA", title: "Rights requests answered within legal deadline", description: "Respond to user rights requests within the timeframe required by applicable law (typically 30 days under GDPR)." },
    ],
    related: ["conformite/legal-basis-transparency", "conformite/cookies-tracking-consent"],
  },
  {
    slug: "cookies-tracking-consent",
    title: "Cookies & Tracking Consent",
    category: "conformite",
    icon: "Cookie",
    summary:
      "Non-essential cookies and trackers require opt-in consent in most jurisdictions. Inventory every tracker, categorize by purpose, and implement a consent mechanism that is as easy to withdraw as to give.",
    items: [
      { group: "Inventory", title: "Cookie & tracker inventory complete", description: "List every cookie and tracker in use (analytics, advertising, session) and its purpose." },
      { group: "Inventory", title: "Third-party trackers identified", description: "Document which third parties set cookies or collect data through your site (Google Analytics, Meta Pixel, etc.)." },
      { group: "Consent", title: "Opt-in before non-essential cookies", description: "Obtain opt-in consent before loading non-essential cookies or trackers." },
      { group: "Consent", title: "Granular consent options", description: "Allow users to accept/reject by category (analytics, marketing, functional)   not just all-or-nothing." },
      { group: "Consent", title: "Withdrawal as easy as giving consent", description: "Provide a persistent way to change cookie preferences (footer link, settings page)." },
      { group: "Consent", title: "Consent records maintained", description: "Log when consent was given, what was consented to, and when it was withdrawn." },
    ],
    related: ["conformite/legal-basis-transparency", "conformite/legal-documents-breach"],
  },
  {
    slug: "legal-documents-breach",
    title: "Legal Documents & Breach Procedure",
    category: "conformite",
    icon: "FileSignature",
    summary:
      "Terms of Service, Privacy Policy, and a data breach procedure are table stakes for any product handling personal data. Make them accessible and keep them current.",
    items: [
      { group: "Legal documents", title: "Terms of Service published", description: "Publish Terms of Service covering acceptable use, liability, and dispute resolution." },
      { group: "Legal documents", title: "Privacy Policy published and accessible", description: "Make your Privacy Policy easy to find from every page and written in a language your users understand." },
      { group: "Legal documents", title: "Cookie Policy published", description: "Publish a dedicated cookie policy listing all cookies, their purpose, duration, and provider." },
      { group: "Special protections", title: "Minor protection rules applied", description: "If your service may be used by minors, apply stricter consent and data-minimization rules." },
      { group: "Breach procedure", title: "Data breach procedure documented", description: "Have a documented plan for detecting, assessing, and notifying a data breach." },
      { group: "Breach procedure", title: "Breach notification timelines known", description: "Know the maximum time allowed to notify authorities and users in each jurisdiction where you operate." },
      { group: "Cross-border transfers", title: "International transfer safeguards documented", description: "Identify cross-border data transfers and document the legal safeguards in place (SCCs, adequacy decisions, etc.)." },
    ],
    related: ["conformite/user-rights-gdpr", "reponse-incidents/breach-notification-communication"],
  },
];
