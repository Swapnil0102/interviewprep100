export type TopicCategory =
  | "Cloud"
  | "Containers & Orchestration"
  | "Infrastructure as Code"
  | "CI/CD & DevOps"
  | "Source Control"
  | "Operating Systems"
  | "Programming"
  | "Database"
  | "Testing"
  | "Monitoring & Observability"
  | "Networking"
  | "Security"
  | "Other DevOps Tools";
export type Difficulty = "beginner" | "intermediate" | "advanced" | "scenario";

export interface Topic {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  category: TopicCategory;
  icon: string;
  color: string;
  totalQuestions: number;
  beginnerCount: number;
  intermediateCount: number;
  advancedCount: number;
  scenarioCount: number;
  show: boolean;
}

export interface Question {
  id: number;
  question: string;
  difficulty: Difficulty;
  answer: string;
  keyPoints?: string[];
  interviewTip?: string;
  codeExample?: string;
  followUpQuestions?: string[];
}
export interface QuestionSection {
  id: string;
  title: string;
  subtitle: string;
  questions: Question[];
}
export interface QuestionBank {
  sections: QuestionSection[];
}
export interface VideoResource {
  id: string;
  title: string;
  url: string;
}
export interface WebsiteResource {
  id: string;
  title: string;
  url: string;
  description?: string;
}

type TopicSeed = [string, TopicCategory, string, string, string];
const topicSeeds: TopicSeed[] = [
  ["AWS", "Cloud", "Cloud architecture and services", "☁", "#2563eb"],
  ["Microsoft Azure", "Cloud", "Cloud platform fundamentals", "◈", "#0ea5e9"],
  [
    "Google Cloud Platform",
    "Cloud",
    "Cloud engineering on GCP",
    "◇",
    "#4285f4",
  ],
  [
    "Docker",
    "Containers & Orchestration",
    "Containers, images and runtime",
    "▣",
    "#2496ed",
  ],
  [
    "Kubernetes",
    "Containers & Orchestration",
    "Container orchestration at scale",
    "◆",
    "#326ce5",
  ],
  [
    "Helm",
    "Containers & Orchestration",
    "Kubernetes package management",
    "◉",
    "#0f766e",
  ],
  [
    "OpenShift",
    "Containers & Orchestration",
    "Enterprise Kubernetes platform",
    "⬡",
    "#ee0000",
  ],
  [
    "Terraform",
    "Infrastructure as Code",
    "Infrastructure as code workflows",
    "◇",
    "#7c3aed",
  ],
  [
    "Ansible",
    "Infrastructure as Code",
    "Automation and configuration",
    "✦",
    "#111827",
  ],
  [
    "CloudFormation",
    "Infrastructure as Code",
    "AWS infrastructure templates",
    "▤",
    "#f59e0b",
  ],
  [
    "Jenkins",
    "CI/CD & DevOps",
    "Continuous integration automation",
    "◈",
    "#d24939",
  ],
  [
    "GitHub Actions",
    "CI/CD & DevOps",
    "Automated workflows with GitHub",
    "●",
    "#24292f",
  ],
  [
    "GitLab CI/CD",
    "CI/CD & DevOps",
    "Pipelines and delivery automation",
    "◆",
    "#fc6d26",
  ],
  ["Argo CD", "CI/CD & DevOps", "GitOps continuous delivery", "◒", "#ef7b4d"],
  [
    "CI/CD Fundamentals",
    "CI/CD & DevOps",
    "Delivery principles and practices",
    "↗",
    "#2563eb",
  ],
  ["Git", "Source Control", "Version control fundamentals", "⌘", "#f05032"],
  [
    "GitHub",
    "Source Control",
    "Collaboration and code hosting",
    "●",
    "#24292f",
  ],
  ["GitLab", "Source Control", "DevSecOps source control", "◆", "#fc6d26"],
  [
    "Linux",
    "Operating Systems",
    "Linux administration essentials",
    "▰",
    "#eab308",
  ],
  [
    "Shell Scripting",
    "Operating Systems",
    "Automation from the command line",
    "$",
    "#64748b",
  ],
  ["Bash", "Operating Systems", "Bash scripting and tooling", ">_", "#334155"],
  ["Python", "Programming", "Python development interviews", "⌁", "#3776ab"],
  ["Java", "Programming", "Java language and runtime", "☕", "#e76f00"],
  ["JavaScript", "Programming", "Modern JavaScript concepts", "JS", "#eab308"],
  [
    "TypeScript",
    "Programming",
    "Typed JavaScript development",
    "TS",
    "#3178c6",
  ],
  ["SQL", "Database", "Querying and relational design", "▦", "#2563eb"],
  ["PostgreSQL", "Database", "Postgres operations and design", "◉", "#336791"],
  ["MySQL", "Database", "MySQL database fundamentals", "◆", "#4479a1"],
  ["Playwright", "Testing", "Reliable browser automation", "▷", "#2ead66"],
  ["Selenium", "Testing", "WebDriver testing foundations", "▱", "#43b02a"],
  ["API Testing", "Testing", "Testing APIs with confidence", "{}", "#7c3aed"],
  ["Postman", "Testing", "API development and testing", "➤", "#ff6c37"],
  [
    "Prometheus",
    "Monitoring & Observability",
    "Metrics and alerting",
    "◆",
    "#e6522c",
  ],
  [
    "Grafana",
    "Monitoring & Observability",
    "Dashboards and observability",
    "◒",
    "#f46800",
  ],
  [
    "ELK Stack",
    "Monitoring & Observability",
    "Logs, search and analysis",
    "▥",
    "#00a9e0",
  ],
  [
    "OpenTelemetry",
    "Monitoring & Observability",
    "Traces, metrics and logs",
    "◎",
    "#425cc7",
  ],
  [
    "Networking Fundamentals",
    "Networking",
    "Core network concepts",
    "⌁",
    "#2563eb",
  ],
  ["HTTP/HTTPS", "Networking", "Web protocols and security", "↔", "#0f766e"],
  ["DNS", "Networking", "Names, records and resolution", "⌂", "#7c3aed"],
  ["TCP/IP", "Networking", "Transport and network layers", "⇄", "#0891b2"],
  ["DevSecOps", "Security", "Security throughout delivery", "⌁", "#dc2626"],
  ["Cloud Security", "Security", "Secure cloud architecture", "◇", "#b91c1c"],
  ["IAM", "Security", "Identity and access management", "♢", "#7c3aed"],
  [
    "Web Security",
    "Security",
    "Application security principles",
    "▣",
    "#dc2626",
  ],
  [
    "Nginx",
    "Other DevOps Tools",
    "Web server and reverse proxy",
    "N",
    "#009639",
  ],
  ["Maven", "Other DevOps Tools", "Java build automation", "M", "#c71a36"],
  ["Gradle", "Other DevOps Tools", "Modern build automation", "G", "#02303a"],
  [
    "SonarQube",
    "Other DevOps Tools",
    "Continuous code quality",
    "S",
    "#4e9bcd",
  ],
  [
    "Nexus",
    "Other DevOps Tools",
    "Artifact repository management",
    "N",
    "#1b1c30",
  ],
  [
    "Artifactory",
    "Other DevOps Tools",
    "Universal artifact management",
    "A",
    "#41bf47",
  ],
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const enabledCategories = new Set<TopicCategory>([
  "Cloud",
  "Containers & Orchestration",
  "Infrastructure as Code",
  "CI/CD & DevOps",
  "Source Control",
  "Operating Systems",
  "Testing",
  "Monitoring & Observability",
  "Networking",
  "Security",
  "Other DevOps Tools",
]);

// Set this to false to hide the local content editor from the app.
export const editingDebug = true;

// EDIT TOPICS HERE. Add or remove topics from topicSeeds. DevOps and QA categories are shown by default.
export const allTopics: Topic[] = topicSeeds.map(
  ([name, category, shortDescription, icon, color]) => ({
    id: slugify(name),
    slug: slugify(name),
    name,
    category,
    shortDescription,
    icon,
    color,
    show: enabledCategories.has(category),
    totalQuestions: 12,
    beginnerCount: 4,
    intermediateCount: 4,
    advancedCount: 2,
    scenarioCount: 2,
  }),
);
export const topics: Topic[] = allTopics.filter((topic) => topic.show);

// EDIT TOPIC VIDEOS HERE. Add YouTube resources by topic slug.
export const topicVideos: Record<string, VideoResource[]> = {
  docker: [
    {
      id: "docker-introduction",
      title: "Docker introduction",
      url: "https://www.youtube.com/watch?v=PYG6k52HE1U",
    },
  ],
};

// Real brand logos via simpleicons.org. Only slugs with matching brand icons are listed; others fall back to the unicode character in the seed data.
export const topicLogos: Record<string, { slug: string; color?: string }> = {
  aws: { slug: "amazonwebservices", color: "F29100" },
  "microsoft-azure": { slug: "microsoftazure", color: "0078D4" },
  "google-cloud-platform": { slug: "googlecloud", color: "4285F4" },
  docker: { slug: "docker", color: "2496ED" },
  kubernetes: { slug: "kubernetes", color: "326CE5" },
  helm: { slug: "helm", color: "0F1689" },
  openshift: { slug: "redhatopenshift", color: "EE0000" },
  terraform: { slug: "terraform", color: "7B42BC" },
  ansible: { slug: "ansible", color: "EE0000" },
  cloudformation: { slug: "amazonwebservices", color: "F29100" },
  jenkins: { slug: "jenkins", color: "D24939" },
  "github-actions": { slug: "githubactions", color: "2088FF" },
  "gitlab-ci-cd": { slug: "gitlab", color: "FC6D26" },
  "argo-cd": { slug: "argo", color: "EF7B4D" },
  git: { slug: "git", color: "F05032" },
  github: { slug: "github", color: "181717" },
  gitlab: { slug: "gitlab", color: "FC6D26" },
  linux: { slug: "linux", color: "000000" },
  "shell-scripting": { slug: "gnubash", color: "4EAA25" },
  bash: { slug: "gnubash", color: "4EAA25" },
  python: { slug: "python", color: "3776AB" },
  java: { slug: "openjdk", color: "ED8B00" },
  javascript: { slug: "javascript", color: "F7DF1E" },
  typescript: { slug: "typescript", color: "3178C6" },
  sql: { slug: "mysql", color: "4479A1" },
  postgresql: { slug: "postgresql", color: "4169E1" },
  mysql: { slug: "mysql", color: "4479A1" },
  playwright: { slug: "playwright", color: "2EAD33" },
  selenium: { slug: "selenium", color: "43B02A" },
  postman: { slug: "postman", color: "FF6C37" },
  "api-testing": { slug: "postman", color: "FF6C37" },
  prometheus: { slug: "prometheus", color: "E6522C" },
  grafana: { slug: "grafana", color: "F46800" },
  "elk-stack": { slug: "elasticsearch", color: "005571" },
  opentelemetry: { slug: "opentelemetry", color: "425CC7" },
  nginx: { slug: "nginx", color: "009639" },
  maven: { slug: "apachemaven", color: "C71A36" },
  gradle: { slug: "gradle", color: "02303A" },
  sonarqube: { slug: "sonarqube", color: "4E9BCD" },
  artifactory: { slug: "jfrog", color: "41BF47" },
};

// EDIT USEFUL WEBSITES HERE. Replace these defaults with official documentation links per topic.
const officialWebsiteUrls: Record<string, string> = {
  aws: "https://docs.aws.amazon.com/",
  docker: "https://docs.docker.com/",
  kubernetes: "https://kubernetes.io/docs/",
  helm: "https://helm.sh/docs/",
  openshift: "https://docs.openshift.com/",
  terraform: "https://developer.hashicorp.com/terraform/docs",
  ansible: "https://docs.ansible.com/",
  jenkins: "https://www.jenkins.io/doc/",
  "github-actions": "https://docs.github.com/actions",
  "gitlab-ci-cd": "https://docs.gitlab.com/ee/ci/",
  "argo-cd": "https://argo-cd.readthedocs.io/",
  git: "https://git-scm.com/doc",
  github: "https://docs.github.com/",
  gitlab: "https://docs.gitlab.com/",
  linux: "https://www.kernel.org/doc/html/latest/",
  playwright: "https://playwright.dev/docs/intro",
  selenium: "https://www.selenium.dev/documentation/",
  "api-testing": "https://learning.postman.com/docs/",
  postman: "https://learning.postman.com/docs/",
  prometheus: "https://prometheus.io/docs/",
  grafana: "https://grafana.com/docs/",
  "elk-stack": "https://www.elastic.co/guide/index.html",
  opentelemetry: "https://opentelemetry.io/docs/",
  nginx: "https://nginx.org/en/docs/",
  sonarqube: "https://docs.sonarsource.com/sonarqube/",
  nexus: "https://help.sonatype.com/en/nexus-repository.html",
  artifactory: "https://jfrog.com/help/r/jfrog-artifactory-documentation",
};
export const topicWebsites: Record<string, WebsiteResource[]> =
  Object.fromEntries(
    allTopics.map((topic) => [
      topic.slug,
      [
        {
          id: `${topic.slug}-official-docs`,
          title: `${topic.name} official documentation`,
          url:
            officialWebsiteUrls[topic.slug] ??
            `https://www.google.com/search?q=${encodeURIComponent(`${topic.name} official documentation`)}`,
          description: "Official documentation and reference resources",
        },
      ],
    ]),
  );

// EDIT QUESTIONS HERE. Replace the placeholder content in makeQuestions or add a topic-specific bank below.
const makeQuestions = (topic: Topic): Question[] => [
  {
    id: 1,
    question: `What is ${topic.name} and where is it used?`,
    difficulty: "beginner",
    answer: `This is placeholder answer content for ${topic.name}. Replace it with the real interview answer later.`,
    keyPoints: [
      "Core concept and purpose",
      "Common production use cases",
      "Trade-offs to mention",
    ],
    interviewTip:
      "Explain the concept simply, then connect it to a practical example.",
    codeExample: `// Add a ${topic.name} example here`,
    followUpQuestions: [`What are common ${topic.name} alternatives?`],
  },
  {
    id: 2,
    question: `How would you get started with ${topic.name}?`,
    difficulty: "beginner",
    answer: `Placeholder guidance for getting started with ${topic.name}.`,
    keyPoints: ["Learn the core vocabulary", "Build a small working example"],
    interviewTip: "Structure your answer as a short, repeatable workflow.",
  },
  {
    id: 3,
    question: `Which ${topic.name} concepts should an engineer know first?`,
    difficulty: "intermediate",
    answer: `Placeholder answer content for the foundational ${topic.name} concepts.`,
    keyPoints: [
      "Understand the architecture",
      "Know how to observe and troubleshoot",
    ],
    interviewTip: "Prioritize concepts that affect reliability and delivery.",
  },
  {
    id: 4,
    question: `How do you troubleshoot a ${topic.name} problem?`,
    difficulty: "intermediate",
    answer: `Placeholder troubleshooting answer for ${topic.name}.`,
    keyPoints: [
      "Reproduce and isolate the issue",
      "Check logs, metrics, and recent changes",
      "Verify the fix",
    ],
    interviewTip: "Mention evidence before assumptions.",
  },
  {
    id: 5,
    question: `What are the main risks when using ${topic.name}?`,
    difficulty: "advanced",
    answer: `Placeholder answer discussing risks and mitigations for ${topic.name}.`,
    keyPoints: [
      "Configuration drift",
      "Operational complexity",
      "Access and security boundaries",
    ],
    interviewTip: "Pair every risk with a concrete mitigation.",
  },
  {
    id: 6,
    question: `Design a reliable production workflow with ${topic.name}.`,
    difficulty: "scenario",
    answer: `Placeholder scenario answer for designing a production workflow with ${topic.name}.`,
    keyPoints: [
      "Define success and failure states",
      "Automate repeatable work",
      "Plan rollback and recovery",
    ],
    interviewTip: "Clarify constraints before proposing the design.",
  },
];

export const questionBanks: Record<string, QuestionBank> = Object.fromEntries(
  allTopics.map((topic) => {
    const questions = makeQuestions(topic);
    return [
      topic.slug,
      {
        sections: [
          {
            id: `${topic.slug}-fundamentals`,
            title: `${topic.name} Fundamentals`,
            subtitle: "Core concepts and vocabulary",
            questions: questions.slice(0, 2),
          },
          {
            id: `${topic.slug}-practical`,
            title: "Practical Engineering",
            subtitle: "Working knowledge and troubleshooting",
            questions: questions.slice(2, 4),
          },
          {
            id: `${topic.slug}-scenarios`,
            title: "Scenario Based Questions",
            subtitle: "Reasoning through production situations",
            questions: questions.slice(4),
          },
        ],
      },
    ];
  }),
);

// ADD NEW TOPIC HERE: add its metadata to topicSeeds; its placeholder question bank is generated automatically.
