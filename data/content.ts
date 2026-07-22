/* ============================================================
   Accredian Enterprise — Centralized Content Data
   All text, stats, and configuration in one place.
   ============================================================ */

import {
  HiOutlineAcademicCap,
  HiOutlineBolt,
  HiOutlineChartBar,
  HiOutlineShieldCheck,
  HiOutlineCpuChip,
  HiOutlineSparkles,
  HiOutlineUserGroup,
  HiOutlineCog8Tooth,
  HiOutlineLightBulb,
  HiOutlineMagnifyingGlass,
  HiOutlineDocumentCheck,
  HiOutlineRocketLaunch,
  HiOutlinePresentationChartLine,
  HiOutlineBriefcase,
  HiOutlineChatBubbleLeftRight,
  HiOutlineClipboardDocumentList,
  HiOutlineArrowTrendingUp,
  HiOutlineGlobeAlt,
  HiOutlineBeaker,
  HiOutlineCommandLine,
} from "react-icons/hi2";

import type {
  NavItem,
  StatItem,
  DomainCard,
  EdgeFeature,
  CATStep,
  CourseCategory,
  DeliveryStep,
  AudiencePersona,
  TestimonialItem,
  FAQItem,
  Partner,
} from "@/types";

/* ── Navigation ───────────────────────────────────────────── */
export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Edge", href: "#edge" },
  { label: "Domains", href: "#domains" },
  { label: "CAT", href: "#cat" },
  { label: "Courses", href: "#courses" },
  { label: "How It Works", href: "#delivery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
  { label: "FAQs", href: "#faq" },
];

/* ── Stats Bar ────────────────────────────────────────────── */
export const stats: StatItem[] = [
  {
    value: 10000,
    suffix: "+",
    label: "Professionals Trained",
    icon: HiOutlineAcademicCap,
  },
  {
    value: 200,
    suffix: "+",
    label: "Sessions Delivered",
    icon: HiOutlinePresentationChartLine,
  },
  {
    value: 50,
    suffix: "+",
    label: "Enterprise Clients",
    icon: HiOutlineBriefcase,
  },
  {
    value: 95,
    suffix: "%",
    label: "Satisfaction Rate",
    icon: HiOutlineChartBar,
  },
];

/* ── Accredian Edge Features ──────────────────────────────── */
export const edgeFeatures: EdgeFeature[] = [
  {
    title: "Precision Learning",
    description:
      "AI-powered learning paths tailored to fill specific skill gaps identified through data-driven assessments. No generic modules — every hour of training is optimized for impact.",
    icon: HiOutlineMagnifyingGlass,
    accentColor: "accent-cyan",
  },
  {
    title: "Accelerated Upskilling",
    description:
      "Proprietary methodologies that reduce time-to-competency by 40%. Sprint-based learning with real-world capstone projects.",
    icon: HiOutlineBolt,
    accentColor: "accent-blue",
  },
  {
    title: "ROI Dashboards",
    description:
      "Real-time analytics to track team progress, skill acquisition velocity, and performance improvements across the organization.",
    icon: HiOutlineChartBar,
    accentColor: "accent-emerald",
  },
  {
    title: "Enterprise Security",
    description:
      "SOC 2 compliant platform with SSO integration, role-based access control, and data residency options for global enterprises.",
    icon: HiOutlineShieldCheck,
    accentColor: "accent-violet",
  },
];

/* ── Domain Expertise Cards ───────────────────────────────── */
export const domains: DomainCard[] = [
  {
    title: "Product & Innovation Hub",
    description:
      "End-to-end product management mastery — from discovery frameworks and user research to GTM strategy and innovation sprints.",
    icon: HiOutlineLightBulb,
    accentColor: "accent-cyan",
    tags: ["Product Strategy", "Design Thinking", "Agile PM"],
  },
  {
    title: "Gen-AI Mastery",
    description:
      "Hands-on generative AI training covering LLMs, prompt engineering, RAG architectures, and responsible AI deployment at scale.",
    icon: HiOutlineSparkles,
    accentColor: "accent-blue",
    tags: ["LLMs", "Prompt Engineering", "AI Ethics"],
  },
  {
    title: "Leadership Elevation",
    description:
      "Executive development programs for strategic thinking, organizational transformation, and data-driven decision making.",
    icon: HiOutlineArrowTrendingUp,
    accentColor: "accent-emerald",
    tags: ["C-Suite Strategy", "Change Management", "EQ"],
  },
  {
    title: "Tech & Data Insights",
    description:
      "Deep-dive programs in data engineering, ML pipelines, cloud architecture, and advanced analytics for technical teams.",
    icon: HiOutlineCpuChip,
    accentColor: "accent-amber",
    tags: ["ML/AI", "Cloud", "Data Engineering"],
  },
  {
    title: "Operations Excellence",
    description:
      "Digital transformation of operations through process automation, supply chain analytics, and enterprise digital strategy.",
    icon: HiOutlineCog8Tooth,
    accentColor: "accent-violet",
    tags: ["RPA", "Six Sigma", "Digital Strategy"],
  },
];

/* ── CAT Framework ────────────────────────────────────────── */
export const catSteps: CATStep[] = [
  {
    step: 1,
    letter: "C",
    title: "Calibrate",
    description:
      "Comprehensive skill gap analysis using our proprietary assessment engine. We map your team's current capabilities against industry benchmarks and your strategic objectives.",
    icon: HiOutlineMagnifyingGlass,
    accentColor: "accent-cyan",
  },
  {
    step: 2,
    letter: "A",
    title: "Architect",
    description:
      "Custom training roadmaps designed around your organization's goals, timelines, and learning culture. Each program is unique — no off-the-shelf modules.",
    icon: HiOutlineDocumentCheck,
    accentColor: "accent-blue",
  },
  {
    step: 3,
    letter: "T",
    title: "Transform",
    description:
      "Flexible program delivery — live cohorts, self-paced modules, or hybrid. Continuous feedback loops, capstone projects, and post-training reinforcement.",
    icon: HiOutlineRocketLaunch,
    accentColor: "accent-emerald",
  },
];

/* ── Course Segmentation ──────────────────────────────────── */
export const courseCategories: CourseCategory[] = [
  {
    id: "program",
    label: "By Program",
    courses: [
      {
        title: "AI & Machine Learning",
        level: "Advanced",
        duration: "12 weeks",
        description: "Production ML systems, MLOps, and responsible AI deployment.",
        tags: ["TensorFlow", "PyTorch", "MLOps"],
        accentColor: "accent-cyan",
      },
      {
        title: "Data Science & Analytics",
        level: "Intermediate",
        duration: "10 weeks",
        description: "Statistical analysis, data visualization, and business intelligence.",
        tags: ["Python", "SQL", "Tableau"],
        accentColor: "accent-blue",
      },
      {
        title: "Product Management",
        level: "All Levels",
        duration: "8 weeks",
        description: "End-to-end PM skills from discovery to delivery.",
        tags: ["Strategy", "Metrics", "UX Research"],
        accentColor: "accent-emerald",
      },
      {
        title: "Cloud Architecture",
        level: "Advanced",
        duration: "10 weeks",
        description: "Multi-cloud infrastructure, serverless, and container orchestration.",
        tags: ["AWS", "Azure", "Kubernetes"],
        accentColor: "accent-amber",
      },
      {
        title: "Generative AI",
        level: "Intermediate",
        duration: "6 weeks",
        description: "LLM fine-tuning, RAG systems, and enterprise AI applications.",
        tags: ["GPT", "LangChain", "Vector DBs"],
        accentColor: "accent-violet",
      },
      {
        title: "Cybersecurity",
        level: "Intermediate",
        duration: "8 weeks",
        description: "Threat modeling, incident response, and compliance frameworks.",
        tags: ["SOC", "SIEM", "Zero Trust"],
        accentColor: "accent-cyan",
      },
    ],
  },
  {
    id: "level",
    label: "By Level",
    courses: [
      {
        title: "Emerging Leaders Program",
        level: "Junior",
        duration: "6 weeks",
        description: "Foundation skills for high-potential early-career professionals.",
        tags: ["Communication", "Analytics", "Problem Solving"],
        accentColor: "accent-cyan",
      },
      {
        title: "Mid-Career Accelerator",
        level: "Mid-Level",
        duration: "10 weeks",
        description: "Bridge the gap from individual contributor to strategic leader.",
        tags: ["Leadership", "Strategy", "Execution"],
        accentColor: "accent-blue",
      },
      {
        title: "Senior Executive Track",
        level: "Senior",
        duration: "12 weeks",
        description: "C-suite readiness through strategic AI literacy and transformation.",
        tags: ["AI Strategy", "Board Communication", "M&A"],
        accentColor: "accent-emerald",
      },
      {
        title: "Technical Deep Dive",
        level: "Expert",
        duration: "8 weeks",
        description: "Cutting-edge technical skills for staff and principal engineers.",
        tags: ["System Design", "ML", "Architecture"],
        accentColor: "accent-amber",
      },
    ],
  },
  {
    id: "industry",
    label: "By Industry",
    courses: [
      {
        title: "BFSI Digital Transformation",
        level: "All Levels",
        duration: "10 weeks",
        description: "AI in fintech, risk analytics, and regulatory compliance automation.",
        tags: ["FinTech", "Risk", "RegTech"],
        accentColor: "accent-cyan",
      },
      {
        title: "Healthcare & Life Sciences",
        level: "Intermediate",
        duration: "8 weeks",
        description: "Clinical data analytics, drug discovery AI, and healthtech innovation.",
        tags: ["Clinical AI", "HealthTech", "FDA"],
        accentColor: "accent-emerald",
      },
      {
        title: "Retail & E-Commerce",
        level: "Intermediate",
        duration: "8 weeks",
        description: "Recommendation engines, demand forecasting, and customer analytics.",
        tags: ["Personalization", "Supply Chain", "CX"],
        accentColor: "accent-amber",
      },
      {
        title: "Manufacturing 4.0",
        level: "Advanced",
        duration: "10 weeks",
        description: "IoT analytics, predictive maintenance, and digital twin technology.",
        tags: ["IoT", "Digital Twin", "Industry 4.0"],
        accentColor: "accent-violet",
      },
    ],
  },
];

/* ── Delivery Approach ────────────────────────────────────── */
export const deliverySteps: DeliveryStep[] = [
  {
    step: 1,
    title: "Discovery",
    description:
      "We begin with deep organizational analysis — understanding your tech stack, team structure, strategic goals, and current skill baseline.",
    icon: HiOutlineMagnifyingGlass,
  },
  {
    step: 2,
    title: "Design",
    description:
      "Our curriculum architects craft a bespoke training program with custom case studies drawn from your industry and business context.",
    icon: HiOutlineClipboardDocumentList,
  },
  {
    step: 3,
    title: "Deploy",
    description:
      "Flexible delivery across live instructor-led sessions, self-paced modules, and hybrid formats — adapted to your team's schedule and learning preferences.",
    icon: HiOutlineRocketLaunch,
  },
  {
    step: 4,
    title: "Deliver Results",
    description:
      "Continuous performance tracking, skill assessments, and ROI reporting. Post-program reinforcement ensures lasting behavioral change.",
    icon: HiOutlineChartBar,
  },
];

/* ── Who Should Join ──────────────────────────────────────── */
export const audiencePersonas: AudiencePersona[] = [
  {
    role: "CTOs & Tech Leaders",
    description:
      "Drive technology transformation with AI-literate engineering teams aligned to strategic business outcomes.",
    icon: HiOutlineCommandLine,
    benefits: [
      "Strategic AI roadmap alignment",
      "Engineering excellence frameworks",
      "Technology due diligence skills",
    ],
    accentColor: "accent-cyan",
  },
  {
    role: "HR & L&D Directors",
    description:
      "Build future-ready workforce strategies with measurable upskilling ROI and talent retention programs.",
    icon: HiOutlineUserGroup,
    benefits: [
      "Workforce skill gap mapping",
      "Measurable learning ROI",
      "Talent retention through growth",
    ],
    accentColor: "accent-blue",
  },
  {
    role: "Business Unit Heads",
    description:
      "Equip cross-functional teams with the data literacy and AI skills to drive operational excellence.",
    icon: HiOutlineBriefcase,
    benefits: [
      "Cross-functional AI adoption",
      "Data-driven decision making",
      "Operational efficiency gains",
    ],
    accentColor: "accent-emerald",
  },
  {
    role: "Innovation Champions",
    description:
      "Lead internal innovation initiatives with cutting-edge skills in Gen-AI, product thinking, and design sprints.",
    icon: HiOutlineBeaker,
    benefits: [
      "Innovation sprint facilitation",
      "Gen-AI prototyping skills",
      "Design thinking mastery",
    ],
    accentColor: "accent-amber",
  },
];

/* ── Testimonials ─────────────────────────────────────────── */
export const testimonials: TestimonialItem[] = [
  {
    quote:
      "Accredian transformed how our engineering teams approach AI. The custom curriculum was laser-focused on our production environment challenges. We saw a 35% improvement in deployment velocity within 3 months.",
    name: "Rajesh Krishnamurthy",
    role: "VP of Engineering",
    company: "Flipkart",
    rating: 5,
  },
  {
    quote:
      "The ROI dashboards gave our C-suite the visibility they needed. For the first time, we could quantify the impact of our L&D investment with concrete skill progression metrics.",
    name: "Priya Narayanan",
    role: "Chief Learning Officer",
    company: "Infosys",
    rating: 5,
  },
  {
    quote:
      "What sets Accredian apart is the caliber of their instructors — they're practitioners, not just academics. Our product managers now speak the language of data with confidence.",
    name: "Amit Deshpande",
    role: "Head of Product",
    company: "Razorpay",
    rating: 5,
  },
  {
    quote:
      "We rolled out the Gen-AI mastery program across 200+ engineers. The hands-on capstone projects using our own data made the training immediately actionable.",
    name: "Sunita Patel",
    role: "CTO",
    company: "HDFC Bank",
    rating: 5,
  },
];

/* ── FAQ ──────────────────────────────────────────────────── */
export const faqItems: FAQItem[] = [
  {
    question: "How are Accredian's enterprise programs different from generic corporate training?",
    answer:
      "Every program is custom-built for your organization. We begin with a deep-dive skill gap analysis, then architect curriculum using your industry's real-world challenges and your company's tech stack. No off-the-shelf modules — every session is designed for maximum relevance and impact.",
  },
  {
    question: "What is the minimum cohort size for an enterprise engagement?",
    answer:
      "We work with cohorts as small as 15 and as large as 500+. Our platform and delivery model scale seamlessly, with dedicated program managers for each engagement regardless of size.",
  },
  {
    question: "Can programs be delivered globally across different time zones?",
    answer:
      "Absolutely. We support live instructor-led sessions across multiple time zones, asynchronous self-paced modules, and hybrid delivery models. Our platform supports 15+ languages and offers regional curriculum customization.",
  },
  {
    question: "How do you measure training ROI?",
    answer:
      "Our ROI framework tracks four dimensions: skill acquisition velocity (pre/post assessments), behavioral change (manager feedback loops), project impact (capstone outcomes), and business metrics (performance KPIs). Executive dashboards provide real-time visibility.",
  },
  {
    question: "What domains and technologies do you cover?",
    answer:
      "Our core domains include AI/ML, Data Science, Product Management, Cloud Architecture, Cybersecurity, Gen-AI, Leadership Development, and Digital Transformation. We continuously update curriculum to reflect industry trends.",
  },
  {
    question: "Is the platform compliant with enterprise security standards?",
    answer:
      "Yes. Our platform is SOC 2 Type II certified, supports SAML-based SSO, offers data residency options (India, US, EU), and provides role-based access control. We regularly undergo third-party security audits.",
  },
  {
    question: "What post-training support do you provide?",
    answer:
      "Every engagement includes 90 days of post-training reinforcement: access to recorded sessions, community forums, monthly skill refresher workshops, and a dedicated success manager for ongoing support.",
  },
];

/* ── Partners ─────────────────────────────────────────────── */
export const partners: Partner[] = [
  { name: "Google" },
  { name: "Microsoft" },
  { name: "Amazon" },
  { name: "Flipkart" },
  { name: "Infosys" },
  { name: "Wipro" },
  { name: "TCS" },
  { name: "Razorpay" },
  { name: "HDFC Bank" },
  { name: "Reliance" },
  { name: "Swiggy" },
  { name: "PhonePe" },
];
