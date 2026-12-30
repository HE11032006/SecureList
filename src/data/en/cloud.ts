import type { Checklist } from "../../types";

export const cloudChecklists: Checklist[] = [
  {
    slug: "cloud-iam",
    title: "Cloud IAM",
    category: "cloud",
    icon: "UserCog",
    summary:
      "Cloud identity is the front door to your infrastructure. Least-privilege IAM policies, MFA, and no standing root credentials are non-negotiable before handling production data.",
    items: [
      { group: "Least privilege", title: "Scoped IAM policies", description: "Grant cloud roles only the permissions they need   avoid wildcard (*) permissions.", tip: "It's normal to be broader during early development; tighten policies before handling real user data." },
      { group: "Least privilege", title: "Regular permission audits", description: "Review IAM policies quarterly and remove unused permissions." },
      { group: "Human access", title: "MFA on all console accounts", description: "Require multi-factor authentication for every human account with console or API access." },
      { group: "Human access", title: "No long-lived root credentials", description: "Avoid using root/owner account keys for daily operations   create scoped accounts instead." },
      { group: "Service accounts", title: "Service roles scoped per workload", description: "Each service (API, worker, cron) gets its own IAM role with minimal permissions." },
      { group: "Service accounts", title: "Cross-account access reviewed", description: "Audit and minimize cross-account trust relationships and assume-role policies." },
    ],
    related: ["identite-acces/identity-lifecycle", "cloud/cloud-secrets-management"],
  },
  {
    slug: "cloud-secrets-management",
    title: "Cloud Secrets Management",
    category: "cloud",
    icon: "Lock",
    summary:
      "Production secrets belong in a managed secrets service   not in environment variables checked into git, not in plain config files on servers.",
    items: [
      { group: "Secrets storage", title: "Managed secrets service in use", description: "Use AWS Secrets Manager, Azure Key Vault, GCP Secret Manager, or HashiCorp Vault for production secrets." },
      { group: "Secrets storage", title: "No secrets in source control", description: "Scan repositories for accidentally committed credentials and revoke any that leak." },
      { group: "Rotation", title: "Automated secret rotation", description: "Rotate API keys and database credentials periodically   at least every 90 days." },
      { group: "Rotation", title: "Immediate rotation on exposure", description: "Have a documented procedure to rotate all secrets within hours of a suspected leak." },
      { group: "Access control", title: "Secrets access logged", description: "Audit who retrieves secrets and alert on unusual access patterns." },
      { group: "Access control", title: "Least-privilege secret access", description: "Each service should only access the secrets it needs   not the entire vault." },
    ],
    related: ["cloud/cloud-iam", "securite-api/api-secrets-config"],
  },
  {
    slug: "cloud-storage-exposure",
    title: "Cloud Storage & Data Exposure",
    category: "cloud",
    icon: "Server",
    summary:
      "Public S3 buckets and unencrypted databases are responsible for some of the largest data breaches. Verify storage is private and encrypted by default.",
    items: [
      { group: "Storage access", title: "No public storage by default", description: "Verify storage buckets (S3, Blob Storage, Cloud Storage) are private unless intentionally public." },
      { group: "Storage access", title: "Public access block enabled", description: "Enable account-level public access blocks to prevent accidental public exposure." },
      { group: "Encryption", title: "Encryption at rest enabled", description: "Turn on encryption at rest for databases, disks, and object storage." },
      { group: "Encryption", title: "Customer-managed keys for sensitive data", description: "Use customer-managed encryption keys (CMK) for databases containing PII or payment data." },
      { group: "Network", title: "Databases not publicly accessible", description: "Database instances should be in private subnets with no public IP." },
      { group: "Network", title: "VPC/VNet segmentation", description: "Segment cloud networks so production, staging, and management are isolated." },
    ],
    related: ["cloud/cloud-iam", "conteneurs-k8s/kubernetes-security"],
  },
  {
    slug: "cloud-threat-detection",
    title: "Cloud Threat Detection & Drift",
    category: "cloud",
    icon: "Cloud",
    summary:
      "Cloud environments change constantly. Configuration drift detection and managed threat detection services catch misconfigurations and suspicious activity before they become breaches.",
    items: [
      { group: "Drift detection", title: "Configuration monitoring enabled", description: "Use AWS Config, Azure Policy, or GCP Organization Policy to catch unexpected resource changes." },
      { group: "Drift detection", title: "Alerts on policy violations", description: "Notify the team when a resource violates security policies (public bucket, open security group)." },
      { group: "Threat detection", title: "Managed detection service enabled", description: "Enable GuardDuty, Microsoft Defender for Cloud, or Security Command Center.", tip: "Worth turning on even for small teams   it's usually a low-effort toggle, not a build project." },
      { group: "Threat detection", title: "Findings reviewed regularly", description: "Assign someone to triage cloud security findings weekly." },
      { group: "Logging", title: "CloudTrail / Activity Log enabled", description: "Enable audit logging for all API calls and administrative actions in your cloud account." },
      { group: "Logging", title: "Log integrity protected", description: "Store audit logs in a separate account or with write-once permissions to prevent tampering." },
    ],
    related: ["cloud/cloud-storage-exposure", "detection-logging/centralized-logging"],
  },
];
