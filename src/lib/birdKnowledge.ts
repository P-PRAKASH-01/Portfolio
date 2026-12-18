import {
  CERTIFICATES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { TIMELINE_MILESTONES } from "@/data/timeline";

export interface BotAction {
  label: string;
  type: "scroll" | "link" | "theme" | "command";
  target: string;
}

export interface BotReply {
  text: string;
  actions?: BotAction[];
}

export interface BirdCommand {
  command: string;
  description: string;
}

export const BIRD_COMMANDS: BirdCommand[] = [
  { command: "/about", description: "About Prakash & education" },
  { command: "/projects", description: "Browse featured projects" },
  { command: "/skills", description: "Languages, frameworks & tools" },
  { command: "/experience", description: "Experience & 2027 goals" },
  { command: "/certificates", description: "Certifications & hackathons" },
  { command: "/contact", description: "Email & social links" },
  { command: "/resume", description: "Open Resume (PDF)" },
  { command: "/theme", description: "Toggle Light / Dark mode" },
  { command: "/help", description: "Show all commands" },
];

export const STARTER_CHIPS: { label: string; query: string }[] = [
  { label: "About", query: "/about" },
  { label: "Projects", query: "/projects" },
  { label: "Skills", query: "/skills" },
  { label: "Contact", query: "/contact" },
];

function formatHelpReply(): BotReply {
  const list = BIRD_COMMANDS.map((c) => `${c.command} — ${c.description}`).join(
    "\n"
  );
  return {
    text: `Here are the commands I understand:\n\n${list}\n\nYou can also ask me naturally — like "What AI projects has Prakash built?" or "How do I contact him?"`,
    actions: [
      { label: "Work", type: "scroll", target: "#projects" },
      { label: "About", type: "scroll", target: "#experience" },
      { label: "Contact", type: "scroll", target: "#contact" },
    ],
  };
}

function formatAboutReply(): BotReply {
  return {
    text: `${PERSONAL_INFO.name} is a ${PERSONAL_INFO.role} based in ${PERSONAL_INFO.location}, pursuing ${PERSONAL_INFO.education}.\n\n${PERSONAL_INFO.focus}\n\nStatus: ${PERSONAL_INFO.status}.`,
    actions: [
      { label: "Go to About", type: "scroll", target: "#about" },
      { label: "View Experience", type: "scroll", target: "#experience" },
      { label: "Open Resume", type: "link", target: PERSONAL_INFO.resumePath },
    ],
  };
}

function formatProjectsReply(): BotReply {
  const summary = PROJECTS.map(
    (p, idx) => `${idx + 1}. ${p.name} (${p.category})`
  ).join("\n");
  return {
    text: `Prakash has ${PROJECTS.length} projects featured on this site:\n\n${summary}\n\nAsk about any project by name (e.g., "PrepHub" or "Engine Twin"), or jump to Work!`,
    actions: [
      { label: "Jump to Work", type: "scroll", target: "#projects" },
      { label: "GitHub", type: "link", target: PERSONAL_INFO.socials.github },
    ],
  };
}

function formatSkillsReply(): BotReply {
  const lines = SKILL_CATEGORIES.map(
    (cat) => `${cat.title}: ${cat.skills.map((s) => s.tech).join(", ")}`
  ).join("\n");
  return {
    text: `Here is Prakash's tech stack:\n\n${lines}`,
    actions: [
      { label: "Jump to Skills", type: "scroll", target: "#skills" },
      { label: "See Work", type: "scroll", target: "#projects" },
    ],
  };
}

function formatExperienceReply(): BotReply {
  const lines = TIMELINE_MILESTONES.map(
    (m) => `• ${m.year} (${m.badge}): ${m.title}`
  ).join("\n");
  return {
    text: `Prakash's experience & goals:\n\n${lines}`,
    actions: [
      { label: "Jump to Experience", type: "scroll", target: "#experience" },
      { label: "Certificates", type: "scroll", target: "#certificates" },
    ],
  };
}

function formatCertificatesReply(): BotReply {
  const recent = CERTIFICATES.slice(0, 4)
    .map((c) => `• ${c.title} — ${c.issuer} (${c.year})`)
    .join("\n");
  return {
    text: `Prakash holds ${CERTIFICATES.length} verified certificates, including:\n\n${recent}\n...and more in the Certificates section!`,
    actions: [
      { label: "Jump to Certificates", type: "scroll", target: "#certificates" },
    ],
  };
}

function formatContactReply(): BotReply {
  return {
    text: `You can reach ${PERSONAL_INFO.name} directly:\n\n• Email: ${PERSONAL_INFO.email}\n• Location: ${PERSONAL_INFO.location}\n• Status: ${PERSONAL_INFO.status}`,
    actions: [
      { label: "Contact Form", type: "scroll", target: "#contact" },
      { label: "LinkedIn", type: "link", target: PERSONAL_INFO.socials.linkedin },
      { label: "GitHub", type: "link", target: PERSONAL_INFO.socials.github },
    ],
  };
}

function formatResumeReply(): BotReply {
  return {
    text: `Here is ${PERSONAL_INFO.name}'s latest Resume (PDF).`,
    actions: [
      { label: "Open Resume PDF", type: "link", target: PERSONAL_INFO.resumePath },
      { label: "View Experience", type: "scroll", target: "#experience" },
    ],
  };
}

function findMatchingProject(q: string) {
  return PROJECTS.find((p) => {
    const nameLower = p.name.toLowerCase();
    const idLower = p.id.toLowerCase();
    return (
      q.includes(idLower) ||
      q.includes(nameLower) ||
      nameLower
        .split(/[\s\-:]+/)
        .some((word) => word.length > 3 && q.includes(word))
    );
  });
}

export function getBirdReply(
  rawInput: string,
  currentTheme: "light" | "dark"
): BotReply {
  const q = rawInput.trim().toLowerCase();

  if (!q) return formatHelpReply();

  if (q === "/help" || q === "help" || q === "commands") return formatHelpReply();
  if (q === "/about" || q === "/me") return formatAboutReply();
  if (q === "/projects" || q === "/work") return formatProjectsReply();
  if (q === "/skills" || q === "/stack") return formatSkillsReply();
  if (q === "/experience" || q === "/timeline") return formatExperienceReply();
  if (q === "/certificates" || q === "/certs" || q === "/credentials")
    return formatCertificatesReply();
  if (q === "/contact" || q === "/hire") return formatContactReply();
  if (q === "/resume" || q === "/cv") return formatResumeReply();
  if (q === "/theme") {
    const nextLabel = currentTheme === "dark" ? "Light Mode" : "Dark Mode";
    return {
      text: `Currently in ${currentTheme === "dark" ? "Dark" : "Light"} mode. Tap below to switch to ${nextLabel}!`,
      actions: [{ label: `Switch to ${nextLabel}`, type: "theme", target: "toggle" }],
    };
  }

  const matchedProject = findMatchingProject(q);
  if (matchedProject) {
    const stackNames = matchedProject.tech.slice(0, 5).join(", ") || matchedProject.category;
    const actions: BotAction[] = [
      { label: "View in Work", type: "scroll", target: "#projects" },
    ];
    if (matchedProject.github) {
      actions.push({ label: "GitHub", type: "link", target: matchedProject.github });
    }
    if (matchedProject.live && /^https?:\/\//.test(matchedProject.live)) {
      actions.push({ label: "Live Demo", type: "link", target: matchedProject.live });
    }
    return {
      text: `${matchedProject.name} (${matchedProject.category})\n\n${matchedProject.description}\n\nTech stack: ${stackNames}.`,
      actions,
    };
  }

  if (/^(hi|hello|hey|yo|hola|namaste|chirp)\b/.test(q)) {
    return {
      text: `Hey there! I'm Pixel, ${PERSONAL_INFO.name}'s portfolio assistant. Ask me about his projects, skills, or experience, or pick a quick command below.`,
      actions: [
        { label: "About", type: "command", target: "/about" },
        { label: "Projects", type: "command", target: "/projects" },
        { label: "Skills", type: "command", target: "/skills" },
      ],
    };
  }

  if (/(about|who|prakash|bio|college|kpriet|student|education|degree)/.test(q))
    return formatAboutReply();
  if (/(resume|cv|pdf|download)/.test(q)) return formatResumeReply();
  if (/(project|work|built|portfolio|app|ai project|ml project)/.test(q))
    return formatProjectsReply();
  if (/(skill|stack|tech|language|python|java|react|tensorflow|figma|tailwind|supabase|firebase)/.test(q))
    return formatSkillsReply();
  if (/(experience|timeline|journey|internship|hackathon|collabspace|2024|2025|2026|2027|goal)/.test(q))
    return formatExperienceReply();
  if (/(cert|certificate|credential|aws|github|nptel|samsung|iitb|guvi)/.test(q))
    return formatCertificatesReply();
  if (/(contact|email|mail|hire|available|linkedin|github|reach)/.test(q))
    return formatContactReply();
  if (/(theme|dark|light|day|night)/.test(q)) {
    const nextLabel = currentTheme === "dark" ? "Light Mode" : "Dark Mode";
    return {
      text: `Currently in ${currentTheme === "dark" ? "Dark" : "Light"} mode.`,
      actions: [{ label: `Switch to ${nextLabel}`, type: "theme", target: "toggle" }],
    };
  }

  return {
    text: `I didn't catch that! Try asking about Prakash's projects, skills, experience, certificates, or contact info — or type /help.`,
    actions: [
      { label: "/help", type: "command", target: "/help" },
      { label: "Work", type: "scroll", target: "#projects" },
      { label: "Contact", type: "scroll", target: "#contact" },
    ],
  };
}
