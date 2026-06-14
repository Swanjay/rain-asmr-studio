export type TabMode = 'simple' | 'creator' | 'pro';

export interface Preset {
  id: string;
  name: string;
  icon: string;
  config: Partial<GeneratorConfig>;
}

export interface GeneratorConfig {
  preset: string | null;
  mood: string;
  visualStyle: string;
  rainIntensity: string;
  timeOfDay: string;
  cameraShot: string;
  lighting: string;
  duration: string;
  aspectRatio: string;
  outputEngine: string;
  sounds: string[];
  details: string[];
  refinements: string[];
}

export interface GeneratedPrompt {
  id: string;
  text: string;
  engine: string;
  timestamp: number;
}
