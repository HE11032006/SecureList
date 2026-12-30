import type { Checklist } from "../../types";

export const securiteDesktopChecklists: Checklist[] = [
  {
    slug: "endpoint-hardening",
    title: "Endpoint Hardening",
    category: "securite-desktop",
    icon: "Laptop",
    summary:
      "Company laptops and workstations are a primary target. Standard user accounts, firewall rules, and patch management reduce the attack surface before an attacker even reaches your application.",
    items: [
      { group: "Account hygiene", title: "Standard user for daily work", description: "Reserve admin/root accounts for installs and changes   don't use them for everyday tasks." },
      { group: "Account hygiene", title: "Local admin password unique per device", description: "Each machine should have a unique local admin password stored in a password manager." },
      { group: "Network", title: "Firewall enabled and configured", description: "Block unused ports by default and only allow connections the device actually needs." },
      { group: "Network", title: "Auto-connect to open Wi-Fi disabled", description: "Prevent laptops from automatically joining untrusted networks." },
      { group: "Patching", title: "OS updates automated", description: "Enable automatic security updates for the operating system and critical applications." },
      { group: "Patching", title: "Browser and runtime updated", description: "Keep browsers, Node.js, Python, and other runtimes on the latest stable versions." },
    ],
    related: ["securite-desktop/device-encryption-access", "securite-desktop/endpoint-protection-edr"],
  },
  {
    slug: "device-encryption-access",
    title: "Device Encryption & Access",
    category: "securite-desktop",
    icon: "HardDrive",
    summary:
      "A lost or stolen laptop without encryption is a data breach. Full-disk encryption and screen lock policies protect data even when the device is physically compromised.",
    items: [
      { group: "Disk encryption", title: "Full-disk encryption enabled", description: "Enable BitLocker (Windows), FileVault (macOS), or LUKS (Linux) on every company device.", tip: "Store recovery keys somewhere other than the encrypted disk itself." },
      { group: "Disk encryption", title: "Encryption verified on enrollment", description: "Check encryption status during device onboarding   don't assume it's enabled by default." },
      { group: "Screen lock", title: "Auto-lock after inactivity", description: "Configure screens to lock after 5 minutes of inactivity maximum." },
      { group: "Screen lock", title: "Strong unlock credentials", description: "Require a password or PIN for unlock   not just a swipe or weak pattern." },
      { group: "Remote management", title: "MDM or endpoint management deployed", description: "Use an MDM solution (Intune, Jamf, Kandji) to enforce policies and enable remote wipe." },
      { group: "Remote management", title: "Remote wipe capability tested", description: "Verify you can remotely wipe a lost device and that the wipe actually works." },
    ],
    related: ["securite-desktop/endpoint-hardening", "identite-acces/identity-lifecycle"],
  },
  {
    slug: "endpoint-protection-edr",
    title: "Endpoint Protection & EDR",
    category: "securite-desktop",
    icon: "Crosshair",
    summary:
      "Antivirus alone is not enough for modern threats. Endpoint Detection and Response (EDR) tools provide behavioral analysis, threat hunting, and incident visibility on workstations.",
    items: [
      { group: "Antivirus/EDR", title: "Endpoint protection installed", description: "Deploy antivirus or EDR on every company machine with real-time protection enabled." },
      { group: "Antivirus/EDR", title: "Definitions and agents updated", description: "Ensure protection agents auto-update and are not disabled by users." },
      { group: "Monitoring", title: "EDR alerts reviewed", description: "Assign someone to review EDR alerts daily   unreviewed alerts are useless." },
      { group: "Monitoring", title: "Suspicious process alerts configured", description: "Alert on unusual process execution patterns (PowerShell, script interpreters, credential dumping tools)." },
      { group: "USB & peripherals", title: "USB storage restricted", description: "Block or restrict USB mass storage devices to prevent data exfiltration via physical media." },
      { group: "USB & peripherals", title: "Peripheral allowlisting", description: "Only allow approved peripherals (keyboards, monitors) on company devices where feasible." },
    ],
    related: ["securite-desktop/endpoint-hardening", "detection-logging/security-monitoring-alerts"],
  },
];
