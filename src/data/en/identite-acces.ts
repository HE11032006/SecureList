import type { Checklist } from "../../types";

export const identiteAccesChecklists: Checklist[] = [
  {
    slug: "authentication-mfa",
    title: "Authentication & MFA",
    category: "identite-acces",
    icon: "QrCode",
    summary:
      "Verify that every account   human or service   proves its identity before accessing sensitive data or admin functions. Multi-factor authentication is the single highest-impact control for most products.",
    items: [
      { group: "Multi-factor authentication", title: "MFA available for sensitive accounts", description: "Offer at least one MFA method (TOTP, WebAuthn, hardware key) for accounts that access sensitive data or admin functions.", tip: "SMS is acceptable as a fallback but not as the only second factor   it is vulnerable to SIM-swap attacks." },
      { group: "Multi-factor authentication", title: "MFA enforced for admin accounts", description: "Require MFA for every administrator, developer, and support account   no exceptions for convenience." },
      { group: "Multi-factor authentication", title: "Phishing-resistant MFA where possible", description: "Prefer WebAuthn/FIDO2 or hardware keys over SMS or email OTP for high-privilege accounts." },
      { group: "Password policy", title: "Strong password requirements", description: "Enforce minimum length (12+ characters), block common passwords, and check against breach databases (Have I Been Pwned)." },
      { group: "Password policy", title: "Secure password hashing", description: "Hash passwords with a slow, salted algorithm (bcrypt, scrypt, or Argon2)   never store plain text or fast hashes like MD5/SHA1." },
      { group: "Brute-force protection", title: "Login throttling & lockout", description: "Throttle or lock accounts after repeated failed login attempts, and log every event." },
      { group: "Brute-force protection", title: "CAPTCHA or proof-of-work on abuse", description: "Add a CAPTCHA or rate limit after several failed attempts from the same IP or account." },
    ],
    related: ["identite-acces/session-management", "securite-web/web-data-protection"],
  },
  {
    slug: "session-management",
    title: "Session Management",
    category: "identite-acces",
    icon: "Clock",
    summary:
      "Sessions are the bridge between authentication and authorization. Weak session handling is one of the most exploited vulnerabilities in web applications (OWASP ASVS V3).",
    items: [
      { group: "Session tokens", title: "Secure session identifiers", description: "Issue random, high-entropy session identifiers stored in HttpOnly, Secure, SameSite cookies.", tip: "On mobile, store tokens in the OS keychain/keystore, not in plain local storage." },
      { group: "Session tokens", title: "No session ID in URL", description: "Never pass session identifiers in query strings or log them in access logs." },
      { group: "Session lifecycle", title: "Idle timeout configured", description: "Set a defined idle timeout for sessions (15–30 min for admin, longer for consumer apps)." },
      { group: "Session lifecycle", title: "Re-authentication for sensitive actions", description: "Force re-authentication before payments, password changes, data export, or privilege escalation." },
      { group: "Session lifecycle", title: "Secure logout", description: "Invalidate the server-side session on logout and clear all client-side tokens." },
      { group: "Session lifecycle", title: "Concurrent session limits", description: "Optionally limit the number of active sessions per user to detect account sharing or theft." },
    ],
    related: ["identite-acces/authentication-mfa", "securite-mobile/mobile-authentication"],
  },
  {
    slug: "authorization-access-control",
    title: "Authorization & Access Control",
    category: "identite-acces",
    icon: "KeyRound",
    summary:
      "Authentication proves who you are; authorization decides what you can do. Every access decision must be enforced server-side   UI hiding is not a security control.",
    items: [
      { group: "Role-based access", title: "Roles with least privilege", description: "Define roles with the minimum permissions needed and enforce them server-side, not just hide options in the UI." },
      { group: "Role-based access", title: "Server-side authorization on every request", description: "Verify every API call and page load against the user's actual permissions.", tip: "Client-side checks are a UX nicety, never a security control   they can always be bypassed." },
      { group: "Object-level access", title: "IDOR prevention", description: "Confirm the requesting user actually owns or may access the specific record referenced by its ID." },
      { group: "Object-level access", title: "Horizontal privilege escalation blocked", description: "Ensure User A cannot access User B's data by changing an ID in the request." },
      { group: "Privilege escalation", title: "Vertical escalation blocked", description: "Verify that a regular user cannot perform admin actions by manipulating request parameters or API endpoints." },
      { group: "Privilege escalation", title: "Admin actions logged", description: "Log every privilege change, role assignment, and admin action with the actor's identity." },
    ],
    related: ["identite-acces/authentication-mfa", "securite-api/api-authentication"],
  },
  {
    slug: "identity-lifecycle",
    title: "Identity Lifecycle",
    category: "identite-acces",
    icon: "UserCheck",
    summary:
      "Access granted at onboarding must be revoked at offboarding. Dormant accounts and orphaned service credentials are a common entry point for attackers.",
    items: [
      { group: "Employee access", title: "Need-to-know provisioning", description: "Grant access on a need-to-know basis at onboarding and document who approved it." },
      { group: "Employee access", title: "Immediate revocation on departure", description: "Revoke all accounts, API keys, and physical access within hours   not days   when someone leaves or changes role." },
      { group: "Account hygiene", title: "Inactive account review", description: "Periodically identify and disable accounts that haven't been used in 90+ days." },
      { group: "Account hygiene", title: "Service account inventory", description: "Keep a record of non-human (service/API) accounts, what they can access, and why." },
      { group: "Account hygiene", title: "Service account rotation", description: "Rotate service account credentials periodically and immediately after any suspected exposure." },
      { group: "Cloud identity", title: "MFA on cloud console accounts", description: "Require multi-factor authentication for every human account with cloud console or API access." },
      { group: "Cloud identity", title: "No long-lived root credentials", description: "Avoid using root/owner account keys for daily operations   create scoped accounts instead." },
    ],
    related: ["cloud/cloud-iam", "gouvernance/security-governance"],
  },
];
