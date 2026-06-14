import type { GeneratorConfig, GeneratedPrompt } from './types';
import { MOODS, VISUAL_STYLES, RAIN_INTENSITIES, TIMES, CAMERA_SHOTS, LIGHTINGS, SOUNDS, DETAILS, REFINEMENTS } from './options';

function getLabel(options: { value: string; label: string }[], value: string): string {
  return options.find(o => o.value === value)?.label ?? value;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom<T>(arr: T[], count: number): T[] {
  return shuffle(arr).slice(0, count);
}

const ENGINE_TEMPLATES: Record<string, (base: string, cfg: GeneratorConfig) => string> = {
  kling: (base) => `${base}\n\n--style cinematic --motion smooth-loop --quality high`,
  veo: (base) => `${base}\n\n[Veo] Cinematic, loopable, high fidelity motion.`,
  runway: (base) => `${base}\n\n/runway cinematic, smooth camera, loop-ready, high detail`,
  pika: (base) => `${base}\n\n--style realistic --motion gentle --loop true`,
  seedance: (base) => `${base}\n\n[Seedance] Cinematic rain scene, seamless loop, ASMR quality.`,
  luma: (base) => `${base}\n\n/luma cinematic, smooth motion, rain ambience, loopable`,
  leonardo: (base) => `${base}\n\n--preset cinematic --motion smooth --rainIntensity high`,
  pixverse: (base) => `${base}\n\n[PixVerse] Cinematic rain ASMR, realistic water physics, loop-ready.`,
  hailuo: (base) => `${base}\n\n[Hailuo] Cinematic rain, smooth loop, high quality ASMR scene.`,
  sora: (base) => `${base}\n\n[Sora] Photorealistic cinematic rain scene with smooth continuous motion, perfect loop, ASMR ambience.`,
};

export function generatePrompt(cfg: GeneratorConfig): string {
  const moodLabel = getLabel(MOODS, cfg.mood);
  const styleLabel = getLabel(VISUAL_STYLES, cfg.visualStyle);
  const rainLabel = getLabel(RAIN_INTENSITIES, cfg.rainIntensity);
  const timeLabel = getLabel(TIMES, cfg.timeOfDay);
  const cameraLabel = getLabel(CAMERA_SHOTS, cfg.cameraShot);
  const lightLabel = getLabel(LIGHTINGS, cfg.lighting);

  const soundLabels = cfg.sounds.map(s => getLabel(SOUNDS, s));
  const detailLabels = cfg.details.map(d => getLabel(DETAILS, d));
  const refinementLabels = cfg.refinements.map(r => getLabel(REFINEMENTS, r));

  let prompt = `A ${moodLabel.toLowerCase()} rain ASMR scene.\n\n`;
  prompt += `Visual: ${styleLabel} style, ${cameraLabel} shot, ${lightLabel} lighting.\n`;
  prompt += `Rain: ${rainLabel} rain at ${timeLabel.toLowerCase()}.\n`;

  if (soundLabels.length > 0) {
    prompt += `Audio: ${soundLabels.join(', ')}.\n`;
  }
  if (detailLabels.length > 0) {
    prompt += `Details: ${detailLabels.join(', ')}.\n`;
  }
  if (refinementLabels.length > 0) {
    prompt += `Style notes: ${refinementLabels.join(', ')}.\n`;
  }

  prompt += `\nSeamless loop, no cuts, no text overlay, cinematic quality, relaxing ASMR atmosphere.`;

  const engineFn = ENGINE_TEMPLATES[cfg.outputEngine] ?? ENGINE_TEMPLATES.kling;
  return engineFn(prompt, cfg);
}

export function generateVariations(cfg: GeneratorConfig, count: number = 5): GeneratedPrompt[] {
  const variations: GeneratedPrompt[] = [];

  const moods = shuffle(MOODS);
  const styles = shuffle(VISUAL_STYLES);
  const cameras = shuffle(CAMERA_SHOTS);
  const lights = shuffle(LIGHTINGS);
  const soundsAll = shuffle(SOUNDS);
  const detailsAll = shuffle(DETAILS);

  for (let i = 0; i < count; i++) {
    const varied: GeneratorConfig = {
      ...cfg,
      mood: cfg.mood || moods[i % moods.length].value,
      visualStyle: styles[i % styles.length].value,
      cameraShot: cameras[i % cameras.length].value,
      lighting: lights[i % lights.length].value,
      sounds: cfg.sounds.length > 0 ? pickRandom(soundsAll, 2 + i % 2).map(s => s.value) : cfg.sounds,
      details: cfg.details.length > 0 ? pickRandom(detailsAll, 3 + i % 3).map(d => d.value) : cfg.details,
    };

    variations.push({
      id: crypto.randomUUID(),
      text: generatePrompt(varied),
      engine: cfg.outputEngine || 'kling',
      timestamp: Date.now() + i,
    });
  }

  return variations;
}

export function randomizeConfig(): GeneratorConfig {
  return {
    preset: null,
    mood: pickRandom(MOODS, 1)[0].value,
    visualStyle: pickRandom(VISUAL_STYLES, 1)[0].value,
    rainIntensity: pickRandom(RAIN_INTENSITIES, 1)[0].value,
    timeOfDay: pickRandom(TIMES, 1)[0].value,
    cameraShot: pickRandom(CAMERA_SHOTS, 1)[0].value,
    lighting: pickRandom(LIGHTINGS, 1)[0].value,
    duration: '15s',
    aspectRatio: '16:9',
    outputEngine: 'kling',
    sounds: pickRandom(SOUNDS, 2 + Math.floor(Math.random() * 2)).map(s => s.value),
    details: pickRandom(DETAILS, 3 + Math.floor(Math.random() * 3)).map(d => d.value),
    refinements: pickRandom(REFINEMENTS, Math.floor(Math.random() * 3)).map(r => r.value),
  };
}
