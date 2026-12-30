import type { Checklist } from "../../types";

export const securiteMobileChecklists: Checklist[] = [
  {
    slug: "mobile-authentication",
    title: "Mobile Authentication",
    category: "securite-mobile",
    icon: "Fingerprint",
    summary:
      "Mobile apps have unique authentication challenges: biometrics, device binding, and secure token storage. Get these right before handling any user data on device.",
    items: [
      { group: "Biometric auth", title: "Biometric as additional factor", description: "Use Face ID / fingerprint as a convenience layer on top of proper authentication, not a replacement for it." },
      { group: "Biometric auth", title: "Fallback to PIN/password", description: "Provide a secure fallback when biometrics fail or are unavailable." },
      { group: "Token storage", title: "Keychain/Keystore for tokens", description: "Store auth tokens in the OS secure enclave (iOS Keychain, Android Keystore)   never in SharedPreferences or plain files." },
      { group: "Token storage", title: "Certificate pinning for auth endpoints", description: "Pin the TLS certificate for authentication API calls to prevent MITM token interception." },
      { group: "Session handling", title: "Auto-lock on background", description: "Require re-authentication when the app returns from background after a configurable timeout." },
      { group: "Session handling", title: "Secure logout clears all local data", description: "On logout, wipe tokens, cached user data, and any local credentials." },
    ],
    related: ["identite-acces/session-management", "securite-mobile/mobile-data-storage"],
  },
  {
    slug: "mobile-data-storage",
    title: "Mobile Data Storage",
    category: "securite-mobile",
    icon: "Database",
    summary:
      "Data stored on a mobile device is accessible to anyone with physical access and to other apps if storage is misconfigured. Encrypt sensitive data and minimize what you store locally.",
    items: [
      { group: "Local storage", title: "No sensitive data in plain storage", description: "Never store passwords, tokens, or PII in UserDefaults, SharedPreferences, or SQLite without encryption." },
      { group: "Local storage", title: "Encrypted local database", description: "Use SQLCipher or platform encryption APIs for any local database containing user data." },
      { group: "Local storage", title: "Minimal local data retention", description: "Cache only what the app needs offline and purge stale data on a schedule." },
      { group: "Clipboard & screenshots", title: "Sensitive fields excluded from clipboard", description: "Prevent password and token fields from being copied to the system clipboard." },
      { group: "Clipboard & screenshots", title: "Screenshot prevention on sensitive screens", description: "Block screenshots on screens showing payment details, health data, or credentials." },
      { group: "Backup", title: "Exclude sensitive data from cloud backup", description: "Mark sensitive files to be excluded from iCloud/Google backup (NSFileProtectionComplete, allowBackup=false)." },
    ],
    related: ["securite-mobile/mobile-authentication", "securite-mobile/mobile-app-hardening"],
  },
  {
    slug: "mobile-network-communication",
    title: "Mobile Network Communication",
    category: "securite-mobile",
    icon: "Wifi",
    summary:
      "Mobile apps communicate over untrusted networks (Wi-Fi, cellular). Enforce TLS, certificate pinning, and secure API design for all network traffic.",
    items: [
      { group: "Transport security", title: "TLS 1.2+ enforced", description: "Reject connections using TLS 1.0/1.1 or weak cipher suites." },
      { group: "Transport security", title: "Certificate pinning implemented", description: "Pin server certificates or public keys to prevent MITM attacks on untrusted networks." },
      { group: "Transport security", title: "No cleartext traffic", description: "Disable cleartext HTTP entirely (Android networkSecurityConfig, iOS ATS)." },
      { group: "API security", title: "Same auth standards as web", description: "Apply the same authentication, authorization, and rate limiting standards as your web API." },
      { group: "API security", title: "Certificate transparency monitoring", description: "Monitor CT logs for unauthorized certificates issued for your domains." },
      { group: "Deep links", title: "Deep link validation", description: "Validate and sanitize all deep link parameters before acting on them   they can be crafted by malicious apps." },
    ],
    related: ["securite-api/api-authentication", "securite-mobile/mobile-authentication"],
  },
  {
    slug: "mobile-app-hardening",
    title: "Mobile App Hardening",
    category: "securite-mobile",
    icon: "SmartphoneCharging",
    summary:
      "Reverse engineering, tampering, and jailbreak/root detection are real threats for apps handling payments or sensitive data. Apply platform-specific hardening measures.",
    items: [
      { group: "Code protection", title: "Code obfuscation enabled", description: "Enable ProGuard/R8 (Android) and symbol stripping (iOS) to raise the bar for reverse engineering." },
      { group: "Code protection", title: "No hardcoded secrets in binary", description: "Scan the compiled app for embedded API keys, passwords, or encryption keys." },
      { group: "Runtime protection", title: "Root/jailbreak detection", description: "Detect compromised devices and warn users or restrict sensitive functionality.", tip: "Detection can be bypassed   treat it as a deterrent, not a guarantee." },
      { group: "Runtime protection", title: "Debugger detection", description: "Detect attached debuggers in production builds to prevent runtime manipulation." },
      { group: "App integrity", title: "App attestation (Play Integrity / App Attest)", description: "Use platform attestation APIs to verify the app binary hasn't been tampered with." },
      { group: "Permissions", title: "Minimal permissions requested", description: "Request only the permissions your app actually needs and explain why to the user." },
    ],
    related: ["securite-mobile/mobile-data-storage", "securite-mobile/mobile-network-communication"],
  },
];
