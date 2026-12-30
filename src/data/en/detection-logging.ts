import type { Checklist } from "../../types";

export const detectionLoggingChecklists: Checklist[] = [
  {
    slug: "centralized-logging",
    title: "Centralized Logging",
    category: "detection-logging",
    icon: "ScrollText",
    summary:
      "Logs scattered across servers are useless during an incident. Centralize authentication events, permission changes, and errors   without capturing passwords or tokens.",
    items: [
      { group: "Log collection", title: "Centralized log platform", description: "Aggregate logs from all applications, servers, and cloud services into a single searchable platform." },
      { group: "Log collection", title: "Structured logging format", description: "Use JSON or structured log formats for machine-parseable events (not unstructured text)." },
      { group: "What to log", title: "Authentication events logged", description: "Log login attempts (success and failure), MFA events, and session creation/destruction." },
      { group: "What to log", title: "Authorization changes logged", description: "Log role assignments, permission changes, and admin actions with the actor's identity." },
      { group: "What to log", title: "No secrets in logs", description: "Never log passwords, tokens, API keys, or full credit card numbers." },
      { group: "Retention", title: "Retention period defined", description: "Define how long logs are kept based on compliance requirements and investigation needs (90 days minimum for security logs)." },
      { group: "Retention", title: "Log integrity protected", description: "Ensure logs cannot be modified or deleted by a compromised account, including admin ones." },
    ],
    related: ["detection-logging/security-monitoring-alerts", "detection-avancee/siem-detection-infrastructure"],
  },
  {
    slug: "security-monitoring-alerts",
    title: "Security Monitoring & Alerts",
    category: "detection-logging",
    icon: "BellRing",
    summary:
      "Collecting logs is step one. Step two is alerting on anomalies   failed login spikes, privilege escalation attempts, and unusual traffic patterns   with a named owner for every alert.",
    items: [
      { group: "Alerting", title: "Failed login spike alerts", description: "Alert when failed login attempts exceed a threshold within a time window." },
      { group: "Alerting", title: "Privilege escalation alerts", description: "Alert on unexpected role changes, admin account creation, or permission grants." },
      { group: "Alerting", title: "Unusual traffic pattern alerts", description: "Alert on traffic spikes, geographic anomalies, or requests to sensitive endpoints outside business hours." },
      { group: "Alert ownership", title: "Named alert owner assigned", description: "Every alert type has a named person responsible for triage   not an unmonitored inbox." },
      { group: "Alert ownership", title: "Alert response SLA defined", description: "Define how quickly each alert severity must be acknowledged and investigated." },
      { group: "Coverage", title: "Critical systems monitored", description: "Confirm authentication, payments, admin panels, and data stores are actively monitored." },
      { group: "Coverage", title: "Alert fatigue managed", description: "Tune alerts to reduce false positives   unactionable alerts get ignored over time." },
    ],
    related: ["detection-logging/centralized-logging", "reponse-incidents/incident-response-plan"],
  },
];
