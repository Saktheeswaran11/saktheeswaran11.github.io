import {
  PROFILE,
  SKILL_CATEGORIES,
  EXPERIENCES,
  PROJECTS,
  EDUCATION,
  CERTIFICATIONS,
  ACHIEVEMENTS,
} from './portfolioData';

export const QUICK_PROMPTS = [
  'What are your skills?',
  'Tell me about your internships',
  'What projects have you built?',
  'What is your education?',
  'Show certifications & achievements',
  'How can I contact you?',
];

function matchAny(text, words) {
  return words.some((w) => text.includes(w));
}

export function getPortfolioReply(rawInput) {
  const q = rawInput.trim().toLowerCase();

  if (!q) {
    return {
      text: `Ask me anything about ${PROFILE.name}'s skills, internships, projects, education, certifications, or contact details.`,
      action: null,
    };
  }

  // Greetings
  if (/^(hi|hello|hey|hai|hii|greetings|good (morning|afternoon|evening))\b/.test(q)) {
    return {
      text: `Hi! I'm ${PROFILE.name}'s portfolio assistant. I can answer questions strictly based on his resume — try asking about his skills, internships at SmartDV and Tessolve, projects, education, or contact info.`,
      action: null,
    };
  }

  // Resume / CV
  if (matchAny(q, ['resume', 'cv', 'download'])) {
    return {
      text: `You can download ${PROFILE.name}'s latest resume PDF directly using the button below.`,
      action: { type: 'download', label: 'Download Resume PDF' },
    };
  }

  // Specific projects
  if (matchAny(q, ['water', 'turbidity', 'ph ', 'tds', 'decision tree', 'firebase'])) {
    const p = PROJECTS[0];
    return {
      text: `**${p.title}**\n${p.description}\n\nTech Stack: ${p.tech.join(', ')}.`,
      action: { type: 'scroll', target: '#projects', label: 'View Projects' },
    };
  }

  if (matchAny(q, ['accident', 'gsm', 'alert', 'vibration', 'motion sensor', 'road'])) {
    const p = PROJECTS[1];
    return {
      text: `**${p.title}**\n${p.description}\n\nTech Stack: ${p.tech.join(', ')}.`,
      action: { type: 'scroll', target: '#projects', label: 'View Projects' },
    };
  }

  if (matchAny(q, ['task management', 'spring boot', 'admin dashboard', 'postman'])) {
    const p = PROJECTS[2];
    return {
      text: `**${p.title}**\n${p.description}\n\nTech Stack: ${p.tech.join(', ')}.`,
      action: { type: 'scroll', target: '#projects', label: 'View Projects' },
    };
  }

  // General Projects
  if (matchAny(q, ['project', 'built', 'portfolio', 'work', 'build'])) {
    const summary = PROJECTS.map((p, i) => `${i + 1}. ${p.title} (${p.tech.join(', ')})`).join('\n');
    return {
      text: `${PROFILE.name} has built 3 key projects listed on his resume:\n\n${summary}\n\nAsk about any project by name for full details!`,
      action: { type: 'scroll', target: '#projects', label: 'Jump to Projects' },
    };
  }

  // Specific internships
  if (matchAny(q, ['smartdv', 'asic', 'systemverilog', 'rtl', 'testbench'])) {
    const e = EXPERIENCES[0];
    return {
      text: `**${e.company} — ${e.role}** (${e.duration}, ${e.mode})\n${e.highlights
        .map((h) => `• ${h.title}: ${h.detail}`)
        .join('\n')}`,
      action: { type: 'scroll', target: '#experience', label: 'View Experience' },
    };
  }

  if (matchAny(q, ['tessolve', 'proteus', 'debugging'])) {
    const e = EXPERIENCES[1];
    return {
      text: `**${e.company} — ${e.role}** (${e.duration}, ${e.mode})\n${e.highlights
        .map((h) => `• ${h.title}: ${h.detail}`)
        .join('\n')}`,
      action: { type: 'scroll', target: '#experience', label: 'View Experience' },
    };
  }

  // General Experience
  if (matchAny(q, ['intern', 'experience', 'company', 'companies', 'job', 'career history'])) {
    const list = EXPERIENCES.map(
      (e) => `• ${e.company} — ${e.role} (${e.duration}, ${e.mode})`
    ).join('\n');
    return {
      text: `${PROFILE.name} has completed 2 remote engineering internships:\n\n${list}\n\nAsk about SmartDV or Tessolve for his specific responsibilities.`,
      action: { type: 'scroll', target: '#experience', label: 'Jump to Experience' },
    };
  }

  // Skills & Technologies
  if (
    matchAny(q, [
      'skill',
      'tech',
      'stack',
      'language',
      'tool',
      'protocol',
      'database',
      'microcontroller',
      'embedded',
      'esp32',
      'arduino',
      'java',
      'python',
      'mysql',
      'rtos',
      'iot',
      'html',
      'css',
      'i2c',
      'spi',
      'uart',
      'can',
      'blynk',
      'git',
      'know',
    ])
  ) {
    const summary = SKILL_CATEGORIES.map(
      (cat) => `• ${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`
    ).join('\n');
    return {
      text: `Here are the technical skills listed on ${PROFILE.name}'s resume:\n\n${summary}`,
      action: { type: 'scroll', target: '#skills', label: 'Jump to Skills' },
    };
  }

  // Education
  if (
    matchAny(q, [
      'education',
      'college',
      'degree',
      'study',
      'school',
      'gpa',
      'cgpa',
      'percentage',
      'hsc',
      'sslc',
      'kongunadu',
      'joseph',
      'ramanathapuram',
      'tiruchirapalli',
      'trichy',
      'graduate',
      'graduation',
    ])
  ) {
    const list = EDUCATION.map(
      (e) => `• ${e.degree} — ${e.institution}, ${e.location} (${e.period}) | ${e.scoreLabel}: ${e.score}`
    ).join('\n');
    return {
      text: `Academic background:\n\n${list}`,
      action: { type: 'scroll', target: '#education', label: 'Jump to Education' },
    };
  }

  // Certifications
  if (matchAny(q, ['certif', 'nptel', 'course'])) {
    const list = CERTIFICATIONS.map((c) => `• ${c.title} (${c.issuer})`).join('\n');
    return {
      text: `Certifications listed on ${PROFILE.name}'s resume:\n\n${list}`,
      action: { type: 'scroll', target: '#credentials', label: 'View Credentials' },
    };
  }

  // Achievements
  if (matchAny(q, ['achieve', 'award', 'star', 'dsa', 'hackerrank', 'quiz', 'symposium', 'rank'])) {
    const list = ACHIEVEMENTS.map((a) => `• ${a.title} — ${a.org}`).join('\n');
    return {
      text: `Key achievements:\n\n${list}`,
      action: { type: 'scroll', target: '#credentials', label: 'View Credentials' },
    };
  }

  // Contact
  if (
    matchAny(q, [
      'contact',
      'email',
      'mail',
      'phone',
      'mobile',
      'call',
      'linkedin',
      'github',
      'reach',
      'hire',
      'connect',
    ])
  ) {
    return {
      text: `You can reach ${PROFILE.name} directly at:\n\n• Email: ${PROFILE.email}\n• Phone: ${PROFILE.phone}\n• LinkedIn: ${PROFILE.linkedinLabel}\n• GitHub: ${PROFILE.githubLabel}`,
      action: { type: 'scroll', target: '#contact', label: 'Go to Contact' },
    };
  }

  // About / Who / Objective
  if (matchAny(q, ['who', 'about', 'saktheeswaran', 'yourself', 'objective', 'intro', 'summary', 'location', 'where'])) {
    return {
      text: `${PROFILE.name} is a ${PROFILE.headline} from ${PROFILE.location}, currently pursuing B.E. in Electronics and Communication Engineering (2022–2026) at Kongunadu College of Engineering and Technology.\n\nObjective: ${PROFILE.objective}`,
      action: { type: 'scroll', target: '#about', label: 'About Me' },
    };
  }

  // Honest fallback for unstated details
  return {
    text: `That detail isn't included on ${PROFILE.name}'s resume. I only answer from his verified portfolio data (skills, internships, projects, education, certifications, achievements, and contact info). Feel free to reach out to him directly at ${PROFILE.email}.`,
    action: { type: 'scroll', target: '#contact', label: 'Contact Saktheeswaran' },
  };
}
