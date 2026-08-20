import type { Checklist } from "../types";

export const sauvegardeRepriseChecklists: Checklist[] = [
  {
    slug: "backup-strategy",
    title: "Backup Strategy",
    category: "sauvegarde-reprise",
    icon: "HardDrive",
    summary:
      "Backups you haven't tested restoring are not backups — they're wishful thinking. Schedule regular backups, store them separately from production, and verify restoration works.",
    items: [
      { group: "Backup scope", title: "Database backed up regularly", description: "Schedule automated daily backups of all production databases." },
      { group: "Backup scope", title: "Critical files and configs backed up", description: "Include application configs, infrastructure-as-code, and encryption keys in backup scope." },
      { group: "Backup storage", title: "Backups stored off-production", description: "Store backups in a separate account, region, or physical location from production." },
      { group: "Backup storage", title: "Immutable backup copy", description: "Keep at least one backup copy that a compromised admin account cannot reach or encrypt.", tip: "Critical for ransomware defense — see Advanced Detection for details." },
      { group: "Backup testing", title: "Restoration tested quarterly", description: "Actually restore from backup at least once per quarter — not just verify the backup job ran." },
      { group: "Backup testing", title: "Restoration time measured", description: "Document how long a full restoration takes and compare against your RTO target." },
      { group: "Encryption", title: "Backups encrypted at rest", description: "Encrypt backup files at rest with keys separate from the backup storage." },
    ],
    related: ["sauvegarde-reprise/disaster-recovery-bcp", "detection-avancee/ransomware-impact-detection"],
  },
  {
    slug: "disaster-recovery-bcp",
    title: "Disaster Recovery & BCP",
    category: "sauvegarde-reprise",
    icon: "RotateCcw",
    summary:
      "When production goes down — ransomware, cloud outage, or human error — a documented recovery plan with defined RTO and RPO targets determines how fast you get back online.",
    items: [
      { group: "Planning", title: "Disaster recovery plan documented", description: "Document step-by-step recovery procedures for each critical system." },
      { group: "Planning", title: "RTO and RPO defined", description: "Set Recovery Time Objective (how fast to restore) and Recovery Point Objective (max acceptable data loss)." },
      { group: "Planning", title: "Business continuity plan exists", description: "Document how critical operations continue during and after a major incident." },
      { group: "Testing", title: "DR drill performed annually", description: "Run a full disaster recovery exercise at least once a year — simulate a real outage." },
      { group: "Testing", title: "Drill results documented and improved", description: "Record what worked, what failed, and update the plan after each drill." },
      { group: "Redundancy", title: "Multi-region or multi-AZ deployment", description: "Run production across multiple availability zones or regions for infrastructure resilience." },
      { group: "Redundancy", title: "Failover tested", description: "Verify automatic failover works for databases, load balancers, and DNS." },
    ],
    related: ["sauvegarde-reprise/backup-strategy", "reponse-incidents/incident-response-plan"],
  },
];
