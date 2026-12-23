export const PROFILE = {
  name: 'Saktheeswaran',
  initials: 'M',
  headline: 'Embedded Systems, IoT & ASIC Verification Engineer',
  tagline: 'Designing efficient, reliable, and scalable real-time hardware-software solutions.',
  objective:
    'To pursue a challenging and growth-oriented career where I can apply my knowledge of embedded systems, IoT technologies, and microcontroller-based development to design efficient, reliable, and scalable real-time solutions.',
  rotatingInterests: [
    'Embedded Systems & RTOS',
    'IoT & Real-Time Telemetry',
    'SAP & Cloud Integration',
    'ESP32 & Arduino Engineering',
  ],
  location: 'Tamil Nadu, India',
  email: 'saktheeswaran234@gmail.com',
  phone: '+91-9345327280',
  linkedin: 'https://www.linkedin.com/in/saktheeswaran-m',
  linkedinLabel: 'linkedin.com/saktheeswaran-m',
  github: 'https://github.com/saktheeswaran11',
  githubLabel: 'github.com/saktheeswaran11',
  resumeUrl: '/Saktheeswaran_Resume.pdf',
  resumeFileName: 'Saktheeswaran_Resume.pdf',
  profilePhoto: '/images/profile.jpg',
};

export const HIGHLIGHTS = [
  { label: 'B.E. ECE (2022–2026)', value: '7.35 GPA' },
  { label: 'HackerRank Java', value: '5-Star' },
  { label: 'DSA Problems Solved', value: '150+' },
  { label: 'Technical Internships', value: '2 Roles' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    accent: 'violet',
    items: [
      { name: 'Embedded C', note: 'Resume Core' },
      { name: 'Java', note: '5-Star HackerRank' },
      { name: 'Python', note: 'Used in ML Project' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    accent: 'blue',
    items: [
      { name: 'HTML', note: 'Resume Core' },
      { name: 'CSS', note: 'Resume Core' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    accent: 'purple',
    items: [
      { name: 'Spring Boot', note: 'Used in Project' },
      { name: 'Postman', note: 'API Testing (Project)' },
      { name: 'Firebase', note: 'Cloud Sync (Project)' },
    ],
  },
  {
    id: 'database',
    title: 'Database Technologies',
    icon: 'Database',
    accent: 'blue',
    items: [{ name: 'MySQL', note: 'Resume Core' }],
  },
  {
    id: 'embedded',
    title: 'Embedded Systems & Protocols',
    icon: 'Cpu',
    accent: 'violet',
    items: [
      { name: 'Arduino', note: 'Microcontroller' },
      { name: 'ESP32', note: 'Microcontroller' },
      { name: 'RTOS', note: 'Core Concept' },
      { name: 'IoT', note: 'Core Concept' },
      { name: 'I2C / SPI / UART / CAN', note: 'Protocols' },
      { name: 'SystemVerilog', note: 'Internship Experience' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools & Platforms',
    icon: 'Wrench',
    accent: 'purple',
    items: [
      { name: 'Git & GitHub', note: 'Version Control' },
      { name: 'Arduino IDE', note: 'Firmware' },
      { name: 'Blynk', note: 'IoT Platform' },
      { name: 'Proteus', note: 'Circuit Simulation' },
      { name: 'MS Office', note: 'Documentation' },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'smartdv',
    company: 'SmartDV Technologies',
    role: 'ASIC Design and Verification',
    duration: 'October 2025 – Feb 2026',
    mode: 'Remote',
    technologies: ['SystemVerilog', 'RTL Design', 'Simulation', 'Verification'],
    highlights: [
      {
        title: 'SystemVerilog',
        detail: 'Gained hands-on experience in digital design and verification.',
      },
      {
        title: 'ASIC Flow',
        detail: 'Learned RTL design, synthesis, simulation, and verification flow.',
      },
      {
        title: 'Verification',
        detail: 'Developed testbenches and performed functional verification of digital modules.',
      },
    ],
  },
  {
    id: 'tessolve',
    company: 'Tessolve Private Limited',
    role: 'Embedded Systems Intern',
    duration: 'November 2024 – May 2025',
    mode: 'Remote',
    technologies: ['Proteus', 'Embedded Systems', 'Sensor Validation', 'IoT Protocols'],
    highlights: [
      {
        title: 'Simulation',
        detail: 'Designed and simulated circuits using Proteus before hardware implementation.',
      },
      {
        title: 'Debugging',
        detail: 'Tested and validated sensor data and communication protocols.',
      },
      {
        title: 'IoT',
        detail: 'Gained experience in IoT integration and technical documentation.',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'water-quality',
    title: 'Smart Portable Water Quality Monitoring System',
    category: 'Embedded & IoT',
    summary:
      'Integrated multi-sensor water monitoring unit paired with a Decision Tree Classifier for real-time water quality classification.',
    description:
      'Developed a smart water quality monitoring system that measures key water parameters including pH, Turbidity, Total Dissolved Solids (TDS), Electrical Conductivity (EC), and Temperature using integrated sensors. Implemented a Machine Learning model (Decision Tree Classifier) to analyze sensor data and classify water conditions as Normal or Abnormal in real time.',
    image: '/images/water-quality.png',
    tech: ['Embedded C', 'Python', 'Firebase', 'ML (Decision Tree)'],
    features: [
      'Measures pH, Turbidity, TDS, Electrical Conductivity (EC), and Temperature',
      'Integrated sensor data acquisition on portable hardware',
      'Decision Tree Classifier model for automated water condition analysis',
      'Real-time Normal vs. Abnormal classification with Firebase integration',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'accident-alert',
    title: 'Accident Detection Emergency Alert System',
    category: 'Embedded & IoT',
    summary:
      'ESP32-based real-time road safety system that confirms impacts and dispatches instant GSM emergency alerts.',
    description:
      'Detects road accidents automatically using motion sensors and immediately sends emergency alerts to hospitals or emergency contacts using GSM communication, reducing response time and saving lives. Continuously monitors sudden impact, tilt, and abnormal vibration; if values exceed a predefined threshold, it confirms an accident and triggers alerts.',
    image: '/images/accident-alert.png',
    tech: ['ESP32', 'Embedded C', 'Arduino IDE', 'GSM'],
    features: [
      'Continuous monitoring of sudden impact, tilt, and abnormal vibration',
      'Threshold-based confirmation logic to minimize false triggers',
      'Instant GSM emergency alerts sent to hospitals or emergency contacts',
      'Engineered for faster emergency response times',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'task-management',
    title: 'Task Management System',
    category: 'Backend & Systems',
    summary:
      'Role-based task platform featuring an Admin Dashboard module for task workflows, user control, and backend logic.',
    description:
      'Built a role-based Task Management System using Spring Boot. Collaborated with a team and contributed to the Admin Dashboard module by implementing task management, user control, and backend logic to ensure efficient system operations.',
    image: '/images/task-management.png',
    tech: ['Spring Boot', 'Postman', 'MySQL'],
    features: [
      'Role-based access and structured Admin Dashboard module',
      'Task lifecycle management and user control logic',
      'Team-collaborated backend architecture powered by Spring Boot',
      'API verification via Postman and persistent MySQL storage',
    ],
    githubUrl: null,
    liveUrl: null,
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering — Electronics and Communication Engineering',
    institution: 'Kongunadu College of Engineering and Technology',
    location: 'Tiruchirapalli',
    period: 'October 2022 – April 2026',
    scoreLabel: 'GPA',
    score: '7.35',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'St. Joseph Higher Secondary School',
    location: 'Ramanathapuram',
    period: '2021 – 2022',
    scoreLabel: 'Percentage',
    score: '78%',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Government High School',
    location: 'Ramanathapuram',
    period: '2019 – 2020',
    scoreLabel: 'Percentage',
    score: '82%',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Java Basics',
    issuer: 'HackerRank',
    category: 'Programming',
  },
  {
    title: 'Industrial IoT 4.0',
    issuer: 'NPTEL',
    category: 'Embedded & IoT',
  },
];

export const ACHIEVEMENTS = [
  {
    title: '5-Star Rating in Java (Problem Solving)',
    org: 'HackerRank',
    category: 'Technical Achievement',
  },
  {
    title: '2nd Place in Technical Quiz',
    org: 'National Level Symposium',
    category: 'Academic Achievement',
  },
  {
    title: '150+ DSA Problems Solved',
    org: 'Multiple Coding Platforms',
    category: 'Technical Achievement',
  },
];
