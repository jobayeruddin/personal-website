import type {
  AboutContent,
  WhatStandsOutItem,
  ProcessStepDetailed,
  LanguageSkill,
  Interest,
} from "@/types/content";

export const about: AboutContent = {
  paragraphs: [
    "Hi, my name is Jobayer. I made my hobby of building software my job, and for over 4 years now I've been successfully doing what I love.",
    "Product-minded software engineer and startup co-founder with 4+ years of software-building experience. Has worked across product discovery and problem framing, UI/UX and interface development, frontend engineering, backend APIs, AI and LLM integration, startup product development, and taking features from idea to production.",
    "Interests: product ideas, technical experiments, UI/UX, AI, research, creative internet culture.",
  ],
  needsOwnerReview: false,
};

export const whatStandsOut: WhatStandsOutItem[] = [
  {
    title: "Full-stack & AI",
    description:
      "Knowledge of the entire stack allows me to work effectively across frontend, backend, and AI integration — ensuring that architectural decisions are technically feasible and user-centered.",
    icon: "code",
  },
  {
    title: "Design Systems & Frontend Infra",
    description:
      "I created and maintained design systems and component libraries that ensure consistency and developer velocity across products used by thousands of users.",
    icon: "layers",
  },
  {
    title: "Product & Business Acumen",
    description:
      "I stick with the user-centered approach but business needs are just as important. I understand customer needs, market trends, and financial constraints.",
    icon: "target",
  },
  {
    title: "Mentorship & Knowledge Sharing",
    description:
      "I guide and support engineers of all levels, from beginners to experienced professionals. It is also a way for me to gain new knowledge and practice leadership skills.",
    icon: "users",
  },
  {
    title: "Cross-functional Collaboration",
    description:
      "Working on different B2B, B2C, and startup projects gave me a wide range of experience. I'm familiar with the unique challenges of each.",
    icon: "git-branch",
  },
  {
    title: "Always Learning",
    description:
      "Getting new experience, exploring new technologies, reading research papers, contributing to open source.",
    icon: "book-open",
  },
];

export const processSteps: ProcessStepDetailed[] = [
  {
    step: 1,
    title: "Discovery",
    description:
      "I start by researching user needs and gathering business insights, ensuring I understand the problem from both sides. This includes market research, user interviews, and discussions with stakeholders to set a clear direction.",
    dialogue: {
      persona: "Product Manager",
      quote:
        "We need to validate this idea before committing engineering resources. Can we run a quick prototype?",
      response:
        "I'll set up a lightweight prototype with core flows so we can test with real users this week.",
    },
  },
  {
    step: 2,
    title: "Strategic Framing",
    description:
      "I then synthesize my findings into a clear problem statement. This helps align the development process with user pain points and the project's strategic objectives, ensuring a focused approach to solving the right issues.",
    dialogue: {
      persona: "Stakeholder",
      quote:
        "How does this prioritize user needs while supporting our long-term growth strategy?",
      response:
        "The architecture emphasizes modular features and scalable patterns. I'll share a roadmap showing how technical choices align with goals.",
    },
  },
  {
    step: 3,
    title: "Designing & Architecture",
    description:
      "At this stage, I design the system architecture and UI. I collaborate with teams to explore solutions that are both user-friendly and feasible for development, ensuring ideas address key challenges effectively.",
    dialogue: {
      persona: "Frontend Developer",
      quote:
        "The animations in the profile update flow might cause lag due to re-rendering. Could we try a simpler transition?",
      response:
        "Good idea. I'll adjust to a lightweight CSS transform approach and update the component specs.",
    },
  },
  {
    step: 4,
    title: "Implementation & Validation",
    description:
      "Next, I build the product with clean, maintainable code. I create tests and gather feedback from users and stakeholders, validating both usability and technical viability before moving forward.",
    dialogue: {
      persona: "UX Researcher",
      quote:
        "For the new feature, should we conduct remote usability testing to get early feedback?",
      response:
        "Yes, let's start with moderated remote sessions. I'll create a testing guide for specific user flows.",
    },
  },
  {
    step: 5,
    title: "Refinement",
    description:
      "Based on testing and feedback, I refine the product, making necessary adjustments to improve functionality and the overall experience. This iterative phase ensures the solution is optimized for users and ready for launch.",
    dialogue: {
      persona: "Data Analyst",
      quote:
        "Our analytics show a big drop-off in the onboarding flow. Should we consider a heatmap analysis?",
      response:
        "Good approach. I'll adjust the layout to remove barriers and overlay heatmap data to test the new version.",
    },
  },
  {
    step: 6,
    title: "Launch & Optimization",
    description:
      "I work closely with the team during deployment to ensure the product is executed well. After launch, I monitor performance and feedback, making continuous improvements to optimize both user experience and business outcomes.",
    dialogue: {
      persona: "Marketing Manager",
      quote:
        "We want the new product visuals to align with our upcoming campaign theme for consistent brand experience.",
      response:
        "I'll adjust the visuals to match the campaign theme and ensure they're optimized for all platforms.",
    },
  },
];

export const languages: LanguageSkill[] = [
  {
    name: "English",
    proficiency: "Fluent",
    flag: "🇺🇸",
    needsOwnerReview: false,
  },
  {
    name: "Bengali",
    proficiency: "Native",
    flag: "🇧🇩",
    needsOwnerReview: false,
  },
  {
    name: "Hindi",
    proficiency: "Conversational",
    flag: "🇮🇳",
    needsOwnerReview: false,
  },
  {
    name: "Japanese",
    proficiency: "Very Novice",
    flag: "🇯🇵",
    needsOwnerReview: false,
  },
];

export const interests: Interest[] = [
  { name: "Product ideas & side projects", icon: "lightbulb" },
  { name: "Technical experiments & research", icon: "flask-conical" },
  { name: "UI/UX & interaction design", icon: "palette" },
  { name: "AI & LLM applications", icon: "brain" },
  { name: "Creative internet culture", icon: "globe" },
  { name: "Wes Anderson movies", icon: "film" },
];
