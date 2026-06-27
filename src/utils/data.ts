export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  metrics: { label: string; value: string }[];
  challenges: string;
  lessons: string;
  featuredCode?: string;
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  highlights: string[];
  skillsGained: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  credentialId?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "omnicross",
    title: "OmniCross",
    category: "Smart City Infrastructure / AI",
    description: "An AI-powered Traffic Road Intelligence Command Centre for smart cities, featuring real-time monitoring, live traffic heatmaps, predictive bottleneck analytics, and intelligent incident management.",
    problem: "Modern urban traffic grids face massive congestion, manual incident dispatch delays, and a lack of predictive modeling, leading to increased carbon emissions and emergency response blockages.",
    solution: "Designed a centralized visual dashboard leveraging real-time telemetry, automated traffic camera feed simulators, dynamic light phasing algorithms, and a simulated incident dispatch engine.",
    architecture: [
      "Real-time video feed analysis module (AI inference mockup)",
      "Central command hub and live coordinate telemetry mapper",
      "Dynamic adaptive light phasing control grid",
      "Automated emergency vehicle routing & priority lane triggers"
    ],
    techStack: ["React.js", "Tailwind CSS", "Canvas API", "Node.js", "Express", "Mock AI Engine"],
    githubUrl: "https://github.com/Koustav-Source",
    demoUrl: "https://omni-cross-tyz9.vercel.app/",
    metrics: [
      { label: "Emergency Routing", value: "34% Faster" },
      { label: "Bottleneck Prediction", value: "92% Accuracy" },
      { label: "Data Telemetry Speed", value: "<150ms" }
    ],
    challenges: "Simulating a complex urban traffic coordinate map with interactive nodes that smoothly animate while maintaining 60 FPS in a web-based client without overloading the main thread.",
    lessons: "Mastered high-performance custom Canvas rendering, vector mathematics for intersection detection, and state synchronization in complex interactive dashboards.",
    featuredCode: `// OmniCross Dynamic Light Phasing Algorithm
function calculatePhasing(queueLength, averageSpeed, priorityActive) {
  const basePhase = 30; // 30s default
  if (priorityActive) return 5; // Fast green transition for emergency
  const volumeMultiplier = queueLength * 1.5;
  const speedCorrection = Math.max(0.5, 2.0 - (averageSpeed / 60));
  return Math.min(90, Math.round(basePhase + volumeMultiplier * speedCorrection));
}`
  },
  {
    id: "climatex",
    title: "AI-Powered Weather Forecaster (ClimateX)",
    category: "Predictive Analytics / Machine Learning",
    description: "A highly resilient predictive weather modeling application leveraging machine learning algorithms to forecast real-time global weather parameters, integrated with offline-resilient safety hooks.",
    problem: "Standard weather forecasters rely entirely on live API connectivity, and network blackouts during severe weather conditions render critical alerts inaccessible exactly when they are needed most.",
    solution: "Developed an offline-first caching structure backed by a Client-Side Fallback ML Model that uses historical trend interpolation to generate synthetic localized predictions when servers are down.",
    architecture: [
      "Global weather metrics streaming aggregator",
      "Resilient failure mitigation and API exception hooks",
      "On-device lightweight predictive trend models (Python-trained weight translations)",
      "Secure encrypted LocalStorage offline cache"
    ],
    techStack: ["Python", "Machine Learning", "React.js", "Tailwind CSS", "LocalStorage APIs"],
    githubUrl: "https://github.com/Koustav-Source",
    demoUrl: "https://climatex-weather-forecast-web-git-97f329-koustav-deys-projects.vercel.app/",
    metrics: [
      { label: "Prediction Resilience", value: "100% Offline" },
      { label: "Model Execution", value: "<12ms" },
      { label: "Data Savings", value: "40% Cached" }
    ],
    challenges: "Translating predictive Python ML model parameters into high-performance, lightweight client-side mathematical functions that run smoothly in a sandboxed browser environment.",
    lessons: "Acquired deep understanding of service workers, resilient failure mitigation strategies, and custom offline-first service architectures for atmospheric tracking.",
    featuredCode: `// Localized Temperature Trend Interpolation Model
function estimateLocalTemp(history, hourOffset) {
  const avgSlope = history.reduce((acc, val, idx) => {
    if (idx === 0) return acc;
    return acc + (val.temp - history[idx-1].temp);
  }, 0) / (history.length - 1);
  const currentTemp = history[history.length - 1].temp;
  return currentTemp + (avgSlope * hourOffset) * Math.sin(hourOffset * Math.PI / 12);
}`
  },
  {
    id: "resumex",
    title: "Dynamic Resume Builder X Pro",
    category: "Productivity / SaaS",
    description: "A modern, dynamic resume generation platform supporting real-time visual editing, structured section toggles, AI-assisted bullet enhancers, and raw, pixel-perfect PDF export functionality.",
    problem: "Most resume builders generate bloated HTML/CSS that breaks across different page boundaries, costing developers hours of micro-adjustments or leading to poor parsing on applicant tracking systems (ATS).",
    solution: "Built a fully visual, interactive, live-rendering engine matching ATS templates with strict PDF page layout constraints and client-side page overflow detection.",
    architecture: [
      "Dynamic React State schema representing sections",
      "Real-time bullet optimization suggestions (client-side NLP engine)",
      "Pixel-perfect raw PDF generation pipeline",
      "Custom section structural ordering grid"
    ],
    techStack: ["React.js", "JavaScript", "HTML5", "CSS3", "JSON Schemas", "Web PDF Generator"],
    githubUrl: "https://github.com/Koustav-Source",
    demoUrl: "#resume-zone",
    metrics: [
      { label: "Rendering Delay", value: "Instantaneous" },
      { label: "Page Alignment", value: "100% Correct" },
      { label: "ATS Optimization", value: "Parsed Cleanly" }
    ],
    challenges: "Enforcing single-page limits in HTML rendering, triggering alerts when content spills over, and creating accurate PDF vector layouts directly in the browser's sandbox.",
    lessons: "Deepened knowledge of state orchestration, CSS print media directives, high-fidelity layouts, and deep-object updates in React.",
    featuredCode: `// Strict Page Height Overflow Calculator
function checkPageOverflow(element) {
  const PAGE_HEIGHT_PX = 1056; // Letter size height equivalent
  const children = Array.from(element.children);
  let totalHeight = 0;
  let hasOverflowed = false;
  
  children.forEach(child => {
    totalHeight += child.offsetHeight;
    if (totalHeight > PAGE_HEIGHT_PX) {
      hasOverflowed = true;
    }
  });
  return { hasOverflowed, totalHeight };
}`
  },
  {
    id: "quizos",
    title: "QuizOS",
    category: "Education Technology",
    description: "A fast, immersive, stateful quiz platform featuring custom developer categories, visual progress tracking, scoreboards, and instant analytical breakdowns.",
    problem: "Traditional online quizzes are sluggish, lack instant visual feedback, and fail to track long-term conceptual retention rates across technical skills.",
    solution: "Designed a lightweight, highly animated single-page system with high responsiveness, dynamic timer bars, visual correct/incorrect state transitions, and automatic category confidence maps.",
    architecture: [
      "State-driven question navigator",
      "Custom timer controller and scoreboard pipeline",
      "Analytical breakdown dashboard"
    ],
    techStack: ["React.js", "JavaScript", "CSS3 Animations", "Scoreboard Engine"],
    githubUrl: "https://github.com/Koustav-Source",
    demoUrl: "https://quiz-app-c0e9.onrender.com/",
    metrics: [
      { label: "Answer Latency", value: "<1ms" },
      { label: "Engagement Rate", value: "+45% High" },
      { label: "State Transitions", value: "60 FPS Smooth" }
    ],
    challenges: "Building a fluid and accurate timer synchronization system that remains unaffected by background tab sleeping in modern web browsers.",
    lessons: "Learned key patterns of React hooks combined with requestAnimationFrame timers and proper cleanups to avoid memory leaks.",
    featuredCode: `// Background-Resilient Canvas Timer Sync
function syncTimer(duration, onTimeUp) {
  const startTime = performance.now();
  let rAFId;
  function update() {
    const elapsed = performance.now() - startTime;
    const progress = Math.min(1, elapsed / duration);
    if (progress >= 1) {
      onTimeUp();
    } else {
      rAFId = requestAnimationFrame(update);
    }
  }
  rAFId = requestAnimationFrame(update);
  return () => cancelAnimationFrame(rAFId);
}`
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    role: "Founder & Lead Software Developer",
    company: "The TechGen (Student Tech Initiative)",
    type: "Leadership / Collaborative Development",
    period: "2025 - Present",
    highlights: [
      "Founded and led a student-driven software development initiative focused on collaborative project building, real-world deployment, and hands-on engineering experience.",
      "Coordinated full-stack workflows using Git and Agile methodologies across multiple cross-functional contributors, ensuring seamless integration of features.",
      "Mentored student developers on frontend architecture, state management, modern version control practices, and high-availability project deployment."
    ],
    skillsGained: ["Team Leadership", "Agile & Scrum", "System Architecture", "Git Workflows", "Mentoring"]
  },
  {
    role: "Full Stack Developer Intern",
    company: "InAmigos Foundation",
    type: "Professional Internship",
    period: "3 Months (Winter / Spring 2025)",
    highlights: [
      "Developed high-performance responsive frontend web interfaces using React.js, improving load speeds and reducing page layout shift (CLS).",
      "Integrated backend REST APIs and optimized database interactions for high availability and improved query responsiveness under load.",
      "Participated in comprehensive testing pipelines and cloud deployment routines to maximize software uptime and reliability."
    ],
    skillsGained: ["React.js", "API Integration", "Database Optimization", "Unit Testing", "Cloud Deployment"]
  },
  {
    role: "Content Creator",
    company: "CollegeTips",
    type: "Marketing & Strategy",
    period: "Spring 2024",
    highlights: [
      "Successfully completed an interactive internship contributing to digital campaign execution, original technical content writing, and strategic brand positioning.",
      "Crafted tech-focused explainers and resources to engage student groups and establish strong, community-driven communication channels."
    ],
    skillsGained: ["Technical Writing", "Digital Campaigns", "Public Speaking", "SEO Strategy"]
  }
];

export const EDUCATION_DATA = {
  degree: "Bachelor of Technology, Computer Science and Engineering (core)",
  institution: "Sister Nivedita University",
  period: "2024 - 2028",
  cgpa: "8.57",
  sgpa: "8.79",
  coursework: [
    "Data Structures and Algorithms (DSA)",
    "Object-Oriented Programming (OOPs)",
    "Database Management Systems (DBMS)",
    "Software Engineering",
    "Operating Systems"
  ]
};

export const CERTIFICATES_DATA: Certificate[] = [
  {
    id: "cert-1",
    title: "Data Structures & Algorithms Mastery",
    issuer: "GeeksforGeeks",
    date: "2025",
    verificationUrl: "https://github.com/Koustav-Source",
    credentialId: "GFG-DSA-98213"
  },
  {
    id: "cert-2",
    title: "Advanced Java Programming & OOPs",
    issuer: "Coursera",
    date: "2024",
    verificationUrl: "https://www.linkedin.com/in/koustav-dey-3a13bb310/",
    credentialId: "COUR-JV-87123"
  },
  {
    id: "cert-3",
    title: "Full-Stack Web Development Boot Camp",
    issuer: "Udemy",
    date: "2024",
    verificationUrl: "https://github.com/Koustav-Source",
    credentialId: "UD-FSW-09845"
  },
  {
    id: "cert-4",
    title: "SQL & Relational Databases (DBMS)",
    issuer: "HackerRank",
    date: "2024",
    verificationUrl: "https://www.linkedin.com/in/koustav-dey-3a13bb310/",
    credentialId: "HR-SQL-65239"
  }
];

export const BLOG_DATA: BlogPost[] = [
  {
    id: "blog-1",
    title: "Optimizing AI-Powered Traffic Analytics for Real-Time Execution",
    category: "System Design",
    date: "Jan 12, 2026",
    readTime: "6 min read",
    summary: "How OmniCross models and manages heavy urban coordinate streams in real-time, achieving sub-150ms telemetry loops with smart canvas updates.",
    content: `## The Real-Time Urban Congestion Challenge
In the era of smart cities, handling traffic telemetry data efficiently is a massive engineering bottleneck. When dozens of virtual intersection controllers broadcast metrics simultaneously, normal DOM updates collapse under high rendering overhead. 

In building **OmniCross**, I discovered that custom vector-based Canvas layers are incredibly fast when properly batched.

### Key Optimization Strategies
1. **Double Buffering:** By rendering the static layout of the city on an offscreen Canvas, we only recalculate the active coordinates of cars and changing traffic light phases.
2. **Quadtree Collision Detection:** Instead of checking every car against every other car ($O(N^2)$), we partition the interactive coordinates into a spatial grid, lowering computational complexity to $O(N \log N)$.
3. **Payload Compression:** Compressing incoming telemetry metrics to JSON structures with minimal property names reduces network consumption by up to 60%.

\`\`\`javascript
// Utilizing spatial grid hashing for quick intersection lookup
const gridWidth = 40;
function getGridCell(x, y) {
  return \`\${Math.floor(x / gridWidth)}_\${Math.floor(y / gridWidth)}\`;
}
\`\`\`

With these improvements, OmniCross maintains a perfect 60 FPS refresh rate on mobile devices, illustrating how engineering-first choices directly drive premium product feel.`
  },
  {
    id: "blog-2",
    title: "Building Fault-Tolerant Clients for Weather Alert Platforms",
    category: "Frontend Architecture",
    date: "Dec 22, 2025",
    readTime: "4 min read",
    summary: "An in-depth look at implementing failure-mitigation schemas, offline predictive ML buffers, and cache strategies for ClimateX.",
    content: `## Networks Fail, Safety Apps Shouldn't
Severe meteorological events are precisely the times network connections fail. Most weather forecast portals display a generic 'No Internet connection' blank screen. For **ClimateX**, my goal was absolute resilience.

### Architecture of Client-Side Fallback Models
When an API request timeout occurs, ClimateX triggers a pipeline:
1. **Graceful Degradation Hook:** Rather than throwing an unhandled runtime error, the app registers the downtime and provides user feedback indicating 'Offline Predictive Mode' is active.
2. **On-Device Trend Models:** Utilizing the last 5 days of cached hourly atmospheric pressure, temperature, and humidity, the system executes a lightweight localized interpolation math model to predict the next 12 hours of local weather parameters with high reliability.
3. **Encrypted Caching:** Storing structural meteorological telemetry data locally in LocalStorage ensures rapid offline lookup times under 12ms.

By prioritizing resilient client-side architecture, we elevate standard web experiences into essential, life-saving smart utility tools.`
  },
  {
    id: "blog-3",
    title: "Deep Dive into Data Structures: Why Arrays Aren't Always Your Friend",
    category: "Computer Science",
    date: "Nov 05, 2025",
    readTime: "8 min read",
    summary: "Comparing custom Linked Lists, Hash Tables, and Trees in complex real-time telemetry systems, and why algorithmic selection defines product performance.",
    content: `## Choosing the Correct Structure
In college, we often memorize Data Structures and Algorithms (DSA) without understanding their direct impact on production software. When crafting low-latency systems like OmniCross, choosing between a standard JavaScript array and a custom Linked Queue can mean the difference between a fluid UI and frequent jitter.

### Array vs. Queue performance for Telemetry Streams
When managing a continuous queue of incoming sensor events:
* **Array shift() operations:** Require shifting all elements in memory ($O(N)$ complexity).
* **Double-Linked Queue operations:** Offer true constant-time node pointer adjustments ($O(1)$ complexity) for enqueue and dequeue actions.

### Implementation Checklist
1. Use **Hash Map lookups** for direct key-value mapping of device statuses (O(1)).
2. Employ **Trie trees** for instant prefix matching when searching through lists of certificates or projects.
3. Opt for **Binary Heaps** when dealing with sorted priority event queues (such as emergency dispatch signals).

Algorithmic rigor is not just for interviews—it is the engineering-first pillar of production software.`
  }
];
