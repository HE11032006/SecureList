import type { Checklist } from "../types";

export const reponseIncidentsChecklists: Checklist[] = [
  {
    slug: "incident-response-plan",
    title: "Incident Response Plan",
    category: "reponse-incidents",
    icon: "AlertTriangle",
    summary:
      "When a security incident happens, panic is the default. A documented response plan — who to call, how to contain, what to preserve — turns chaos into a structured response.",
    items: [
      { group: "Preparation", title: "Incident response procedure documented", description: "Document the steps to take when a security incident is detected: identify, contain, eradicate, recover." },
      { group: "Preparation", title: "Incident response team identified", description: "Name the people responsible for security incidents, with primary and backup contacts." },
      { group: "Preparation", title: "Contact list maintained", description: "Keep an up-to-date list of contacts: security team, legal counsel, hosting provider, law enforcement." },
      { group: "Detection & triage", title: "Incident classification criteria", description: "Define severity levels (P1–P4) with clear criteria so the team responds proportionately." },
      { group: "Detection & triage", title: "Evidence preservation procedure", description: "Document how to preserve logs, disk images, and network captures without contaminating evidence." },
      { group: "Containment", title: "Isolation procedures defined", description: "Know how to isolate a compromised server, account, or network segment without destroying evidence." },
      { group: "Containment", title: "Kill switch for compromised accounts", description: "Have a fast procedure to disable compromised user accounts, API keys, and service credentials." },
      { group: "Post-incident", title: "Post-mortem process defined", description: "After every incident, conduct a blameless post-mortem and update controls to prevent recurrence." },
    ],
    related: ["reponse-incidents/breach-notification-communication", "detection-logging/security-monitoring-alerts"],
  },
  {
    slug: "breach-notification-communication",
    title: "Breach Notification & Communication",
    category: "reponse-incidents",
    icon: "Megaphone",
    summary:
      "Data breach notification laws vary by country, but nearly every framework requires timely notification to users and authorities. Plan your communication before you need it.",
    items: [
      { group: "Legal obligations", title: "Applicable breach notification laws identified", description: "Identify which breach notification requirements apply based on where your users are located (GDPR 72h, state laws, sector rules)." },
      { group: "Legal obligations", title: "Notification timelines documented", description: "Document the maximum time allowed to notify authorities and affected users in each jurisdiction." },
      { group: "Communication plan", title: "Internal escalation path defined", description: "Define who decides to declare an incident, who notifies leadership, and who engages legal counsel." },
      { group: "Communication plan", title: "User notification template prepared", description: "Draft a breach notification template in advance — what happened, what data was affected, what users should do." },
      { group: "Communication plan", title: "Authority notification procedure", description: "Know which data protection authority to contact and how (CNIL, ICO, etc.) before an incident occurs." },
      { group: "External communication", title: "PR/communications plan for breaches", description: "Prepare holding statements and designate a spokesperson for media inquiries." },
      { group: "External communication", title: "Customer/partner notification process", description: "Define how and when to notify enterprise customers, partners, and subprocessors." },
    ],
    related: ["reponse-incidents/incident-response-plan", "conformite/legal-documents-breach"],
  },
];
