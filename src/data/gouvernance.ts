import type { Checklist } from "../types";

export const gouvernanceChecklists: Checklist[] = [
  {
    slug: "security-governance",
    title: "Security Governance",
    category: "gouvernance",
    icon: "Building2",
    summary:
      "Security is an organizational discipline, not just a technical one. Document ownership, policies, and review cadences — structured around the NIST Cybersecurity Framework 2.0 Govern function.",
    items: [
      { group: "Ownership", title: "Security owner designated", description: "Document who is responsible for security decisions — even if it's the CTO wearing multiple hats." },
      { group: "Ownership", title: "Security policy documented", description: "Write a security policy covering acceptable use, data handling, and incident reporting." },
      { group: "Ownership", title: "Policy communicated to team", description: "Ensure every employee has read and acknowledged the security policy." },
      { group: "Review cadence", title: "Periodic control review scheduled", description: "Review security controls, access rights, and policies quarterly or annually." },
      { group: "Review cadence", title: "Review findings tracked", description: "Document review findings and track remediation — don't just checkbox the review." },
      { group: "Compliance mapping", title: "Applicable regulations identified", description: "Identify which regulations apply to your product (GDPR, PCI DSS, HIPAA, SOC 2).", tip: "See Legal Compliance for the data-protection side in detail." },
    ],
    related: ["gouvernance/risk-assessment", "gouvernance/vendor-third-party-risk"],
  },
  {
    slug: "risk-assessment",
    title: "Risk Assessment",
    category: "gouvernance",
    icon: "AlertCircle",
    summary:
      "You can't protect everything equally. Identify your most valuable assets, rank threats by likelihood and impact, and focus mitigation efforts where they matter most.",
    items: [
      { group: "Asset inventory", title: "Systems inventory maintained", description: "Maintain an up-to-date list of systems, servers, domains, and third-party services in use." },
      { group: "Asset inventory", title: "Data classification scheme", description: "Categorize data by sensitivity (public, internal, confidential, restricted) to apply proportionate controls." },
      { group: "Threat assessment", title: "Top threats identified", description: "Identify the main threats to your systems and data based on your industry and threat landscape." },
      { group: "Threat assessment", title: "Risk register maintained", description: "Document identified risks with likelihood, impact, owner, and mitigation status." },
      { group: "Prioritization", title: "High-risk items have mitigation plans", description: "Every high and critical risk has a documented mitigation plan with a timeline." },
      { group: "Prioritization", title: "Risk acceptance documented", description: "When a risk is accepted (not mitigated), document who accepted it and why." },
    ],
    related: ["gouvernance/security-governance", "gouvernance/asset-data-classification"],
  },
  {
    slug: "vendor-third-party-risk",
    title: "Vendor & Third-Party Risk",
    category: "gouvernance",
    icon: "Handshake",
    summary:
      "Your security is only as strong as your weakest vendor. Assess subprocessors who process your data before onboarding them, and review them periodically.",
    items: [
      { group: "Vendor assessment", title: "Security questionnaire for vendors", description: "Send a security questionnaire (SIG Lite, CAIQ, or custom) to vendors before onboarding." },
      { group: "Vendor assessment", title: "SOC 2 / ISO 27001 reports reviewed", description: "Request and review compliance reports from vendors handling sensitive data." },
      { group: "Vendor assessment", title: "Data processing agreement signed", description: "Sign a DPA (Data Processing Agreement) with every vendor that processes personal data." },
      { group: "Ongoing monitoring", title: "Vendor access reviewed periodically", description: "Review what data each vendor accesses and whether they still need it." },
      { group: "Ongoing monitoring", title: "Vendor breach notification clause", description: "Ensure contracts require vendors to notify you of breaches affecting your data within a defined timeframe." },
      { group: "Offboarding", title: "Vendor offboarding procedure", description: "When ending a vendor relationship, ensure data is returned or deleted and access is revoked." },
    ],
    related: ["gouvernance/security-governance", "conformite/data-collection-purpose"],
  },
  {
    slug: "asset-data-classification",
    title: "Asset & Data Classification",
    category: "gouvernance",
    icon: "FileBox",
    summary:
      "Not all data is equal. Classification drives which controls apply — encryption for confidential data, public access controls for internal docs, and strict handling for restricted/PII data.",
    items: [
      { group: "Data classification", title: "Classification levels defined", description: "Define at least four levels: Public, Internal, Confidential, Restricted — with clear criteria for each." },
      { group: "Data classification", title: "Data mapped to classification levels", description: "Document which data types (emails, payment info, health records) fall into each level." },
      { group: "Handling rules", title: "Handling rules per classification", description: "Define how each classification level must be stored, transmitted, shared, and destroyed." },
      { group: "Handling rules", title: "Labeling in practice", description: "Apply classification labels in document management, ticket systems, and communication tools." },
      { group: "Asset management", title: "Hardware asset register", description: "Track all company devices (laptops, phones, servers) with owner, location, and encryption status." },
      { group: "Asset management", title: "Software asset inventory", description: "Maintain a list of all software in use, including SaaS subscriptions and their data access." },
    ],
    related: ["gouvernance/risk-assessment", "conformite/data-collection-purpose"],
  },
];
