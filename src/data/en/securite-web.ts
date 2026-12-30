import type { Checklist } from "../../types";

export const securiteWebChecklists: Checklist[] = [
  {
    slug: "input-validation-injection",
    title: "Input Validation & Injection",
    category: "securite-web",
    icon: "FileCode",
    summary:
      "Injection flaws (SQL, NoSQL, OS command, LDAP) remain in the OWASP Top 10. Validate every input server-side and use parameterized queries   never concatenate user input into commands.",
    items: [
      { group: "Server-side validation", title: "Validate type, length, format, range", description: "Validate every input server-side regardless of what the client already checks." },
      { group: "Server-side validation", title: "Allowlist over blocklist", description: "Define what is allowed rather than trying to block known bad patterns." },
      { group: "SQL injection", title: "Parameterized queries", description: "Use prepared statements or an ORM   never build SQL by concatenating strings with user input." },
      { group: "SQL injection", title: "Least-privilege database accounts", description: "Application DB users should not have DROP, ALTER, or admin privileges." },
      { group: "Other injections", title: "OS command injection prevented", description: "Never pass user input to shell commands. Use language APIs instead of system calls." },
      { group: "Other injections", title: "Template injection prevented", description: "Avoid rendering user input inside server-side templates (SSTI). Use sandboxed template engines." },
    ],
    related: ["securite-web/xss-csrf-protection", "securite-api/api-input-output"],
  },
  {
    slug: "xss-csrf-protection",
    title: "XSS & CSRF Protection",
    category: "securite-web",
    icon: "Bug",
    summary:
      "Cross-site scripting lets attackers run code in your users' browsers. Cross-site request forgery tricks authenticated users into performing unwanted actions. Both require explicit defenses.",
    items: [
      { group: "XSS prevention", title: "Output encoding", description: "Encode or escape user-generated content before rendering in HTML, JavaScript, or HTML attributes." },
      { group: "XSS prevention", title: "DOM-based XSS reviewed", description: "Audit client-side JavaScript that writes user input to the DOM (innerHTML, document.write, eval)." },
      { group: "XSS prevention", title: "No inline scripts from user data", description: "Never embed user input inside <script> tags or event handlers." },
      { group: "CSRF prevention", title: "Anti-CSRF tokens", description: "Require an anti-CSRF token for POST/PUT/DELETE actions performed through cookie-based sessions." },
      { group: "CSRF prevention", title: "SameSite cookies", description: "Set SameSite=Lax or Strict on session cookies to reduce CSRF surface." },
      { group: "CSRF prevention", title: "Origin/Referer validation", description: "Verify the Origin or Referer header on state-changing requests as an additional layer." },
    ],
    related: ["securite-web/security-headers-csp", "securite-web/input-validation-injection"],
  },
  {
    slug: "security-headers-csp",
    title: "Security Headers & CSP",
    category: "securite-web",
    icon: "SlidersHorizontal",
    summary:
      "HTTP security headers are free, server-side defenses that protect against clickjacking, MIME sniffing, and unauthorized script execution. Configure them on every response.",
    items: [
      { group: "Core headers", title: "Strict-Transport-Security (HSTS)", description: "Enforce HTTPS everywhere with HSTS and disable any fallback to plain HTTP." },
      { group: "Core headers", title: "X-Content-Type-Options: nosniff", description: "Prevent browsers from MIME-sniffing responses away from the declared content type." },
      { group: "Core headers", title: "X-Frame-Options or frame-ancestors", description: "Prevent your pages from being embedded in iframes on other sites (clickjacking defense)." },
      { group: "Content Security Policy", title: "Restrictive CSP defined", description: "Define a CSP that limits which scripts, styles, and origins can execute or load." },
      { group: "Content Security Policy", title: "No unsafe-inline in production", description: "Avoid 'unsafe-inline' and 'unsafe-eval' in production CSP   use nonces or hashes instead." },
      { group: "Additional headers", title: "Referrer-Policy configured", description: "Control how much referrer information is sent with requests (strict-origin-when-cross-origin is a good default)." },
      { group: "Additional headers", title: "Permissions-Policy configured", description: "Restrict browser features (camera, microphone, geolocation) to pages that need them." },
    ],
    related: ["securite-web/xss-csrf-protection", "securite-web/web-data-protection"],
  },
  {
    slug: "web-data-protection",
    title: "Web Data Protection",
    category: "securite-web",
    icon: "ShieldCheck",
    summary:
      "Protect data in transit and at rest. Encryption, key management, and secure cookie configuration form the foundation of web application data security.",
    items: [
      { group: "Encryption in transit", title: "HTTPS enforced everywhere", description: "All pages and API calls must use TLS 1.2+ with valid certificates." },
      { group: "Encryption in transit", title: "HSTS preload considered", description: "For public-facing sites, consider submitting to the HSTS preload list." },
      { group: "Encryption at rest", title: "Sensitive fields encrypted", description: "Encrypt PII, payment data, and health data in the database using AES-256 or equivalent." },
      { group: "Encryption at rest", title: "Key management separated", description: "Store encryption keys separately from the data they protect   ideally in an HSM or managed key service." },
      { group: "Cookie security", title: "Secure and HttpOnly flags", description: "Set Secure and HttpOnly on all session and auth cookies." },
      { group: "Cookie security", title: "Sensitive data not in cookies", description: "Never store PII or tokens in client-accessible cookies without encryption." },
    ],
    related: ["identite-acces/authentication-mfa", "securite-web/security-headers-csp"],
  },
];
