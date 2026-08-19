export type VocalType = 'male' | 'female' | 'duet';

export type GenreType = 'trot' | 'folk7080' | 'ballad' | 'gukak' | 'disco';

export type TopicType = 'years' | 'spouse' | 'children' | 'youth' | 'hometown';

export type MoodType = 'exciting' | 'touching' | 'peaceful' | 'energetic';

export type BackgroundType = 'concert' | 'livecafe' | 'studio' | 'festival';

export type AspectRatioType = '16:9' | '9:16' | '1:1';

export type CameraAngleType = 'closeup' | 'zoomin' | 'cinematic';

export type SingerActionType = 'microphone' | 'clapping' | 'heart';

export type FontSizeLevel = 'normal' | 'large' | 'xlarge';

export type AppTab = 'song' | 'painting' | 'poetry' | 'guide' | 'saved';

export interface PromptState {
  // Step 1
  vocal: VocalType;
  genre: GenreType;
  topic: TopicType;
  mood: MoodType;
  customTopicDetail?: string;

  // Step 2 (Auto linked with manual override)
  genderAuto: string;
  costumeAuto: string;
  background: BackgroundType;
  aspectRatio: AspectRatioType;
  photoStyle: 'realistic' | 'caricature' | 'retro';

  // Step 3 (Auto linked)
  cameraAngle: CameraAngleType;
  singerAction: SingerActionType;
}

export interface SavedPromptItem {
  id: string;
  timestamp: number;
  title: string;
  vocalLabel: string;
  genreLabel: string;
  topicLabel: string;
  musicPrompt: string;
  imagePrompt: string;
  videoPrompt: string;
  isFavorite?: boolean;
}
