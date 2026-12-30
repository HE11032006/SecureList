import type { Checklist } from "../../types";

export const devsecopsChecklists: Checklist[] = [
  {
    slug: "pipeline-security-scanning",
    title: "Pipeline Security Scanning",
    category: "devsecops",
    icon: "GitPullRequest",
    summary:
      "Security checks in CI/CD catch vulnerabilities before they reach production. SAST, dependency scanning, and secret detection should run automatically on every pull request.",
    items: [
      { group: "Static analysis", title: "SAST in CI pipeline", description: "Run a static analysis tool (Semgrep, SonarQube, or similar) automatically on every pull request." },
      { group: "Static analysis", title: "Critical findings block merge", description: "Fail the pipeline automatically when a scan surfaces a critical or high-severity issue." },
      { group: "Dependency scanning", title: "SCA in build pipeline", description: "Scan third-party dependencies for known vulnerabilities as part of every build." },
      { group: "Dependency scanning", title: "Automated dependency update PRs", description: "Use Dependabot, Renovate, or equivalent to propose security updates automatically." },
      { group: "Secret scanning", title: "Secret scanning on push", description: "Scan commits and pull requests for accidentally committed API keys or passwords." },
      { group: "Secret scanning", title: "Leaked secret revocation procedure", description: "If a secret is committed, revoke it immediately and rotate   don't just delete the commit." },
      { group: "Container scanning", title: "Container images scanned in CI", description: "Scan Docker/OCI images for vulnerabilities before pushing to the registry." },
    ],
    related: ["devsecops/security-testing-dast", "devsecops/secure-development-process"],
  },
  {
    slug: "security-testing-dast",
    title: "Security Testing (DAST & Pentest)",
    category: "devsecops",
    icon: "Target",
    summary:
      "Static analysis finds code-level issues. Dynamic testing finds runtime vulnerabilities. Both are needed   plus periodic penetration testing proportional to what's at stake.",
    items: [
      { group: "Dynamic testing", title: "DAST on staging environment", description: "Test the running application (OWASP ZAP, Burp Suite) against staging before release." },
      { group: "Dynamic testing", title: "DAST integrated in release pipeline", description: "Run DAST scans as a gate before production deployment for critical applications." },
      { group: "Penetration testing", title: "Periodic pentest scheduled", description: "Have an internal or external team attempt to break in at a regular cadence." },
      { group: "Penetration testing", title: "Pentest findings tracked to resolution", description: "Every pentest finding gets an owner, severity rating, and remediation deadline." },
      { group: "Fuzz testing", title: "API fuzz testing considered", description: "For critical APIs, consider fuzz testing to discover unexpected input handling bugs." },
    ],
    related: ["devsecops/pipeline-security-scanning", "securite-web/input-validation-injection"],
  },
  {
    slug: "secure-development-process",
    title: "Secure Development Process",
    category: "devsecops",
    icon: "BookOpenCheck",
    summary:
      "Tools alone don't make code secure   process does. Security reviews, threat modeling, and a prioritized backlog turn security from a one-time audit into an ongoing practice.",
    items: [
      { group: "Design phase", title: "Security review before major changes", description: "Review the security implications of significant architecture or infrastructure changes before building." },
      { group: "Design phase", title: "Threat modeling for new features", description: "Identify threats and mitigations for features handling sensitive data or authentication." },
      { group: "Development", title: "Secure coding guidelines documented", description: "Provide developers with language-specific secure coding guidelines (OWASP Cheat Sheets)." },
      { group: "Development", title: "Security champions identified", description: "Designate security-aware developers in each team who review security aspects of PRs." },
      { group: "Backlog", title: "Security backlog maintained", description: "Track known vulnerabilities and technical security debt with an owner and timeline." },
      { group: "Backlog", title: "Vulnerability SLA defined", description: "Set remediation timelines by severity: critical within 48h, high within 7 days, medium within 30 days." },
      { group: "Training", title: "Developer security training", description: "Train developers on OWASP Top 10 and secure coding at onboarding and annually." },
    ],
    related: ["devsecops/pipeline-security-scanning", "gouvernance/security-governance"],
  },
];
