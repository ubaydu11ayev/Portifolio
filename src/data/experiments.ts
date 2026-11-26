export interface ExperimentItem {
  id: string;
  title: string;
  category: 'JS' | 'CSS' | 'AI' | 'UI' | 'Creative';
  tag: string;
  description: string;
}

export const experimentsData: ExperimentItem[] = [
  {
    id: "exp-particles",
    title: "Magnetic Gold Particles",
    category: "JS",
    tag: "EXP_01 // CANVAS2D",
    description: "Interactive particle grid reacting dynamically to cursor movement with spring physics."
  },
  {
    id: "exp-css-morph",
    title: "Obsidian Conic Morph",
    category: "CSS",
    tag: "EXP_02 // PURE_CSS",
    description: "Smooth 3D rotating gold gradient ring with glowing glass reflection."
  },
  {
    id: "exp-ai-synth",
    title: "AI Prompt Simulator",
    category: "AI",
    tag: "EXP_03 // LLM_STREAM",
    description: "Simulated token-by-token streaming inference engine with parameter controls."
  },
  {
    id: "exp-ui-slider",
    title: "Neumorphic Cyber Slider",
    category: "UI",
    tag: "EXP_04 // MICRO_INTERACTION",
    description: "Tactile range slider with gold haptic glow and audio tick frequency feedback."
  },
  {
    id: "exp-flowfield",
    title: "Golden Flow Field",
    category: "Creative",
    tag: "EXP_05 // MATH_ART",
    description: "Perlin-noise driven vector force fields rendered in HTML5 canvas."
  }
];
