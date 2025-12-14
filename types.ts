
export type Platform = 'TikTok' | 'Instagram Reels' | 'YouTube Shorts' | 'YouTube Long';

export type ViralStyle = 
  | 'Motivational' 
  | 'Luxury' 
  | 'Controversial' 
  | 'Dark Psychology' 
  | 'Educational' 
  | 'Storytelling'
  | 'Comedy';

export interface Scene {
  scene_number: number;
  visual_description: string;
  audio_script: string;
  duration_seconds: number;
  image_url?: string; // Nova propriedade para o Storyboard
}

export interface ViralContent {
  title: string;
  hook: string;
  script: Scene[];
  caption: string;
  hashtags: string[];
  thumbnail_text: string;
  cta: string;
  estimated_virality_score: number;
}

export interface ViralIdea {
  title: string;
  concept: string;
  why_it_works: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
}

export interface GeneratorState {
  topic: string;
  style: ViralStyle;
  platform: Platform;
}
