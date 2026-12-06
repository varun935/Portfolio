/* Portfolio content. Edit here; index.html renders it.
 *
 * projects[]   { name, desc, tags[], featured, link?, status? }
 *   - featured: true  -> big card under `ls projects/ --featured`
 *   - featured: false -> compact entry in the "other" grid
 *   - status: "wip"   -> shows a [wip] badge. Remove it once the project is done / has a link.
 *   - no link         -> title renders as plain text (no ↗, no empty href)
 *   - xref            -> optional { text, href } small cross-link under the card
 *
 * hackathons[] { event, when, team, track?, project, desc, link? }
 * writeups[]   { title, date, summary, link, tags[] }
 */
window.PORTFOLIO = {
  projects: [
    /* ---------- featured ---------- */
    {
      name: "TP-Link Router Firmware RE",
      featured: true,
      status: "wip",
      // TODO: add repo / writeup link when ready, then drop status: "wip"
      desc: "Firmware extraction and binary analysis on a TP-Link TD-W8961N V2 router — pulling the image over UART and SPI flash, then working through the MIPS binaries in Ghidra.",
      tags: ["UART", "SPI flash", "MIPS", "Ghidra"]
    },
    {
      name: "ZTE F670L Firmware Teardown",
      featured: true,
      link: "https://github.com/varun935/Zte-f670l-firmware-teardown",
      desc: "Rooted an ISP-supplied ZTE ZXHN F670L GPON ONT: UART console, full 256 MB SPI-NAND dump through an unprotected U-Boot, then root via the factory-mode path. Reversing httpd, cspd and libhardcode.so in Ghidra showed its security rests on static firmware secrets — a label-derived config key, a hardcoded factory credential, and fleet-wide root hash and TLS keys.",
      tags: ["UART", "U-Boot", "ARM", "Ghidra", "JFFS2"],
      xref: { text: "→ read the writeup", href: "#writeups" }
    },
    {
      name: "eBPF Syscall Monitor",
      featured: true,
      link: "https://github.com/varun935/eBPF_monitor",
      desc: "Real-time Linux behavioral monitoring via kernel tracepoints and perf buffers.",
      tags: ["Python", "eBPF (bcc)", "C"]
    },
    {
      name: "Specter",
      featured: true,
      link: "https://github.com/varun935/Specter",
      desc: "A Python command-and-control and post-exploitation framework for Linux, with a plugin architecture, TLS 1.3 comms, chunked file transfer, and multi-vector persistence.",
      tags: ["Python", "sockets", "TLS 1.3", "Linux"]
    },
    {
      name: "HexWarden",
      featured: true,
      link: "https://github.com/varun935/HexWarden",
      desc: "Firmware trust-verification for embedded devices. I built the analysis engine — entropy + CFAR detection, YARA, gear-hash golden-diff, and forensics, scored across layers so no single signal decides.",
      tags: ["Python", "Binwalk", "YARA", "Ghidra"],
      xref: { text: "→ SIH 2026", href: "#hackathons" }
    },
    {
      name: "PkgSentinel",
      featured: true,
      status: "wip",
      // TODO: add repo link, then drop status: "wip"
      desc: "Supply-chain malware scanner that detects malicious npm and PyPI packages. Built at BIOS V2 with Team Harmonica, where I was the technical lead on the backend.",
      tags: ["Python", "npm", "PyPI", "supply-chain"],
      xref: { text: "→ BIOS V2", href: "#hackathons" }
    },

    /* ---------- other ---------- */
    {
      name: "Sentrix AI",
      status: "wip",
      desc: "An integrated health-monitoring ecosystem: a SenWear ESP32-S3 band (HR, SpO₂, sleep) and a SenBlock desk station (ECG, BP, air quality) feed a Raspberry Pi 5 hub that processes data to Firebase and a live vitals dashboard.",
      tags: ["ESP32-S3", "Raspberry Pi", "Firebase", "IoT"]
    },
    {
      name: "Sentinels",
      status: "wip",
      desc: "A layered IoT security system on Raspberry Pi: an AI hub with OpenWRT + WireGuard for encrypted routing, a Suricata IDS node for real-time intrusion detection, plus biometric access and motion alerts.",
      tags: ["Raspberry Pi", "OpenWRT", "WireGuard", "Suricata"]
    },
    {
      name: "StealthShell",
      link: "https://github.com/varun935/StealthShell",
      desc: "Stealthy reverse shell — obfuscation + UPX packing to evade AV, Python packaged to exe. (Educational.)"
    },
    {
      name: "WhisperNode",
      link: "https://github.com/varun935/WhisperNode",
      desc: "Offline LAN encrypted file-drop server — Flask + Fernet, unique download links, internet-independent."
    },
    {
      name: "8-bit CPU",
      status: "wip",
      desc: "A CPU built from raw 74xx logic ICs — to feel how a processor actually works."
    },
    {
      name: "TCP Chat Client (C)",
      status: "wip",
      desc: "A TCP chat client in C to sharpen C and socket programming."
    },
    {
      name: "Reticulum Mesh Node",
      status: "wip",
      desc: "Experimenting with provider-independent, FOSS mesh networking."
    },
    {
      name: "SSoC 4 — Contributor",
      status: "wip",
      desc: "Social Summer of Code open-source contributions in Python and network security."
    }
  ],

  hackathons: [
    {
      event: "SatHack",
      when: "Nov 2026",
      team: "Team Tha",
      track: "AI & Cybersecurity track",
      project: "Exorcist",
      desc: "Router and CCTV botnet detection. I built the detection engine."
      // TODO: link: "<Exorcist repo URL>"
    },
    {
      event: "BIOS V2 — Thapar (CSED × IEEE)",
      when: "Oct — Nov 2026",
      team: "Team Harmonica",
      track: "Frontier track",
      project: "PkgSentinel",
      desc: "Supply-chain malware scanner that detects malicious npm/PyPI packages. I was the technical lead on the backend."
      // TODO: link: "<PkgSentinel repo URL>"
    },
    {
      event: "Smart India Hackathon 2026",
      when: "2026", // TODO: exact month(s)
      team: "Team HexWarden",
      project: "HexWarden",
      desc: "Firmware trust-verification system for embedded devices that detects firmware tampering and implants. I built the analysis engine.",
      link: "https://github.com/varun935/HexWarden"
    }
  ],

  writeups: [
    {
      title: "ZTE F670L Firmware Teardown",
      date: "", // TODO: publish date, e.g. "Nov 2026"
      summary: "How I got root on a ZTE ZXHN F670L GPON ONT and extracted the full firmware.",
      link: "https://github.com/varun935/Zte-f670l-firmware-teardown",
      tags: ["firmware", "GPON", "root"]
    }
  ]
};
