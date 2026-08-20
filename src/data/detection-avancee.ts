import type { Checklist } from "../types";

export const detectionAvanceeChecklists: Checklist[] = [
  {
    slug: "siem-detection-infrastructure",
    title: "SIEM & Detection Infrastructure",
    category: "detection-avancee",
    icon: "Radar",
    summary:
      "SOC-level detection requires centralized log collection in a SIEM or equivalent platform. This tier assumes a dedicated security function — get the foundational checklists solid first.",
    items: [
      { group: "Before you start", title: "Foundational controls first", description: "The items below assume someone owns detection full-time, or you use a managed MDR provider. Solidify Identity, Web Security, and Governance checklists before investing here." },
      { group: "SIEM", title: "Centralized log collection (SIEM)", description: "Collect and centralize logs from all systems into a single, searchable platform." },
      { group: "SIEM", title: "Log sources onboarded", description: "Ingest logs from firewalls, endpoints, cloud services, identity providers, and applications." },
      { group: "SIEM", title: "Tamper-resistant log retention", description: "Define a retention period and ensure logs can't be modified or deleted by a compromised account." },
      { group: "Privileged monitoring", title: "Admin action monitoring", description: "Log and review every action taken by administrator accounts." },
      { group: "Privileged monitoring", title: "Alerts on suspicious permission changes", description: "Alert when admin roles are granted, service accounts are created, or ACLs are modified." },
    ],
    related: ["detection-logging/centralized-logging", "detection-avancee/privilege-escalation-detection"],
  },
  {
    slug: "privilege-escalation-detection",
    title: "Privilege Escalation Detection",
    category: "detection-avancee",
    icon: "ShieldAlert",
    summary:
      "Attackers who gain initial access almost always attempt to escalate privileges. Detect elevation attempts, patch known escalation CVEs, and restrict standing admin rights.",
    items: [
      { group: "Detection", title: "Elevation attempt alerts", description: "Alert on unusual sudo, runas, or similar privilege-elevation activity outside normal patterns." },
      { group: "Detection", title: "New admin account alerts", description: "Alert immediately when a new administrator account is created or added to privileged groups." },
      { group: "Prevention", title: "Known escalation CVEs patched", description: "Track and patch publicly known privilege-escalation CVEs affecting your stack." },
      { group: "Prevention", title: "Standing admin rights minimized", description: "Limit elevated commands to what's strictly necessary — use just-in-time access where possible." },
      { group: "Prevention", title: "Admin sessions time-limited", description: "Privileged access sessions should expire automatically after a defined duration." },
    ],
    related: ["detection-avancee/siem-detection-infrastructure", "detection-avancee/lateral-movement-detection"],
  },
  {
    slug: "lateral-movement-detection",
    title: "Lateral Movement Detection",
    category: "detection-avancee",
    icon: "Activity",
    summary:
      "Once inside, attackers move laterally to reach high-value targets. Network segmentation, internal scanning detection, and anomalous connection monitoring are key defenses.",
    items: [
      { group: "Reconnaissance detection", title: "Internal scanning alerts", description: "Alert on port scans or ping sweeps originating from inside your network." },
      { group: "Reconnaissance detection", title: "Directory reconnaissance detection", description: "Watch for tools like BloodHound or unusual bulk queries against your identity directory." },
      { group: "Movement detection", title: "Anomalous internal connection alerts", description: "Alert on RDP, SMB, WinRM, or SSH connections between machines outside normal patterns." },
      { group: "Movement detection", title: "Unusual authentication patterns", description: "Detect logins from a user account on a machine they've never accessed before." },
      { group: "Network segmentation", title: "Network segmented by sensitivity", description: "Segment the network so a compromised machine can't freely reach everything else." },
      { group: "Network segmentation", title: "East-west traffic monitored", description: "Monitor traffic between internal segments, not just north-south (inbound/outbound)." },
    ],
    related: ["detection-avancee/privilege-escalation-detection", "detection-avancee/data-exfiltration-detection"],
  },
  {
    slug: "data-exfiltration-detection",
    title: "Data Exfiltration Detection",
    category: "detection-avancee",
    icon: "Upload",
    summary:
      "Data theft often happens slowly and quietly. Monitor access to sensitive files, bulk transfers, DNS tunneling, and outbound connections to catch exfiltration before it's complete.",
    items: [
      { group: "Sensitive data access", title: "Unusual file access alerts", description: "Alert on reads of sensitive files or database tables outside normal application flows." },
      { group: "Sensitive data access", title: "Bulk query detection", description: "Flag unusually large database queries or exports that exceed normal usage patterns." },
      { group: "Transfer detection", title: "Bulk data transfer alerts", description: "Flag unusually large data transfers to external destinations, USB devices, or personal cloud storage." },
      { group: "Transfer detection", title: "DNS tunneling detection", description: "Watch for abnormally long or frequent DNS queries — a common covert exfiltration channel." },
      { group: "C&C detection", title: "Outbound connection monitoring", description: "Monitor and restrict outbound connections, flagging traffic to known-malicious or newly registered domains." },
      { group: "C&C detection", title: "Tunneling tool detection", description: "Watch for unexpected SSH port forwarding, VPN, or proxy configurations that bypass network controls." },
    ],
    related: ["detection-avancee/lateral-movement-detection", "detection-avancee/ransomware-impact-detection"],
  },
  {
    slug: "ransomware-impact-detection",
    title: "Ransomware & Impact Detection",
    category: "detection-avancee",
    icon: "AlertTriangle",
    summary:
      "Ransomware moves fast — detection and response must be near real-time. Monitor for mass file encryption, shadow copy deletion, and maintain immutable backups as your last line of defense.",
    items: [
      { group: "Ransomware detection", title: "Mass file encryption detection", description: "Detect mass file renaming or encryption patterns in near real time and isolate affected hosts automatically." },
      { group: "Ransomware detection", title: "Shadow copy deletion alerts", description: "Alert on bulk deletion of file history or shadow copies — a common pre-ransomware step." },
      { group: "Ransomware detection", title: "Ransom note file detection", description: "Alert on creation of known ransom note filenames or patterns." },
      { group: "Backup defense", title: "Immutable offline backups maintained", description: "Keep at least one backup copy that a compromised admin account cannot reach or encrypt." },
      { group: "Backup defense", title: "Backup access segregated", description: "Backup systems should use separate credentials and network paths from production." },
      { group: "Response automation", title: "Automated host isolation on detection", description: "Configure automatic network isolation for hosts exhibiting ransomware behavior." },
    ],
    related: ["sauvegarde-reprise/backup-strategy", "reponse-incidents/incident-response-plan"],
  },
];
