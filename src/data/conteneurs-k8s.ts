import type { Checklist } from "../types";

export const conteneursK8sChecklists: Checklist[] = [
  {
    slug: "container-hardening",
    title: "Container Hardening",
    category: "conteneurs-k8s",
    icon: "Container",
    summary:
      "Containers share the host kernel — a compromised container can affect the entire node. Use minimal images, non-root users, and vulnerability scanning before every deployment.",
    items: [
      { group: "Base images", title: "Minimal, maintained base images", description: "Use small, well-maintained base images (distroless, Alpine) and avoid 'latest' tags in production." },
      { group: "Base images", title: "Images scanned for vulnerabilities", description: "Scan container images for known CVEs before deployment (Trivy, Grype, Snyk Container)." },
      { group: "Runtime security", title: "Non-root container users", description: "Run containers with a non-root user and drop unnecessary Linux capabilities." },
      { group: "Runtime security", title: "Read-only root filesystem", description: "Mount the container root filesystem as read-only where possible." },
      { group: "Runtime security", title: "No privileged containers", description: "Never run containers in privileged mode unless absolutely required and documented." },
      { group: "Secrets in containers", title: "No secrets in image layers", description: "Never bake credentials into Dockerfiles or image layers — inject at runtime via secrets manager." },
      { group: "Secrets in containers", title: "Secrets mounted, not env vars", description: "Mount secrets as files rather than passing them as environment variables when possible." },
    ],
    related: ["conteneurs-k8s/kubernetes-security", "cloud/cloud-secrets-management"],
  },
  {
    slug: "kubernetes-security",
    title: "Kubernetes Security",
    category: "conteneurs-k8s",
    icon: "Shield",
    summary:
      "Kubernetes clusters are complex attack surfaces. RBAC, network policies, and encrypted secrets are essential before running production workloads.",
    items: [
      { group: "Access control", title: "Cluster RBAC configured", description: "Limit who can call the Kubernetes API — no cluster-admin for daily operations." },
      { group: "Access control", title: "Audit logging enabled", description: "Enable Kubernetes audit logs for all API server requests." },
      { group: "Network", title: "Network policies enforced", description: "Restrict pod-to-pod traffic to what's actually needed — default deny, allow explicitly." },
      { group: "Network", title: "Ingress TLS terminated", description: "Terminate TLS at the ingress controller with valid certificates." },
      { group: "Secrets", title: "Secrets encrypted at rest", description: "Enable encryption at rest for Kubernetes Secrets via KMS integration." },
      { group: "Secrets", title: "No secrets in ConfigMaps", description: "Never store credentials in ConfigMaps — use Kubernetes Secrets or external secret operators." },
      { group: "Pod security", title: "Pod Security Standards enforced", description: "Apply restricted Pod Security Standards to production namespaces." },
      { group: "Pod security", title: "Resource limits set", description: "Define CPU and memory limits on every pod to prevent resource exhaustion attacks." },
    ],
    related: ["conteneurs-k8s/container-hardening", "cloud/cloud-iam"],
  },
];
