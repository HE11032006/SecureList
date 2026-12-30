import type { Checklist } from "../../types";

export const securiteApiChecklists: Checklist[] = [
  {
    slug: "api-authentication",
    title: "API Authentication",
    category: "securite-api",
    icon: "Network",
    summary:
      "Every API endpoint   including internal and admin routes   must require proper authentication. Unauthenticated endpoints are the most common API vulnerability.",
    items: [
      { group: "Authentication coverage", title: "Auth on every endpoint", description: "Confirm no route, including internal or admin ones, is reachable without proper authentication." },
      { group: "Authentication coverage", title: "Default-deny authorization", description: "New endpoints should require explicit auth configuration   not opt-in." },
      { group: "Token management", title: "Short-lived access tokens", description: "Issue access tokens with a limited lifetime (15–60 min) and use refresh tokens for renewal." },
      { group: "Token management", title: "Token revocation supported", description: "Provide a way to revoke compromised tokens immediately without waiting for expiry." },
      { group: "API keys", title: "Scoped API keys", description: "API keys should be scoped to specific permissions, not grant full account access." },
      { group: "API keys", title: "Key rotation procedure", description: "Document how to rotate API keys without downtime and enforce periodic rotation." },
    ],
    related: ["identite-acces/authorization-access-control", "securite-api/api-secrets-config"],
  },
  {
    slug: "api-rate-limiting-abuse",
    title: "Rate Limiting & Abuse Prevention",
    category: "securite-api",
    icon: "Gauge",
    summary:
      "Rate limiting slows down brute-force attacks, scraping, and resource exhaustion. Apply limits per user, per IP, and per endpoint based on sensitivity.",
    items: [
      { group: "Rate limiting", title: "Per-user rate limits", description: "Apply rate limits per authenticated user to prevent account-level abuse." },
      { group: "Rate limiting", title: "Per-IP rate limits", description: "Apply rate limits per IP address for unauthenticated endpoints." },
      { group: "Rate limiting", title: "Endpoint-specific limits", description: "Stricter limits on sensitive endpoints (login, password reset, data export) than on read-only ones." },
      { group: "Abuse prevention", title: "Request size limits", description: "Limit request body size to prevent denial-of-service via large payloads." },
      { group: "Abuse prevention", title: "Pagination enforced", description: "Require pagination on list endpoints to prevent bulk data extraction." },
      { group: "Abuse prevention", title: "CORS configured correctly", description: "Restrict allowed origins   never use wildcard (*) with credentials enabled." },
    ],
    related: ["securite-api/api-authentication", "securite-api/api-input-output"],
  },
  {
    slug: "api-input-output",
    title: "API Input & Output Security",
    category: "securite-api",
    icon: "EyeOff",
    summary:
      "APIs are the primary attack surface for modern applications. Validate inputs, sanitize outputs, and avoid exposing internal details in error responses.",
    items: [
      { group: "Input validation", title: "Schema validation on every request", description: "Validate request bodies against a strict schema (JSON Schema, OpenAPI, or equivalent)." },
      { group: "Input validation", title: "Content-Type enforcement", description: "Reject requests with unexpected Content-Type headers." },
      { group: "Output safety", title: "No sensitive data in responses", description: "Strip internal IDs, stack traces, and debug info from API responses in production." },
      { group: "Output safety", title: "Consistent error format", description: "Return generic error messages to clients; log detailed errors server-side only." },
      { group: "API design", title: "Versioning strategy", description: "Version your API so breaking security changes can be deployed without disrupting clients." },
      { group: "API design", title: "GraphQL depth/complexity limits", description: "If using GraphQL, enforce query depth and complexity limits to prevent resource exhaustion." },
    ],
    related: ["securite-web/input-validation-injection", "securite-api/api-rate-limiting-abuse"],
  },
  {
    slug: "api-secrets-config",
    title: "API Secrets & Configuration",
    category: "securite-api",
    icon: "Lock",
    summary:
      "Leaked API keys and credentials are among the top causes of cloud breaches. Never commit secrets to source control   use a secrets manager and scan for accidental leaks.",
    items: [
      { group: "Secrets storage", title: "Secrets manager in production", description: "Store API keys, database credentials, and tokens in a secrets manager   never in config files or env vars committed to git." },
      { group: "Secrets storage", title: "No secrets in client-side code", description: "Never embed API keys or secrets in mobile apps, JavaScript bundles, or public repositories." },
      { group: "Supply chain", title: "Dependency vulnerability scanning", description: "Run automated scans (npm audit, Dependabot, Snyk) on third-party packages and update regularly." },
      { group: "Supply chain", title: "Lock files committed", description: "Commit lock files (package-lock.json, yarn.lock) to ensure reproducible, auditable builds." },
      { group: "Configuration", title: "Environment separation", description: "Use separate credentials and configurations for development, staging, and production." },
      { group: "Configuration", title: "Debug mode disabled in production", description: "Ensure verbose logging, stack traces, and debug endpoints are disabled in production." },
    ],
    related: ["cloud/cloud-secrets-management", "devsecops/pipeline-security-scanning"],
  },
];
