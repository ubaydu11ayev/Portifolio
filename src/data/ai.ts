export interface AiCapability {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  badge: string;
}

export const aiCapabilities: AiCapability[] = [
  {
    id: "ai-1",
    title: "AI Integrations",
    subtitle: "LLM & Vector Search",
    description: "Embedding OpenAI, Claude, and custom vector embeddings into responsive web applications.",
    iconName: "Bot",
    badge: "CORE"
  },
  {
    id: "ai-2",
    title: "Generative AI UIs",
    subtitle: "Streaming & Multi-modal",
    description: "Crafting real-time streaming token interfaces, prompt sandboxes, and image generator suites.",
    iconName: "Sparkles",
    badge: "POPULAR"
  },
  {
    id: "ai-3",
    title: "AI Developer Tools",
    subtitle: "Accelerated Workflows",
    description: "Utilizing AI coding assistants, automated test generation, and automated documentation flows.",
    iconName: "Terminal",
    badge: "WORKFLOW"
  },
  {
    id: "ai-4",
    title: "Smart AI Websites",
    subtitle: "Adaptive Web Apps",
    description: "Building web platforms that personalize content and context dynamically with AI models.",
    iconName: "Globe",
    badge: "NEXT-GEN"
  },
  {
    id: "ai-5",
    title: "AI Media Pipelines",
    subtitle: "Audio, Image & Video",
    description: "Handling multi-modal media processing APIs, image generation pipelines, and audio transcription.",
    iconName: "Video",
    badge: "MEDIA"
  },
  {
    id: "ai-6",
    title: "Workflow Automation",
    subtitle: "Agentic Systems",
    description: "Automating repetitive dev operations and content processing through autonomous AI agents.",
    iconName: "Workflow",
    badge: "AUTOMATION"
  }
];
