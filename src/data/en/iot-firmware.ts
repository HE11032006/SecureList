import type { Checklist } from "../../types";

export const iotFirmwareChecklists: Checklist[] = [
  {
    slug: "iot-device-security",
    title: "IoT Device Security",
    category: "iot-firmware",
    icon: "Cpu",
    summary:
      "IoT devices often ship with default credentials, unencrypted communication, and no update mechanism. Apply these controls before connecting any device to your network or cloud.",
    items: [
      { group: "Device identity", title: "Unique credentials per device", description: "Every device must have unique credentials   never ship with default passwords." },
      { group: "Device identity", title: "Device authentication to cloud", description: "Devices must authenticate to your backend using certificates or tokens, not shared secrets." },
      { group: "Communication", title: "Encrypted device-to-cloud traffic", description: "All device communication must use TLS 1.2+   no cleartext MQTT, HTTP, or CoAP." },
      { group: "Communication", title: "Mutual TLS where feasible", description: "Use mTLS so both the device and the server verify each other's identity." },
      { group: "Network isolation", title: "IoT devices on separate network segment", description: "Place IoT devices on a dedicated VLAN or network segment, isolated from production systems." },
      { group: "Network isolation", title: "Outbound-only connections preferred", description: "Devices should initiate connections to the cloud   not accept inbound connections from the internet." },
      { group: "Physical security", title: "Debug interfaces disabled in production", description: "Disable JTAG, UART, and other debug ports on production hardware." },
      { group: "Physical security", title: "Secure boot enabled", description: "Verify firmware integrity at boot using secure boot or measured boot." },
    ],
    related: ["iot-firmware/firmware-updates-integrity", "cloud/cloud-iam"],
  },
  {
    slug: "firmware-updates-integrity",
    title: "Firmware Updates & Integrity",
    category: "iot-firmware",
    icon: "RefreshCw",
    summary:
      "Unpatched firmware is the IoT equivalent of unpatched software. Signed updates, rollback protection, and a tested OTA pipeline are essential for any connected product.",
    items: [
      { group: "Update mechanism", title: "Over-the-air (OTA) updates supported", description: "Provide a secure mechanism to push firmware updates to deployed devices." },
      { group: "Update mechanism", title: "Updates signed and verified", description: "Cryptographically sign firmware images and verify signatures before installation." },
      { group: "Update mechanism", title: "Rollback protection", description: "Prevent downgrade to older, vulnerable firmware versions (anti-rollback counters)." },
      { group: "Update process", title: "Staged rollout", description: "Deploy updates to a small percentage of devices first, monitor, then expand." },
      { group: "Update process", title: "Update failure recovery", description: "Ensure a failed update doesn't brick the device   maintain a known-good fallback partition." },
      { group: "Vulnerability management", title: "Component inventory maintained", description: "Track all third-party libraries and OS components in your firmware for vulnerability monitoring." },
      { group: "Vulnerability management", title: "CVE monitoring for firmware stack", description: "Subscribe to security advisories for your hardware platform, RTOS, and embedded libraries." },
    ],
    related: ["iot-firmware/iot-device-security", "devsecops/pipeline-security-scanning"],
  },
];
