/* ============================================================
   CYBERSECURITY ROADMAP TRACKER — script.js
   ============================================================ */

// ── DEFAULT ROADMAP DATA ─────────────────────────────────────
const defaultRoadmapData = [
  {
    id: "cybersecurity-fundamentals",
    title: "Cybersecurity Fundamentals",
    tasks: [
      { id: "cf-1", type: "course",   title: "TryHackMe → Pre Security",                                              estimatedHours: 40 },
      { id: "cf-2", type: "course",   title: "Google Cybersecurity Professional Certificate — выборочно",             estimatedHours: 60 },
      { id: "cf-3", type: "skill",    title: "Git/GitHub Basics",                                                     estimatedHours: 10 },
      { id: "cf-4", type: "skill",    title: "Technical Writing Basics",                                              estimatedHours: 8  },
      { id: "cf-5", type: "skill",    title: "CIA Triad, Threats, Risk, Security Controls",                          estimatedHours: 12 },
      { id: "cf-6", type: "project",  title: "Personal Cybersecurity Knowledge Base",                                 estimatedHours: 15 },
      { id: "cf-7", type: "result",   title: "3 writeups: phishing analysis, password security, basic risk assessment", estimatedHours: 8 }
    ]
  },
  {
    id: "linux-fundamentals",
    title: "Linux Fundamentals",
    tasks: [
      { id: "lf-1", type: "course",  title: "Coursera → Learning Linux for LFCA",            estimatedHours: 45 },
      { id: "lf-2", type: "course",  title: "TryHackMe → Linux Fundamentals",                estimatedHours: 20 },
      { id: "lf-3", type: "lab",     title: "OverTheWire → Bandit",                          estimatedHours: 15 },
      { id: "lf-4", type: "skill",   title: "Terminal, Bash, Permissions, Users/Groups",     estimatedHours: 15 },
      { id: "lf-5", type: "skill",   title: "Services, SSH, Logs, Firewall Basics",          estimatedHours: 15 },
      { id: "lf-6", type: "project", title: "Linux Hardening Lab",                           estimatedHours: 25 },
      { id: "lf-7", type: "result",  title: "Hardening checklist + logs review",             estimatedHours: 8  }
    ]
  },
  {
    id: "networking-fundamentals",
    title: "Networking Fundamentals",
    tasks: [
      { id: "nf-1", type: "course",  title: "Coursera → IBM Computer Networks and Network Security", estimatedHours: 40 },
      { id: "nf-2", type: "course",  title: "Cisco Skills for All → Networking Basics",              estimatedHours: 20 },
      { id: "nf-3", type: "course",  title: "TryHackMe → Networking",                               estimatedHours: 15 },
      { id: "nf-4", type: "skill",   title: "TCP/IP, DNS, DHCP, Routing, Ports, Subnetting",        estimatedHours: 25 },
      { id: "nf-5", type: "skill",   title: "NAT, VPN Basics, Wireshark",                           estimatedHours: 15 },
      { id: "nf-6", type: "project", title: "Network Traffic Analysis Lab",                         estimatedHours: 25 },
      { id: "nf-7", type: "result",  title: "pcap analysis report",                                 estimatedHours: 8  }
    ]
  },
  {
    id: "python-for-security",
    title: "Python for Security",
    tasks: [
      { id: "pfs-1", type: "course",  title: "Coursera → Python for Everybody",                          estimatedHours: 80 },
      { id: "pfs-2", type: "course",  title: "TryHackMe → Python Basics",                               estimatedHours: 15 },
      { id: "pfs-3", type: "skill",   title: "Python Basics, Regex, CSV/JSON",                          estimatedHours: 25 },
      { id: "pfs-4", type: "skill",   title: "Log Parsing, APIs, CLI Scripts",                          estimatedHours: 25 },
      { id: "pfs-5", type: "project", title: "Python Log Analyzer",                                     estimatedHours: 30 },
      { id: "pfs-6", type: "result",  title: "failed logins + suspicious IP parser with CSV/JSON export", estimatedHours: 8 }
    ]
  },
  {
    id: "windows-security",
    title: "Windows Security",
    tasks: [
      { id: "ws-1", type: "course",  title: "TryHackMe → Windows Fundamentals",                                   estimatedHours: 20 },
      { id: "ws-2", type: "course",  title: "TryHackMe → SOC Level 1",                                           estimatedHours: 60 },
      { id: "ws-3", type: "course",  title: "Microsoft Learn → Windows / Defender basics",                       estimatedHours: 15 },
      { id: "ws-4", type: "skill",   title: "Windows Event Logs, PowerShell Basics, Sysmon",                     estimatedHours: 25 },
      { id: "ws-5", type: "skill",   title: "Process Creation, Services, Scheduled Tasks, Defender Basics",      estimatedHours: 20 },
      { id: "ws-6", type: "project", title: "Windows Logs Investigation Lab",                                    estimatedHours: 30 },
      { id: "ws-7", type: "result",  title: "Windows incident-style report",                                     estimatedHours: 10 }
    ]
  },
  {
    id: "soc-siem-fundamentals",
    title: "SOC / SIEM Fundamentals",
    tasks: [
      { id: "soc-1", type: "course",  title: "LetsDefend → SOC Analyst Path",                           estimatedHours: 50 },
      { id: "soc-2", type: "course",  title: "Blue Team Labs Online → Beginner Labs",                   estimatedHours: 25 },
      { id: "soc-3", type: "skill",   title: "Alert Triage, Incident Timeline, Evidence Collection",    estimatedHours: 20 },
      { id: "soc-4", type: "skill",   title: "False Positives, Escalation Notes, MITRE ATT&CK Basics", estimatedHours: 20 },
      { id: "soc-5", type: "project", title: "3 SOC Incident Reports",                                  estimatedHours: 30 },
      { id: "soc-6", type: "result",  title: "alert → timeline → evidence → conclusion → remediation",  estimatedHours: 10 }
    ]
  },
  {
    id: "sentinel-kql",
    title: "Microsoft Sentinel + KQL",
    tasks: [
      { id: "sk-1", type: "course",  title: "Microsoft Learn → SC-200",                                    estimatedHours: 70 },
      { id: "sk-2", type: "course",  title: "Microsoft Learn → Sentinel",                                  estimatedHours: 25 },
      { id: "sk-3", type: "lab",     title: "Kusto Detective Agency",                                      estimatedHours: 20 },
      { id: "sk-4", type: "skill",   title: "Microsoft Sentinel, KQL, Defender XDR",                      estimatedHours: 35 },
      { id: "sk-5", type: "skill",   title: "Incident Investigation, Threat Hunting, Detection Queries",   estimatedHours: 30 },
      { id: "sk-6", type: "project", title: "Microsoft Incident Response Case Study",                      estimatedHours: 30 },
      { id: "sk-7", type: "result",  title: "5–8 KQL queries + investigation report",                     estimatedHours: 10 }
    ]
  },
  {
    id: "active-directory-security",
    title: "Active Directory Security",
    tasks: [
      { id: "ads-1", type: "course",  title: "TryHackMe → Active Directory Basics",              estimatedHours: 25 },
      { id: "ads-2", type: "course",  title: "TryHackMe → SOC Level 2",                          estimatedHours: 70 },
      { id: "ads-3", type: "course",  title: "Microsoft Learn → Active Directory / Entra basics", estimatedHours: 20 },
      { id: "ads-4", type: "skill",   title: "Users/Groups, GPO, Domain Controller Logs",        estimatedHours: 25 },
      { id: "ads-5", type: "skill",   title: "Kerberos, NTLM, Windows Authentication",           estimatedHours: 25 },
      { id: "ads-6", type: "project", title: "AD Security Lab",                                  estimatedHours: 35 },
      { id: "ads-7", type: "result",  title: "domain logs + basic attack detection notes",       estimatedHours: 10 }
    ]
  },
  {
    id: "detection-engineering",
    title: "Detection Engineering",
    tasks: [
      { id: "de-1", type: "course",  title: "SigmaHQ Docs",                                        estimatedHours: 10 },
      { id: "de-2", type: "course",  title: "Microsoft Learn → Sentinel Analytics Rules",          estimatedHours: 15 },
      { id: "de-3", type: "skill",   title: "Detection Logic, KQL, Sigma Basics",                  estimatedHours: 30 },
      { id: "de-4", type: "skill",   title: "MITRE ATT&CK Mapping, False Positive Analysis",      estimatedHours: 25 },
      { id: "de-5", type: "skill",   title: "Alert Tuning, Severity Logic",                        estimatedHours: 20 },
      { id: "de-6", type: "project", title: "AD + SIEM Detection Lab",                             estimatedHours: 40 },
      { id: "de-7", type: "result",  title: "8–10 detection rules",                               estimatedHours: 20 }
    ]
  },
  {
    id: "vulnerability-management",
    title: "Vulnerability Management",
    tasks: [
      { id: "vm-1", type: "course",  title: "TryHackMe → Security Engineer",                                     estimatedHours: 40 },
      { id: "vm-2", type: "course",  title: "Qualys Training → Basics",                                         estimatedHours: 15 },
      { id: "vm-3", type: "course",  title: "Tenable University → Basics",                                      estimatedHours: 15 },
      { id: "vm-4", type: "skill",   title: "CVE, CVSS, EPSS, Asset Inventory",                                 estimatedHours: 25 },
      { id: "vm-5", type: "skill",   title: "Scanning, Patch Priority, False Positives, Remediation Tracking",  estimatedHours: 30 },
      { id: "vm-6", type: "project", title: "Vulnerability Management Lab",                                     estimatedHours: 35 },
      { id: "vm-7", type: "result",  title: "scan report + risk table + remediation plan",                      estimatedHours: 10 }
    ]
  },
  {
    id: "security-engineering-core",
    title: "Security Engineering Core",
    tasks: [
      { id: "sec-1", type: "course",  title: "TryHackMe → Security Engineer",                                    estimatedHours: 50 },
      { id: "sec-2", type: "course",  title: "CIS Benchmarks",                                                   estimatedHours: 20 },
      { id: "sec-3", type: "skill",   title: "Security Hardening, Secure Configuration, Logging & Monitoring",  estimatedHours: 30 },
      { id: "sec-4", type: "skill",   title: "Patch Management, Endpoint Hardening, Security Baselines",        estimatedHours: 30 },
      { id: "sec-5", type: "skill",   title: "Risk Acceptance Basics",                                          estimatedHours: 8  },
      { id: "sec-6", type: "project", title: "Secure System Baseline",                                          estimatedHours: 35 },
      { id: "sec-7", type: "result",  title: "before/after hardening + scan results",                           estimatedHours: 10 }
    ]
  },
  {
    id: "iam-security",
    title: "IAM Security",
    tasks: [
      { id: "iam-1", type: "course",  title: "Microsoft Learn → Entra ID",                              estimatedHours: 25 },
      { id: "iam-2", type: "course",  title: "AWS Skill Builder → IAM Basics",                         estimatedHours: 15 },
      { id: "iam-3", type: "skill",   title: "RBAC, Least Privilege, MFA",                             estimatedHours: 20 },
      { id: "iam-4", type: "skill",   title: "Conditional Access, Service Accounts, Privileged Accounts", estimatedHours: 25 },
      { id: "iam-5", type: "skill",   title: "Secrets Management, Cloud IAM Policies",                 estimatedHours: 25 },
      { id: "iam-6", type: "project", title: "IAM Least Privilege Lab",                                estimatedHours: 30 },
      { id: "iam-7", type: "result",  title: "over-permissioned role → fixed least privilege role",    estimatedHours: 10 }
    ]
  },
  {
    id: "web-api-security",
    title: "Web Security + API Security",
    tasks: [
      { id: "web-1", type: "course",  title: "TryHackMe → Web Security",                                 estimatedHours: 40 },
      { id: "web-2", type: "course",  title: "PortSwigger Web Security Academy",                         estimatedHours: 50 },
      { id: "web-3", type: "course",  title: "Rana Khalil Academy",                                     estimatedHours: 40 },
      { id: "web-4", type: "skill",   title: "OWASP Top 10, OWASP API Top 10",                          estimatedHours: 25 },
      { id: "web-5", type: "skill",   title: "Auth, Authorization, JWT, IDOR/BOLA, Rate Limiting",      estimatedHours: 30 },
      { id: "web-6", type: "project", title: "OWASP + API Security Report",                             estimatedHours: 35 },
      { id: "web-7", type: "result",  title: "findings + severity + evidence + remediation",            estimatedHours: 10 }
    ]
  },
  {
    id: "threat-modeling",
    title: "Threat Modeling",
    tasks: [
      { id: "tm-1", type: "course",  title: "OWASP Threat Modeling",                            estimatedHours: 15 },
      { id: "tm-2", type: "course",  title: "Microsoft Threat Modeling Tool Docs",              estimatedHours: 10 },
      { id: "tm-3", type: "skill",   title: "STRIDE",                                          estimatedHours: 10 },
      { id: "tm-4", type: "skill",   title: "Data Flow Diagrams, Trust Boundaries, Assets",    estimatedHours: 15 },
      { id: "tm-5", type: "skill",   title: "Entry Points, Abuse Cases, Mitigations",          estimatedHours: 15 },
      { id: "tm-6", type: "project", title: "Threat Model Report",                             estimatedHours: 25 },
      { id: "tm-7", type: "result",  title: "DFD + STRIDE table + mitigations",               estimatedHours: 8  }
    ]
  },
  {
    id: "pentest-basics-for-defenders",
    title: "Pentest Basics for Defenders",
    tasks: [
      { id: "pt-1", type: "course",  title: "TryHackMe → Junior Penetration Tester — выборочно", estimatedHours: 40 },
      { id: "pt-2", type: "course",  title: "TryHackMe → Junior PT1 — выборочно",               estimatedHours: 30 },
      { id: "pt-3", type: "skill",   title: "Recon, Enumeration, Exploitation Basics",          estimatedHours: 25 },
      { id: "pt-4", type: "skill",   title: "Linux/Windows Privilege Escalation Basics",        estimatedHours: 25 },
      { id: "pt-5", type: "project", title: "Legal Pentest Methodology Report",                 estimatedHours: 20 },
      { id: "pt-6", type: "result",  title: "scope + recon + finding + impact + remediation",  estimatedHours: 8  }
    ]
  },
  {
    id: "devsecops-basics",
    title: "DevSecOps Basics",
    tasks: [
      { id: "dso-1", type: "course",  title: "TryHackMe → DevOps / DevSecOps",                          estimatedHours: 40 },
      { id: "dso-2", type: "course",  title: "GitHub Skills",                                            estimatedHours: 15 },
      { id: "dso-3", type: "course",  title: "Snyk Learn",                                              estimatedHours: 15 },
      { id: "dso-4", type: "skill",   title: "Docker, GitHub Actions, CI/CD Security",                  estimatedHours: 30 },
      { id: "dso-5", type: "skill",   title: "Secret Scanning, Dependency Scanning, SAST/DAST",        estimatedHours: 30 },
      { id: "dso-6", type: "skill",   title: "Container Image Scanning, IaC Scanning",                 estimatedHours: 25 },
      { id: "dso-7", type: "project", title: "DevSecOps Pipeline",                                      estimatedHours: 40 },
      { id: "dso-8", type: "result",  title: "pipeline fails on critical issue",                        estimatedHours: 10 }
    ]
  },
  {
    id: "cloud-security-azure",
    title: "Cloud Security: Azure First",
    tasks: [
      { id: "az-1", type: "course",  title: "Microsoft Learn → Azure Security",                           estimatedHours: 35 },
      { id: "az-2", type: "course",  title: "Microsoft Learn → Defender for Cloud",                      estimatedHours: 25 },
      { id: "az-3", type: "course",  title: "Terraform Tutorials",                                       estimatedHours: 25 },
      { id: "az-4", type: "skill",   title: "Azure IAM, Entra ID, Cloud Logging, Cloud Monitoring",     estimatedHours: 35 },
      { id: "az-5", type: "skill",   title: "Storage Security, Network Security Groups, Key Management", estimatedHours: 30 },
      { id: "az-6", type: "project", title: "Cloud Security Hardening Project",                         estimatedHours: 45 },
      { id: "az-7", type: "result",  title: "Terraform infra + hardened baseline + alerts",             estimatedHours: 15 }
    ]
  },
  {
    id: "firewall-network-security",
    title: "Firewall / Network Security",
    tasks: [
      { id: "fw-1", type: "course",  title: "Fortinet Training → Level 1",                               estimatedHours: 15 },
      { id: "fw-2", type: "course",  title: "Fortinet Training → Level 2",                               estimatedHours: 20 },
      { id: "fw-3", type: "course",  title: "Cisco Packet Tracer",                                      estimatedHours: 15 },
      { id: "fw-4", type: "skill",   title: "Firewall Fundamentals, VPN Basics, Network Segmentation", estimatedHours: 25 },
      { id: "fw-5", type: "skill",   title: "Allow/Deny Rules, Ports, Zones, Rule Documentation",      estimatedHours: 20 },
      { id: "fw-6", type: "project", title: "Firewall Rules Design Lab",                                estimatedHours: 25 },
      { id: "fw-7", type: "result",  title: "network diagram + firewall rules table",                  estimatedHours: 8  }
    ]
  },
  {
    id: "portfolio",
    title: "Portfolio",
    tasks: [
      { id: "pf-1", type: "skill",   title: "GitHub README Structure",                      estimatedHours: 8  },
      { id: "pf-2", type: "skill",   title: "Markdown Documentation",                       estimatedHours: 6  },
      { id: "pf-3", type: "skill",   title: "Screenshots and Evidence",                     estimatedHours: 6  },
      { id: "pf-4", type: "project", title: "Cybersecurity Portfolio",                      estimatedHours: 35 },
      { id: "pf-5", type: "result",  title: "6 main projects uploaded and documented",      estimatedHours: 20 }
    ]
  }
];

// ── STATE ────────────────────────────────────────────────────
let roadmapData   = [];
let checkedTasks  = new Set();
let collapsedBlocks = new Set();
let settings      = { finalGoal: "Security Engineer Intern / Junior Security Engineer" };
let currentFilter = "all";
let adminEditingBlockId = null;

// ── STORAGE KEYS ─────────────────────────────────────────────
const KEYS = {
  data:      "cyberRoadmapData",
  progress:  "cyberRoadmapProgress",
  collapsed: "cyberRoadmapCollapsed",
  settings:  "cyberRoadmapSettings"
};

// ── LOAD / SAVE ──────────────────────────────────────────────
function saveRoadmapData() {
  localStorage.setItem(KEYS.data, JSON.stringify(roadmapData));
}

function loadRoadmapData() {
  try {
    const raw = localStorage.getItem(KEYS.data);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveProgress() {
  localStorage.setItem(KEYS.progress, JSON.stringify([...checkedTasks]));
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(KEYS.progress);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch { return new Set(); }
}

function saveCollapsed() {
  localStorage.setItem(KEYS.collapsed, JSON.stringify([...collapsedBlocks]));
}

function loadCollapsed() {
  try {
    const raw = localStorage.getItem(KEYS.collapsed);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch { return new Set(); }
}

function saveSettings() {
  localStorage.setItem(KEYS.settings, JSON.stringify(settings));
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(KEYS.settings);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

// ── CALCULATIONS ─────────────────────────────────────────────
function calculateProgress() {
  const allTasks = roadmapData.flatMap(b => b.tasks);
  const total    = allTasks.length;
  const done     = allTasks.filter(t => checkedTasks.has(t.id)).length;
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

function calculateHours() {
  const allTasks = roadmapData.flatMap(b => b.tasks);
  const total    = allTasks.reduce((s, t) => s + (t.estimatedHours || 0), 0);
  const done     = allTasks.filter(t => checkedTasks.has(t.id))
                           .reduce((s, t) => s + (t.estimatedHours || 0), 0);
  return { total, done, remaining: total - done };
}

function calculateXP() {
  const xp = roadmapData.flatMap(b => b.tasks)
    .filter(t => checkedTasks.has(t.id))
    .reduce((s, t) => s + (t.estimatedHours || 0) * 10, 0);
  const level = Math.floor(xp / 500) + 1;
  const xpForNext = level * 500;
  const xpInLevel = xp % 500;
  return { xp, level, xpInLevel, xpForNext: 500, xpRemaining: xpForNext - xp };
}

function getBlockStatus(block) {
  if (!block.tasks || block.tasks.length === 0) return "not-started";
  const done = block.tasks.filter(t => checkedTasks.has(t.id)).length;
  if (done === 0) return "not-started";
  if (done === block.tasks.length) return "completed";
  return "in-progress";
}

function getBlockProgress(block) {
  if (!block.tasks || block.tasks.length === 0) return 0;
  const done = block.tasks.filter(t => checkedTasks.has(t.id)).length;
  return Math.round((done / block.tasks.length) * 100);
}

function getCurrentQuest() {
  for (let i = 0; i < roadmapData.length; i++) {
    const block = roadmapData[i];
    if (getBlockStatus(block) !== "completed") {
      const task = block.tasks.find(t => !checkedTasks.has(t.id));
      const nextBlock = roadmapData[i + 1] || null;
      return { block, task: task || null, nextBlock };
    }
  }
  return null;
}

// ── RENDER ───────────────────────────────────────────────────
function renderAll() {
  renderHeader();
  renderSidebar();
  renderCurrentQuest();
  renderStats();
  renderRoadmap();
}

function renderHeader() {
  const prog    = calculateProgress();
  const hours   = calculateHours();
  const xpData  = calculateXP();

  document.getElementById("header-level").textContent     = `Lv.${xpData.level}`;
  document.getElementById("header-xp").textContent        = `${xpData.xp.toLocaleString()} XP`;
  document.getElementById("header-progress").textContent  = `${prog}%`;
  document.getElementById("header-remaining").textContent = `${hours.remaining}h left`;
  document.getElementById("header-goal").textContent      = settings.finalGoal;

  const bar = document.getElementById("header-progress-bar");
  bar.style.width = `${prog}%`;
  bar.className = "progress-bar-fill" + (prog === 100 ? " complete" : "");
}

function renderSidebar() {
  const nav = document.getElementById("sidebar-nav");
  const quest = getCurrentQuest();
  nav.innerHTML = roadmapData.map(block => {
    const status = getBlockStatus(block);
    const isActive = quest && quest.block && quest.block.id === block.id;
    return `<div class="sidebar-item ${status} ${isActive ? "active" : ""}"
               onclick="scrollToBlock('${block.id}')">
      <span class="sidebar-dot ${status}"></span>
      <span class="sidebar-item-name">${escHtml(block.title)}</span>
    </div>`;
  }).join("");
}

function renderCurrentQuest() {
  const q = getCurrentQuest();
  const panel = document.getElementById("current-quest-panel");

  if (!q) {
    panel.innerHTML = `<div class="cq-header"><span class="cq-label">🎯 All Complete</span></div>
      <div class="cq-body"><div class="cq-block">Roadmap Complete!</div>
      <div class="cq-task" style="color:var(--success)">All tasks finished. Congratulations!</div></div>`;
    return;
  }

  const typeBadge = q.task ? `<span class="type-badge type-${q.task.type}">${q.task.type}</span>` : "";
  document.getElementById("cq-body").innerHTML = `
    <div class="cq-block">${escHtml(q.block.title)}</div>
    <div class="cq-task">${typeBadge}${q.task ? escHtml(q.task.title) : "All tasks in this block complete"}</div>
    <div class="cq-next">Next Quest: ${q.nextBlock ? escHtml(q.nextBlock.title) : "—"}</div>
  `;
}

function renderStats() {
  const allTasks = roadmapData.flatMap(b => b.tasks);
  const total    = allTasks.length;
  const done     = allTasks.filter(t => checkedTasks.has(t.id)).length;
  const hours    = calculateHours();
  const xpData   = calculateXP();
  const completedBlocks = roadmapData.filter(b => getBlockStatus(b) === "completed").length;

  const items = [
    { label: "Total Tasks",       value: total,                       cls: "" },
    { label: "Completed",         value: done,                        cls: "success" },
    { label: "Remaining",         value: total - done,                cls: "warning" },
    { label: "Total Hours",       value: `${hours.total}h`,           cls: "" },
    { label: "Done Hours",        value: `${hours.done}h`,            cls: "success" },
    { label: "Remaining Hours",   value: `${hours.remaining}h`,       cls: "warning" },
    { label: "Quests Done",       value: `${completedBlocks}/${roadmapData.length}`, cls: "" },
    { label: "Level",             value: `Lv.${xpData.level}`,        cls: "accent" },
    { label: "Total XP",          value: xpData.xp.toLocaleString(),  cls: "accent" },
    { label: "XP to Next Level",  value: xpData.xpRemaining,         cls: "" }
  ];

  document.getElementById("stats-grid").innerHTML = items.map(item => `
    <div class="stat-item">
      <span class="stat-item-label">${item.label}</span>
      <span class="stat-item-value ${item.cls}">${item.value}</span>
    </div>
  `).join("");
}

function renderRoadmap() {
  const container = document.getElementById("roadmap-container");
  const quest = getCurrentQuest();

  let filtered = roadmapData;
  if (currentFilter === "not-started")  filtered = roadmapData.filter(b => getBlockStatus(b) === "not-started");
  else if (currentFilter === "in-progress") filtered = roadmapData.filter(b => getBlockStatus(b) === "in-progress");
  else if (currentFilter === "completed")   filtered = roadmapData.filter(b => getBlockStatus(b) === "completed");
  else if (currentFilter === "current")     filtered = quest ? [quest.block] : [];

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">
      <h3>${roadmapData.length === 0 ? "Roadmap is empty" : "No blocks match this filter"}</h3>
      <p>${roadmapData.length === 0 ? "Add your first block in Admin Panel." : "Try a different filter."}</p>
    </div>`;
    return;
  }

  container.innerHTML = filtered.map(block => renderBlock(block, quest)).join("");
}

function renderBlock(block, quest) {
  const status   = getBlockStatus(block);
  const progress = getBlockProgress(block);
  const isQuest  = quest && quest.block && quest.block.id === block.id;
  const isCollapsed = collapsedBlocks.has(block.id);

  const statusLabels = { "not-started": "Not Started", "in-progress": "In Progress", "completed": "Completed" };
  const statusBadgeClass = { "not-started": "badge-not-started", "in-progress": "badge-in-progress", "completed": "badge-completed" };

  const blockClasses = [
    "roadmap-block",
    isQuest ? "current-quest-block" : "",
    status === "completed" ? "completed-block" : ""
  ].filter(Boolean).join(" ");

  // Group tasks by type
  const typeOrder = ["course", "lab", "skill", "project", "result"];
  const typeLabels = { course: "Courses / Platforms", lab: "Labs", skill: "Skills to Learn", project: "Projects & Labs", result: "Results" };
  const grouped = {};
  for (const type of typeOrder) {
    const tasks = block.tasks.filter(t => t.type === type);
    if (tasks.length) grouped[type] = tasks;
  }

  const taskGroupsHtml = Object.entries(grouped).map(([type, tasks]) => `
    <div class="task-group">
      <div class="task-group-label">${typeLabels[type] || type}</div>
      <div class="task-list">
        ${tasks.map(task => renderTaskItem(task)).join("")}
      </div>
    </div>
  `).join("");

  const doneCount  = block.tasks.filter(t => checkedTasks.has(t.id)).length;
  const totalCount = block.tasks.length;

  return `
    <div class="roadmap-block ${blockClasses}" id="block-${block.id}">
      <div class="block-header" onclick="toggleCollapse('${block.id}')">
        <span class="block-toggle ${isCollapsed ? "" : "open"}">${isCollapsed ? "▶" : "▼"}</span>
        <div class="block-title-area">
          <div class="block-title">${escHtml(block.title)}</div>
          <div class="block-progress-line">
            <span class="block-progress-text">${doneCount}/${totalCount} tasks · ${progress}%</span>
            <div class="block-progress-bar">
              <div class="progress-bar-track">
                <div class="progress-bar-fill ${progress === 100 ? "complete" : ""}" style="width:${progress}%"></div>
              </div>
            </div>
          </div>
        </div>
        <span class="block-status-badge ${statusBadgeClass[status]}">${statusLabels[status]}</span>
      </div>
      <div class="block-body ${isCollapsed ? "collapsed" : ""}">
        ${taskGroupsHtml}
      </div>
    </div>
  `;
}

function renderTaskItem(task) {
  const checked = checkedTasks.has(task.id);
  return `
    <div class="task-item ${checked ? "checked" : ""}">
      <input type="checkbox" class="task-checkbox" id="cb-${task.id}"
             ${checked ? "checked" : ""}
             onchange="toggleTask('${task.id}')">
      <span class="type-badge type-${task.type}">${task.type}</span>
      <label class="task-label" for="cb-${task.id}">${escHtml(task.title)}</label>
      <span class="task-hours">${task.estimatedHours}h</span>
    </div>
  `;
}

// ── INTERACTIONS ─────────────────────────────────────────────
function toggleTask(taskId) {
  if (checkedTasks.has(taskId)) {
    checkedTasks.delete(taskId);
  } else {
    checkedTasks.add(taskId);
    showToast("Task completed! +XP", "success");
  }
  saveProgress();
  renderAll();
}

function toggleCollapse(blockId) {
  if (collapsedBlocks.has(blockId)) {
    collapsedBlocks.delete(blockId);
  } else {
    collapsedBlocks.add(blockId);
  }
  saveCollapsed();
  renderRoadmap();
  renderSidebar();
}

function scrollToBlock(blockId) {
  const el = document.getElementById("block-" + blockId);
  if (el) {
    // If collapsed, expand first
    if (collapsedBlocks.has(blockId)) {
      collapsedBlocks.delete(blockId);
      saveCollapsed();
      renderRoadmap();
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function markCurrentTaskDone() {
  const q = getCurrentQuest();
  if (!q || !q.task) {
    showToast("No current task to mark done", "info");
    return;
  }
  checkedTasks.add(q.task.id);
  saveProgress();
  renderAll();
  showToast(`Done: ${q.task.title}`, "success");
}

function resetProgress() {
  if (!confirm("Reset ALL progress? This will uncheck all tasks.")) return;
  checkedTasks.clear();
  saveProgress();
  renderAll();
  showToast("Progress reset", "info");
}

function collapseAll() {
  roadmapData.forEach(b => collapsedBlocks.add(b.id));
  saveCollapsed();
  renderRoadmap();
}

function expandAll() {
  collapsedBlocks.clear();
  saveCollapsed();
  renderRoadmap();
}

// ── EXPORT / IMPORT PROGRESS ─────────────────────────────────
function exportProgress() {
  const data = { checkedTasks: [...checkedTasks], exportedAt: new Date().toISOString() };
  downloadJSON(data, "cyber-roadmap-progress.json");
  showToast("Progress exported", "success");
}

function importProgress() {
  pickFile(json => {
    try {
      const data = JSON.parse(json);
      if (!Array.isArray(data.checkedTasks)) throw new Error("Invalid format");
      checkedTasks = new Set(data.checkedTasks);
      saveProgress();
      renderAll();
      showToast("Progress imported", "success");
    } catch {
      showToast("Invalid progress file", "error");
    }
  });
}

// ── EXPORT / IMPORT FULL DATA ─────────────────────────────────
function exportFullData() {
  const data = {
    roadmapData,
    checkedTasks: [...checkedTasks],
    collapsedBlocks: [...collapsedBlocks],
    settings,
    exportedAt: new Date().toISOString()
  };
  downloadJSON(data, "cyber-roadmap-full.json");
  showToast("Full data exported", "success");
}

function importFullData() {
  pickFile(json => {
    try {
      const data = JSON.parse(json);
      if (!validateImportData(data)) throw new Error("Invalid data structure");
      if (!confirm("Import full data? This will overwrite your current roadmap and progress.")) return;
      roadmapData     = data.roadmapData;
      checkedTasks    = new Set(data.checkedTasks || []);
      collapsedBlocks = new Set(data.collapsedBlocks || []);
      settings        = data.settings || settings;
      saveRoadmapData();
      saveProgress();
      saveCollapsed();
      saveSettings();
      renderAll();
      renderAdminPanel();
      showToast("Full data imported", "success");
    } catch (e) {
      showToast("Import failed: " + e.message, "error");
    }
  });
}

function validateImportData(data) {
  if (!data) return false;
  if (!Array.isArray(data.roadmapData)) return false;
  for (const block of data.roadmapData) {
    if (!block.id || !block.title || !Array.isArray(block.tasks)) return false;
  }
  return true;
}

// ── RESET ─────────────────────────────────────────────────────
function resetRoadmapToDefault() {
  if (!confirm("Reset roadmap to default? This will remove all custom blocks and reset progress.")) return;
  roadmapData = JSON.parse(JSON.stringify(defaultRoadmapData));
  checkedTasks.clear();
  collapsedBlocks.clear();
  saveRoadmapData();
  saveProgress();
  saveCollapsed();
  renderAll();
  renderAdminPanel();
  showToast("Roadmap reset to default", "info");
}

function clearProgressOnly() {
  if (!confirm("Clear all progress? Tasks will remain but all checkboxes will be unchecked.")) return;
  checkedTasks.clear();
  saveProgress();
  renderAll();
  showToast("Progress cleared", "info");
}

// ── BLOCK OPERATIONS ─────────────────────────────────────────
function addBlock(title) {
  if (!title.trim()) { showToast("Block title required", "error"); return; }
  const id = ensureUniqueId(generateIdFromTitle(title));
  roadmapData.push({ id, title: title.trim(), tasks: [] });
  saveRoadmapData();
  renderAll();
  renderAdminPanel();
  showToast(`Block "${title}" added`, "success");
}

function deleteBlock(blockId) {
  if (!confirm("Delete this block and all its tasks?")) return;
  roadmapData = roadmapData.filter(b => b.id !== blockId);
  if (adminEditingBlockId === blockId) adminEditingBlockId = null;
  saveRoadmapData();
  renderAll();
  renderAdminPanel();
  showToast("Block deleted", "info");
}

function moveBlockUp(blockId) {
  const i = roadmapData.findIndex(b => b.id === blockId);
  if (i <= 0) return;
  [roadmapData[i - 1], roadmapData[i]] = [roadmapData[i], roadmapData[i - 1]];
  saveRoadmapData();
  renderAll();
  renderAdminPanel();
}

function moveBlockDown(blockId) {
  const i = roadmapData.findIndex(b => b.id === blockId);
  if (i < 0 || i >= roadmapData.length - 1) return;
  [roadmapData[i], roadmapData[i + 1]] = [roadmapData[i + 1], roadmapData[i]];
  saveRoadmapData();
  renderAll();
  renderAdminPanel();
}

function editBlock(blockId) {
  adminEditingBlockId = blockId;
  renderAdminPanel();
  // scroll to editor
  setTimeout(() => {
    const el = document.getElementById("block-editor-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, 50);
}

function saveBlockTitle(blockId) {
  const input = document.getElementById("edit-block-title");
  if (!input || !input.value.trim()) { showToast("Title required", "error"); return; }
  const block = roadmapData.find(b => b.id === blockId);
  if (block) {
    block.title = input.value.trim();
    saveRoadmapData();
    renderAll();
    renderAdminPanel();
    showToast("Block saved", "success");
  }
}

// ── TASK OPERATIONS ──────────────────────────────────────────
function addTask(blockId) {
  const titleEl = document.getElementById("new-task-title");
  const typeEl  = document.getElementById("new-task-type");
  const hoursEl = document.getElementById("new-task-hours");

  const title = titleEl.value.trim();
  const type  = typeEl.value;
  const hours = parseFloat(hoursEl.value);

  if (!title) { showToast("Task title required", "error"); return; }
  if (isNaN(hours) || hours <= 0) { showToast("Valid estimated hours required", "error"); return; }

  const block = roadmapData.find(b => b.id === blockId);
  if (!block) return;

  const id = ensureUniqueId(blockId + "-task-" + Date.now());
  block.tasks.push({ id, title, type, estimatedHours: hours });

  titleEl.value = "";
  hoursEl.value = "";

  saveRoadmapData();
  renderAll();
  renderAdminPanel();
  showToast("Task added", "success");
}

function deleteTask(blockId, taskId) {
  const block = roadmapData.find(b => b.id === blockId);
  if (!block) return;
  block.tasks = block.tasks.filter(t => t.id !== taskId);
  checkedTasks.delete(taskId);
  saveRoadmapData();
  saveProgress();
  renderAll();
  renderAdminPanel();
  showToast("Task deleted", "info");
}

function saveTask(blockId, taskId) {
  const block = roadmapData.find(b => b.id === blockId);
  if (!block) return;
  const task = block.tasks.find(t => t.id === taskId);
  if (!task) return;

  const titleEl = document.getElementById(`task-title-${taskId}`);
  const typeEl  = document.getElementById(`task-type-${taskId}`);
  const hoursEl = document.getElementById(`task-hours-${taskId}`);
  const chkEl   = document.getElementById(`task-checked-${taskId}`);

  if (!titleEl.value.trim()) { showToast("Task title required", "error"); return; }
  const h = parseFloat(hoursEl.value);
  if (isNaN(h) || h <= 0) { showToast("Valid hours required", "error"); return; }

  task.title = titleEl.value.trim();
  task.type  = typeEl.value;
  task.estimatedHours = h;
  if (chkEl.checked) checkedTasks.add(taskId); else checkedTasks.delete(taskId);

  saveRoadmapData();
  saveProgress();
  renderAll();
  showToast("Task saved", "success");
}

function moveTaskUp(blockId, taskId) {
  const block = roadmapData.find(b => b.id === blockId);
  if (!block) return;
  const i = block.tasks.findIndex(t => t.id === taskId);
  if (i <= 0) return;
  [block.tasks[i - 1], block.tasks[i]] = [block.tasks[i], block.tasks[i - 1]];
  saveRoadmapData();
  renderAll();
  renderAdminPanel();
}

function moveTaskDown(blockId, taskId) {
  const block = roadmapData.find(b => b.id === blockId);
  if (!block) return;
  const i = block.tasks.findIndex(t => t.id === taskId);
  if (i < 0 || i >= block.tasks.length - 1) return;
  [block.tasks[i], block.tasks[i + 1]] = [block.tasks[i + 1], block.tasks[i]];
  saveRoadmapData();
  renderAll();
  renderAdminPanel();
}

// ── ADMIN PANEL RENDER ────────────────────────────────────────
function renderAdminPanel() {
  const body = document.getElementById("admin-body");
  const editingBlock = adminEditingBlockId ? roadmapData.find(b => b.id === adminEditingBlockId) : null;

  body.innerHTML = `
    <!-- Settings -->
    <div class="admin-section">
      <div class="admin-section-title">Roadmap Settings</div>
      <div class="form-group">
        <label class="form-label">Final Goal</label>
        <input class="form-input" id="setting-goal" value="${escHtml(settings.finalGoal)}" placeholder="Final Goal" />
      </div>
      <button class="btn btn-primary btn-sm" onclick="saveGoalSetting()">Save Settings</button>
    </div>

    <!-- Add Block -->
    <div class="admin-section">
      <div class="admin-section-title">Add New Block</div>
      <div class="form-group">
        <label class="form-label">Block Title</label>
        <input class="form-input" id="new-block-title" placeholder="e.g. Cloud Security" />
      </div>
      <button class="btn btn-primary btn-sm" onclick="addBlockFromAdmin()">Add Block</button>
    </div>

    <!-- Block list -->
    <div class="admin-section">
      <div class="admin-section-title">Manage Blocks (${roadmapData.length})</div>
      <div class="admin-block-list">
        ${roadmapData.map((block, idx) => `
          <div class="admin-block-item">
            <div class="admin-block-info">
              <div class="admin-block-name">${escHtml(block.title)}</div>
              <div class="admin-block-meta">${block.tasks.length} tasks · ${block.id}</div>
            </div>
            <div class="admin-block-actions">
              <button class="btn btn-ghost btn-xs" title="Move Up" onclick="moveBlockUp('${block.id}')"
                ${idx === 0 ? "disabled" : ""}>↑</button>
              <button class="btn btn-ghost btn-xs" title="Move Down" onclick="moveBlockDown('${block.id}')"
                ${idx === roadmapData.length - 1 ? "disabled" : ""}>↓</button>
              <button class="btn btn-secondary btn-xs" onclick="editBlock('${block.id}')">Edit</button>
              <button class="btn btn-danger btn-xs" onclick="deleteBlock('${block.id}')">Del</button>
            </div>
          </div>
        `).join("")}
        ${roadmapData.length === 0 ? '<p style="color:var(--text-muted);font-size:12px;padding:8px 0">No blocks yet. Add one above.</p>' : ""}
      </div>
    </div>

    <!-- Block editor -->
    ${editingBlock ? `
    <div class="admin-section" id="block-editor-section">
      <div class="admin-section-title">Editing: ${escHtml(editingBlock.title)}</div>
      <div class="block-editor">
        <div class="form-group">
          <label class="form-label">Block Title</label>
          <input class="form-input" id="edit-block-title" value="${escHtml(editingBlock.title)}" />
        </div>
        <div class="form-group">
          <label class="form-label">Block ID</label>
          <input class="form-input" value="${escHtml(editingBlock.id)}" disabled style="opacity:0.5" />
        </div>
        <button class="btn btn-primary btn-sm" onclick="saveBlockTitle('${editingBlock.id}')">Save Title</button>
        <button class="btn btn-ghost btn-sm" onclick="cancelEditBlock()" style="margin-left:6px">Cancel</button>

        <div style="margin-top:16px">
          <div class="admin-section-title" style="margin-bottom:8px">Tasks (${editingBlock.tasks.length})</div>
          <div class="task-editor-list">
            ${editingBlock.tasks.map((task, ti) => `
              <div class="task-editor-item">
                <div class="task-editor-row">
                  <input class="form-input task-editor-title-input" id="task-title-${task.id}"
                         value="${escHtml(task.title)}" placeholder="Task title" />
                  <select class="form-select task-editor-type-select" id="task-type-${task.id}">
                    ${["course","skill","lab","project","result"].map(t =>
                      `<option value="${t}" ${task.type === t ? "selected" : ""}>${t}</option>`
                    ).join("")}
                  </select>
                  <input type="number" class="form-input task-editor-hours-input" id="task-hours-${task.id}"
                         value="${task.estimatedHours}" min="0.5" step="0.5" />
                  <label style="display:flex;align-items:center;gap:4px;font-size:11px;color:var(--text-secondary);flex-shrink:0">
                    <input type="checkbox" id="task-checked-${task.id}" ${checkedTasks.has(task.id) ? "checked" : ""} />
                    Done
                  </label>
                  <div class="task-editor-actions">
                    <button class="btn btn-ghost btn-xs" onclick="moveTaskUp('${editingBlock.id}','${task.id}')"
                      ${ti === 0 ? "disabled" : ""}>↑</button>
                    <button class="btn btn-ghost btn-xs" onclick="moveTaskDown('${editingBlock.id}','${task.id}')"
                      ${ti === editingBlock.tasks.length - 1 ? "disabled" : ""}>↓</button>
                    <button class="btn btn-success btn-xs" onclick="saveTask('${editingBlock.id}','${task.id}')">Save</button>
                    <button class="btn btn-danger btn-xs" onclick="deleteTask('${editingBlock.id}','${task.id}')">Del</button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
          <!-- Add task form -->
          <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-sm);padding:12px;margin-top:8px">
            <div style="font-size:11px;color:var(--text-muted);margin-bottom:8px;text-transform:uppercase;letter-spacing:.06em">Add Task</div>
            <div class="form-group">
              <label class="form-label">Task Title</label>
              <input class="form-input" id="new-task-title" placeholder="Task title" />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Type</label>
                <select class="form-select" id="new-task-type">
                  <option value="course">course</option>
                  <option value="skill">skill</option>
                  <option value="lab">lab</option>
                  <option value="project">project</option>
                  <option value="result">result</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Est. Hours</label>
                <input type="number" class="form-input" id="new-task-hours" value="10" min="0.5" step="0.5" />
              </div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="addTask('${editingBlock.id}')">Add Task</button>
          </div>
        </div>
      </div>
    </div>
    ` : ""}

    <!-- Data management -->
    <div class="admin-section">
      <div class="admin-section-title">Data</div>
      <div class="form-actions">
        <button class="btn btn-secondary btn-sm" onclick="exportFullData()">Export Full JSON</button>
        <button class="btn btn-secondary btn-sm" onclick="importFullData()">Import Full JSON</button>
      </div>
    </div>

    <!-- Danger Zone -->
    <div class="admin-section">
      <div class="danger-zone">
        <div class="danger-zone-title">⚠ Danger Zone</div>
        <div class="danger-zone-actions">
          <button class="btn btn-danger btn-sm" onclick="clearProgressOnly()">Clear Progress Only</button>
          <button class="btn btn-danger btn-sm" onclick="resetRoadmapToDefault()">Reset Roadmap to Default</button>
        </div>
      </div>
    </div>
  `;
}

function saveGoalSetting() {
  const val = document.getElementById("setting-goal").value.trim();
  if (!val) { showToast("Goal cannot be empty", "error"); return; }
  settings.finalGoal = val;
  saveSettings();
  renderHeader();
  showToast("Settings saved", "success");
}

function addBlockFromAdmin() {
  const input = document.getElementById("new-block-title");
  if (!input) return;
  addBlock(input.value);
  input.value = "";
}

function cancelEditBlock() {
  adminEditingBlockId = null;
  renderAdminPanel();
}

// ── OPEN / CLOSE ADMIN ────────────────────────────────────────
function openAdmin() {
  renderAdminPanel();
  document.getElementById("admin-drawer").classList.add("open");
  document.getElementById("admin-overlay").classList.add("active");
}

function closeAdmin() {
  document.getElementById("admin-drawer").classList.remove("open");
  document.getElementById("admin-overlay").classList.remove("active");
}

// ── FILTERS ──────────────────────────────────────────────────
function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  renderRoadmap();
}

// ── UTILITIES ─────────────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function generateIdFromTitle(title) {
  return title.trim().toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function ensureUniqueId(base) {
  const existing = new Set(roadmapData.map(b => b.id));
  if (!existing.has(base)) return base;
  let i = 2;
  while (existing.has(`${base}-${i}`)) i++;
  return `${base}-${i}`;
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function pickFile(callback) {
  const input = document.createElement("input");
  input.type  = "file";
  input.accept = ".json";
  input.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => callback(ev.target.result);
    reader.readAsText(file);
  };
  input.click();
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3100);
}

// ── EVENT LISTENERS ──────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  // Load state
  const saved = loadRoadmapData();
  roadmapData = saved || JSON.parse(JSON.stringify(defaultRoadmapData));
  checkedTasks    = loadProgress();
  collapsedBlocks = loadCollapsed();
  const savedSettings = loadSettings();
  if (savedSettings) settings = savedSettings;

  // Initial render
  renderAll();

  // Header buttons
  document.getElementById("btn-admin-open").addEventListener("click", openAdmin);
  document.getElementById("btn-admin-close").addEventListener("click", closeAdmin);
  document.getElementById("admin-overlay").addEventListener("click", closeAdmin);

  document.getElementById("btn-collapse-all").addEventListener("click", collapseAll);
  document.getElementById("btn-expand-all").addEventListener("click", expandAll);
  document.getElementById("btn-mark-done").addEventListener("click", markCurrentTaskDone);

  document.getElementById("btn-export-progress").addEventListener("click", exportProgress);
  document.getElementById("btn-import-progress").addEventListener("click", importProgress);
  document.getElementById("btn-reset-progress").addEventListener("click", resetProgress);

  // Filters
  document.getElementById("filter-btns").addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (btn) setFilter(btn.dataset.filter);
  });
});
