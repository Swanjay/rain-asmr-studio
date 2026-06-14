import type { Preset } from './types';

export const PRESETS: Preset[] = [
  { id: 'cozy-bedroom', name: 'Cozy Bedroom Rain', icon: '🛏️', config: { mood: 'cozy', visualStyle: 'realistic', rainIntensity: 'gentle', timeOfDay: 'night', cameraShot: 'medium', lighting: 'warm-lamp', sounds: ['soft-rain-window', 'quiet-room'], details: ['realistic-raindrops', 'warm-blanket', 'glowing-lamp', 'shallow-dof'] } },
  { id: 'cafe-window', name: 'Rainy Café Window', icon: '☕', config: { mood: 'peaceful', visualStyle: 'cinematic', rainIntensity: 'moderate', timeOfDay: 'afternoon', cameraShot: 'close-up', lighting: 'natural-overcast', sounds: ['soft-rain-window', 'coffee-pouring'], details: ['foggy-glass', 'steam-hot-drink', 'shallow-dof'] } },
  { id: 'forest-closeup', name: 'Forest Rain Close-up', icon: '🌲', config: { mood: 'meditative', visualStyle: 'realistic', rainIntensity: 'heavy', timeOfDay: 'morning', cameraShot: 'extreme-close', lighting: 'natural-overcast', sounds: ['heavy-rain', 'wind-trees'], details: ['realistic-raindrops', 'natural-texture', 'subtle-mist'] } },
  { id: 'miniature-street', name: 'Miniature Rainy Street', icon: '🏘️', config: { mood: 'nostalgic', visualStyle: 'tilt-shift', rainIntensity: 'moderate', timeOfDay: 'evening', cameraShot: 'aerial', lighting: 'golden-hour', sounds: ['rain-roof', 'wet-footsteps'], details: ['puddle-reflection', 'cinematic-grading', 'soft-bokeh'] } },
  { id: 'camping-tent', name: 'Camping Tent in Rain', icon: '⛺', config: { mood: 'cozy', visualStyle: 'realistic', rainIntensity: 'heavy', timeOfDay: 'night', cameraShot: 'medium', lighting: 'warm-lamp', sounds: ['rain-roof', 'distant-thunder', 'fireplace'], details: ['realistic-raindrops', 'warm-blanket', 'subtle-mist'] } },
  { id: 'japanese-alley', name: 'Japanese Alley Night Rain', icon: '🏮', config: { mood: 'melancholic', visualStyle: 'cinematic', rainIntensity: 'heavy', timeOfDay: 'night', cameraShot: 'wide', lighting: 'neon', sounds: ['heavy-rain', 'wet-footsteps'], details: ['puddle-reflection', 'cinematic-grading', 'soft-reflections'] } },
  { id: 'rainy-library', name: 'Rainy Library Desk', icon: '📚', config: { mood: 'peaceful', visualStyle: 'realistic', rainIntensity: 'gentle', timeOfDay: 'afternoon', cameraShot: 'close-up', lighting: 'warm-lamp', sounds: ['soft-rain-window', 'page-turning', 'quiet-room'], details: ['warm-blanket', 'glowing-lamp', 'shallow-dof'] } },
  { id: 'car-window', name: 'Car Window Rain at Night', icon: '🚗', config: { mood: 'melancholic', visualStyle: 'cinematic', rainIntensity: 'heavy', timeOfDay: 'night', cameraShot: 'close-up', lighting: 'neon', sounds: ['heavy-rain', 'soft-rain-window'], details: ['foggy-glass', 'window-condensation', 'cinematic-grading', 'soft-bokeh'] } },
  { id: 'indonesian-warung', name: 'Indonesian Warung in Rain', icon: '🏪', config: { mood: 'nostalgic', visualStyle: 'realistic', rainIntensity: 'heavy', timeOfDay: 'evening', cameraShot: 'medium', lighting: 'warm-lamp', sounds: ['heavy-rain', 'distant-thunder'], details: ['realistic-raindrops', 'wet-wood', 'puddle-reflection'] } },
  { id: 'rooftop-rain', name: 'Rooftop City Rain', icon: '🏙️', config: { mood: 'melancholic', visualStyle: 'cinematic', rainIntensity: 'heavy', timeOfDay: 'night', cameraShot: 'wide', lighting: 'neon', sounds: ['heavy-rain', 'wind-trees'], details: ['puddle-reflection', 'cinematic-grading', 'subtle-mist'] } },
  { id: 'beach-storm', name: 'Beach Storm', icon: '🌊', config: { mood: 'dramatic', visualStyle: 'cinematic', rainIntensity: 'torrential', timeOfDay: 'evening', cameraShot: 'wide', lighting: 'natural-overcast', sounds: ['heavy-rain', 'distant-thunder'], details: ['realistic-raindrops', 'subtle-mist', 'cinematic-grading'] } },
  { id: 'bamboo-rain', name: 'Bamboo Garden Rain', icon: '🎋', config: { mood: 'meditative', visualStyle: 'realistic', rainIntensity: 'moderate', timeOfDay: 'morning', cameraShot: 'medium', lighting: 'natural-overcast', sounds: ['soft-rain-window', 'wind-trees', 'water-dripping'], details: ['natural-texture', 'subtle-mist', 'soft-reflections', 'loopable'] } },
  { id: 'window-sill', name: 'Window Sill Puddle', icon: '🪟', config: { mood: 'peaceful', visualStyle: 'close-up', rainIntensity: 'gentle', timeOfDay: 'afternoon', cameraShot: 'extreme-close', lighting: 'natural-overcast', sounds: ['soft-rain-window', 'water-dripping'], details: ['realistic-raindrops', 'window-condensation', 'foggy-glass', 'shallow-dof'] } },
  { id: 'rainy-bookshop', name: 'Old Bookshop in Rain', icon: '📖', config: { mood: 'nostalgic', visualStyle: 'vintage', rainIntensity: 'moderate', timeOfDay: 'afternoon', cameraShot: 'medium', lighting: 'warm-lamp', sounds: ['rain-roof', 'page-turning', 'quiet-room'], details: ['warm-blanket', 'glowing-lamp', 'wet-wood', 'cinematic-grading'] } },
];

export const MOODS = [
  { value: 'cozy', label: '🏠 Cozy' },
  { value: 'peaceful', label: '🕊️ Peaceful' },
  { value: 'melancholic', label: '🌧️ Melancholic' },
  { value: 'meditative', label: '🧘 Meditative' },
  { value: 'nostalgic', label: '💭 Nostalgic' },
  { value: 'dramatic', label: '⚡ Dramatic' },
  { value: 'romantic', label: '💕 Romantic' },
  { value: 'mysterious', label: '🔮 Mysterious' },
];

export const VISUAL_STYLES = [
  { value: 'realistic', label: '📸 Realistic' },
  { value: 'cinematic', label: '🎬 Cinematic' },
  { value: 'vintage', label: '📽️ Vintage Film' },
  { value: 'tilt-shift', label: '🔍 Tilt-Shift' },
  { value: 'close-up', label: '🔬 Macro Close-up' },
  { value: 'anime', label: '🎨 Anime Style' },
  { value: 'watercolor', label: '🖌️ Watercolor' },
  { value: 'noir', label: '🖤 Film Noir' },
];

export const RAIN_INTENSITIES = [
  { value: 'drizzle', label: '🌫️ Drizzle' },
  { value: 'gentle', label: '🌧️ Gentle' },
  { value: 'moderate', label: '🌧️🌧️ Moderate' },
  { value: 'heavy', label: '🌧️🌧️🌧️ Heavy' },
  { value: 'torrential', label: '⛈️ Torrential' },
];

export const TIMES = [
  { value: 'dawn', label: '🌅 Dawn' },
  { value: 'morning', label: '☀️ Morning' },
  { value: 'afternoon', label: '🌤️ Afternoon' },
  { value: 'golden-hour', label: '🌇 Golden Hour' },
  { value: 'evening', label: '🌆 Evening' },
  { value: 'night', label: '🌙 Night' },
  { value: 'midnight', label: '🌑 Midnight' },
];

export const CAMERA_SHOTS = [
  { value: 'extreme-close', label: '🔬 Extreme Close-up' },
  { value: 'close-up', label: '📷 Close-up' },
  { value: 'medium', label: '🎥 Medium Shot' },
  { value: 'wide', label: '📐 Wide Shot' },
  { value: 'aerial', label: '🚁 Aerial/Top-down' },
  { value: 'POV', label: '👁️ POV' },
  { value: 'tracking', label: '🎬 Tracking Shot' },
];

export const LIGHTINGS = [
  { value: 'natural-overcast', label: '☁️ Natural Overcast' },
  { value: 'warm-lamp', label: '💡 Warm Lamp' },
  { value: 'neon', label: '💜 Neon Glow' },
  { value: 'golden-hour', label: '🌅 Golden Hour' },
  { value: 'moonlight', label: '🌙 Moonlight' },
  { value: 'candlelight', label: '🕯️ Candlelight' },
  { value: 'cold-blue', label: '❄️ Cold Blue' },
  { value: 'volumetric', label: '✨ Volumetric Light' },
];

export const DURATIONS = [
  { value: '5s', label: '5 detik' },
  { value: '10s', label: '10 detik' },
  { value: '15s', label: '15 detik' },
  { value: '30s', label: '30 detik' },
  { value: '60s', label: '60 detik (loop)' },
];

export const ASPECT_RATIOS = [
  { value: '16:9', label: '🖥️ 16:9 Landscape' },
  { value: '9:16', label: '📱 9:16 Portrait' },
  { value: '1:1', label: '⬜ 1:1 Square' },
  { value: '4:3', label: '📺 4:3 Classic' },
  { value: '21:9', label: '🎬 21:9 Cinematic' },
];

export const ENGINES = [
  { value: 'kling', label: 'Kling AI' },
  { value: 'veo', label: 'Google Veo' },
  { value: 'runway', label: 'Runway Gen-3' },
  { value: 'pika', label: 'Pika Labs' },
  { value: 'seedance', label: 'Seedance' },
  { value: 'luma', label: 'Luma Dream Machine' },
  { value: 'leonardo', label: 'Leonardo Motion' },
  { value: 'pixverse', label: 'PixVerse' },
  { value: 'hailuo', label: 'Hailuo MiniMax' },
  { value: 'sora', label: 'OpenAI Sora' },
];

export const SOUNDS = [
  { value: 'soft-rain-window', label: 'Soft rain on window' },
  { value: 'rain-roof', label: 'Rain on roof' },
  { value: 'heavy-rain', label: 'Heavy rain outside' },
  { value: 'distant-thunder', label: 'Distant thunder' },
  { value: 'water-dripping', label: 'Water dripping' },
  { value: 'coffee-pouring', label: 'Coffee pouring' },
  { value: 'tea-pouring', label: 'Tea pouring' },
  { value: 'fireplace', label: 'Fireplace crackling' },
  { value: 'page-turning', label: 'Page turning' },
  { value: 'keyboard-typing', label: 'Keyboard typing' },
  { value: 'wind-trees', label: 'Wind through trees' },
  { value: 'wet-footsteps', label: 'Wet footsteps' },
  { value: 'umbrella', label: 'Umbrella rain sounds' },
  { value: 'quiet-room', label: 'Quiet room tone' },
];

export const DETAILS = [
  { value: 'realistic-raindrops', label: 'Realistic raindrops' },
  { value: 'foggy-glass', label: 'Foggy glass' },
  { value: 'steam-hot-drink', label: 'Steam from hot drink' },
  { value: 'warm-blanket', label: 'Warm blanket' },
  { value: 'glowing-lamp', label: 'Glowing lamp' },
  { value: 'puddle-reflection', label: 'Puddle reflection' },
  { value: 'shallow-dof', label: 'Shallow depth of field' },
  { value: 'soft-bokeh', label: 'Soft bokeh' },
  { value: 'window-condensation', label: 'Window condensation' },
  { value: 'cinematic-grading', label: 'Cinematic color grading' },
  { value: 'natural-texture', label: 'Natural texture' },
  { value: 'loopable', label: 'Loopable motion' },
  { value: 'no-text', label: 'No text' },
  { value: 'no-watermark', label: 'No watermark' },
  { value: 'subtle-mist', label: 'Subtle mist' },
  { value: 'wet-wood', label: 'Wet wood texture' },
  { value: 'soft-reflections', label: 'Soft reflections' },
];

export const REFINEMENTS = [
  { value: 'more-cinematic', label: 'More Cinematic' },
  { value: 'more-cozy', label: 'More Cozy' },
  { value: 'more-realistic', label: 'More Realistic' },
  { value: 'more-dreamy', label: 'More Dreamy' },
  { value: 'more-minimal', label: 'More Minimal' },
  { value: 'more-asmr', label: 'More ASMR-Focused' },
  { value: 'more-loop', label: 'More Loop-Friendly' },
];
