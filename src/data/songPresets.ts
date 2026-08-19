import { VocalType, GenreType, TopicType, MoodType, BackgroundType, AspectRatioType, CameraAngleType, SingerActionType, PromptState } from '../types';

export interface OptionItem<T> {
  id: T;
  label: string;
  subLabel?: string;
  icon: string;
  description?: string;
}

export const VOCAL_OPTIONS: OptionItem<VocalType>[] = [
  {
    id: 'male',
    label: '남성 보컬',
    subLabel: '중후하고 따뜻한 목소리',
    icon: '👨‍🎤',
  },
  {
    id: 'female',
    label: '여성 보컬',
    subLabel: '맑고 애절한 목소리',
    icon: '👩‍🎤',
  },
  {
    id: 'duet',
    label: '남녀 듀엣',
    subLabel: '서로 화음을 맞추는 하모니',
    icon: '👥',
  },
];

export const GENRE_OPTIONS: OptionItem<GenreType>[] = [
  {
    id: 'trot',
    label: '신나는 트로트',
    subLabel: '신명나는 꺾기와 쿵짝 리듬',
    icon: '🎺',
    description: '색소폰과 경쾌한 템포가 어우러진 신명나는 전통 가요',
  },
  {
    id: 'folk7080',
    label: '7080 통기타 포크송',
    subLabel: '통기타와 하모니카의 아련한 추억',
    icon: '🎸',
    description: '어쿠스틱 기타와 서정적인 멜로디의 낭만적인 포크 음악',
  },
  {
    id: 'ballad',
    label: '감성 발라드',
    subLabel: '가슴을 울리는 감동 멜로디',
    icon: '🎹',
    description: '피아노와 웅장한 스트링 사운드가 어우러진 애절한 명곡',
  },
  {
    id: 'gukak',
    label: '구성진 국악 가요',
    subLabel: '우리 가락 민요와 판소리 풍',
    icon: '🥁',
    description: '대금, 해금, 장구 장단이 들어간 흥겨운 퓨전 국악',
  },
  {
    id: 'disco',
    label: '경쾌한 롤러장 디스코',
    subLabel: '어깨가 들썩이는 8090 댄스',
    icon: '🕺',
    description: '신디사이저 비트와 시원한 브라스가 돋보이는 신나는 댄스곡',
  },
];

export const TOPIC_OPTIONS: OptionItem<TopicType>[] = [
  {
    id: 'years',
    label: '지나온 세월과 인생',
    subLabel: '눈물과 웃음으로 걸어온 나의 삶',
    icon: '⏳',
    description: '청춘을 바쳐 살아온 인생의 회한과 자부심을 노래',
  },
  {
    id: 'spouse',
    label: '짝꿍(배우자)에 대한 고마움',
    subLabel: '평생 내 곁을 지켜준 소중한 사람',
    icon: '💖',
    description: '검은 머리 파뿌리 되도록 함께해 준 남편/아내에게 전하는 진심',
  },
  {
    id: 'children',
    label: '자식들을 향한 따뜻한 사랑',
    subLabel: '건강하게 자라준 아이들에게',
    icon: '👨‍👩‍👧‍👦',
    description: '세상 무엇보다 소중한 자녀들의 행복을 바라는 부모의 마음',
  },
  {
    id: 'youth',
    label: '청춘의 활기 & 인생은 지금부터',
    subLabel: '나이는 숫자일 뿐! 오늘이 가장 젊은 날',
    icon: '🔥',
    description: '열정과 희망을 가득 담은 유쾌하고 당당한 에너지',
  },
  {
    id: 'hometown',
    label: '그리운 고향과 어머니 생각',
    subLabel: '어릴 적 뛰어놀던 정겨운 고향',
    icon: '🌸',
    description: '따스한 고향 풍경과 어머니의 된장찌개 밥상을 회상',
  },
];

export const MOOD_OPTIONS: OptionItem<MoodType>[] = [
  { id: 'exciting', label: '신나고 경쾌하게', icon: '✨' },
  { id: 'touching', label: '애절하고 감동적이게', icon: '💧' },
  { id: 'peaceful', label: '따스하고 편안하게', icon: '☀️' },
  { id: 'energetic', label: '당당하고 힘차게', icon: '💪' },
];

export const BACKGROUND_OPTIONS: OptionItem<BackgroundType>[] = [
  {
    id: 'concert',
    label: '화려한 대형 콘서트',
    subLabel: '눈부신 조명과 환호하는 관객들',
    icon: '🌟',
  },
  {
    id: 'livecafe',
    label: '아늑한 7080 라이브 카페',
    subLabel: '은은한 조명과 나무 인테리어',
    icon: '☕',
  },
  {
    id: 'studio',
    label: '방송국 가요무대 스튜디오',
    subLabel: '고급스러운 무대 세트와 핀조명',
    icon: '📺',
  },
  {
    id: 'festival',
    label: '푸른 잔디 야외 페스티벌',
    subLabel: '맑은 하늘과 햇살 가득한 야외 무대',
    icon: '🎪',
  },
];

export const ASPECT_RATIO_OPTIONS: OptionItem<AspectRatioType>[] = [
  {
    id: '16:9',
    label: '가로형 (16:9)',
    subLabel: '🖥️ 유튜브 영상 / TV 화면용',
    icon: '📺',
  },
  {
    id: '9:16',
    label: '세로형 (9:16)',
    subLabel: '📱 스마트폰 / 쇼츠 / 릴스용',
    icon: '📱',
  },
  {
    id: '1:1',
    label: '정방형 (1:1)',
    subLabel: '🔲 앨범 커버 / 카톡 프로필용',
    icon: '💿',
  },
];

export const CAMERA_ANGLE_OPTIONS: OptionItem<CameraAngleType>[] = [
  {
    id: 'closeup',
    label: '정면 클로즈업 샷',
    subLabel: '가수의 생생한 눈빛과 표정 집중',
    icon: '🎬',
  },
  {
    id: 'zoomin',
    label: '부드러운 줌인 & 회전',
    subLabel: '음악의 하이라이트에 맞춰 다가가는 카메라',
    icon: '🎥',
  },
  {
    id: 'cinematic',
    label: '무대 전체 시네마틱 샷',
    subLabel: '화려한 무대와 가수를 함께 담아내는 샷',
    icon: '🌌',
  },
];

export const SINGER_ACTION_OPTIONS: OptionItem<SingerActionType>[] = [
  {
    id: 'microphone',
    label: '마이크를 잡고 열창',
    subLabel: '한 손에 마이크를 쥐고 감정을 담아 노래',
    icon: '🎤',
  },
  {
    id: 'clapping',
    label: '박자 맞추며 미소',
    subLabel: '신나게 박수치며 관객과 눈맞춤',
    icon: '👏',
  },
  {
    id: 'heart',
    label: '가슴에 손을 얹고 애절하게',
    subLabel: '마음 깊은 진심을 전달하는 제스처',
    icon: '🤲',
  },
];

// Helper to get auto-linked gender text based on Vocal
export function getAutoGenderText(vocal: VocalType): string {
  switch (vocal) {
    case 'male':
      return '멋진 한국 중년 남성 가수';
    case 'female':
      return '우아하고 아름다운 한국 중년 여성 가수';
    case 'duet':
      return '다정한 한국 남녀 듀엣 가수';
  }
}

// Helper to get auto-linked costume based on Genre
export function getAutoCostumeText(genre: GenreType, vocal: VocalType): string {
  switch (genre) {
    case 'trot':
      return vocal === 'female'
        ? '반짝이는 스팽글 장식이 돋보이는 화려하고 세련된 무대 드레스'
        : '은은한 광택과 금빛 라인이 들어간 멋진 무대 정장 자켓';
    case 'folk7080':
      return vocal === 'female'
        ? '따뜻한 아이보리 니트 카디건과 롱스커트, 낭만적인 포크 스타일'
        : '단정한 셔츠 위에 걸친 따뜻한 니트 조끼와 청바지, 통기타 멜빵';
    case 'ballad':
      return vocal === 'female'
        ? '우아한 실루엣의 네이비 블루 롱 이브닝 드레스'
        : '단정하고 품격 있는 블랙 턱시도와 나비넥타이';
    case 'gukak':
      return vocal === 'female'
        ? '파스텔톤의 고운 비단 당의와 풍성한 한복 치마'
        : '고급스러운 옥색 실크 두루마기와 갓을 갖춘 멋진 한복';
    case 'disco':
      return vocal === 'female'
        ? '레트로풍의 화려한 네온 컬러 블라우스와 와이드 팬츠'
        : '경쾌한 롤러장 스타일의 메탈릭 자켓과 복고풍 셔츠';
  }
}

// 1. Generate Step 1 Music Prompt
export function buildMusicPrompt(state: PromptState): string {
  const vocalItem = VOCAL_OPTIONS.find((v) => v.id === state.vocal)?.label || '남성 보컬';
  const genreItem = GENRE_OPTIONS.find((g) => g.id === state.genre)?.label || '트로트';
  const topicItem = TOPIC_OPTIONS.find((t) => t.id === state.topic)?.label || '지나온 세월';
  const moodItem = MOOD_OPTIONS.find((m) => m.id === state.mood)?.label || '신나고 경쾌하게';

  const detailNote = state.customTopicDetail ? `\n- 추가 강조 내용: ${state.customTopicDetail}` : '';

  let instrumentGuidance = '';
  if (state.genre === 'trot') {
    instrumentGuidance = '악기: 브라스 섹션(색소폰, 트럼펫), 아코디언, 드럼 쿵짝 비트 (128 BPM)';
  } else if (state.genre === 'folk7080') {
    instrumentGuidance = '악기: 어쿠스틱 통기타 핑거피킹, 하모니카, 서정적인 첼로 (95 BPM)';
  } else if (state.genre === 'ballad') {
    instrumentGuidance = '악기: 감미로운 그랜드 피아노, 풍성한 오케스트라 현악기 스트링 (78 BPM)';
  } else if (state.genre === 'gukak') {
    instrumentGuidance = '악기: 대금, 해금, 가야금, 장구와 북 장단 (신명나는 굿거리/자진모리 장단)';
  } else {
    instrumentGuidance = '악기: 아날로그 신디사이저, 펑키한 베이스기타, 디스코 드럼비트 (124 BPM)';
  }

  return `[제미나이 음악 및 가사 생성 프롬프트]
당신은 대한민국 최고의 작곡가이자 히트곡 작사가입니다.
아래 조건에 딱 맞는 명곡을 만들어 주세요:

1. 음악 정보
- 보컬 구성: ${vocalItem}
- 음악 장르: ${genreItem}
- 가사 주제: ${topicItem}
- 곡의 분위기: ${moodItem}
- ${instrumentGuidance}${detailNote}

2. 요청 작업:
- 가슴을 울리는 멋진 노래 제목 (3개 추천)
- [1절] - [후렴구(싸비)] - [2절] - [후렴구] - [간주] - [클라이맥스] - [아웃트로] 구조의 완성도 높은 가사 작성
- 시니어 세대가 쉽게 따라 부를 수 있고 마음 깊이 공감되는 정겨운 어휘와 운율 사용
- Suno / Lyria AI 음악 제작 프로그램에 바로 입력할 수 있는 [Style Prompt]와 [Lyrics] 형식으로 정리해 주세요.`;
}

// 2. Generate Step 2 Image Prompt
export function buildImagePrompt(state: PromptState): string {
  const gender = getAutoGenderText(state.vocal);
  const costume = getAutoCostumeText(state.genre, state.vocal);
  const backgroundItem = BACKGROUND_OPTIONS.find((b) => b.id === state.background)?.label || '화려한 콘서트';
  const ratioItem = ASPECT_RATIO_OPTIONS.find((r) => r.id === state.aspectRatio)?.label || '세로형 (9:16)';
  const genreItem = GENRE_OPTIONS.find((g) => g.id === state.genre)?.label || '트로트';

  return `[가수 이미지 생성 프롬프트 (제미나이 / Imagen / 미드저니)]
첨부된 본인 사진(얼굴)의 정겨운 이목구비와 따뜻한 인상을 그대로 살려서, ${genreItem} 명곡을 부르는 프로 가수의 멋진 프로필 사진을 생성해 주세요.

[상세 연동 조건]
1. 인물 특징: ${gender}, 행복하고 자신감 넘치는 온화한 미소
2. 의상 연동: ${costume}
3. 배경 장소: ${backgroundItem}
4. 조명 및 분위기: 주인공을 환하게 돋보이게 하는 프로페셔널 스포트라이트 조명, 8K 초고화질, 영화 같은 시네마틱 톤
5. 화면 비율: ${ratioItem}
6. 스타일: 실사풍의 선명하고 또렷한 고해상도 인물 사진 (Natural Realistic Photo, Masterpiece)`;
}

// 3. Generate Step 3 Video / Lip-sync Prompt
export function buildVideoPrompt(state: PromptState): string {
  const genreItem = GENRE_OPTIONS.find((g) => g.id === state.genre)?.label || '트로트';
  const cameraItem = CAMERA_ANGLE_OPTIONS.find((c) => c.id === state.cameraAngle)?.label || '정면 클로즈업 샷';
  const actionItem = SINGER_ACTION_OPTIONS.find((a) => a.id === state.singerAction)?.label || '마이크를 잡고 열창';

  return `[Google Flow / 립싱크 비디오 생성 프롬프트]
앞서 생성된 가수의 이미지와 음악에 맞춰 생동감 넘치는 무대 영상 및 립싱크 비디오를 생성해 주세요.

[상세 연동 조건]
1. 모션 연동: 가수가 ${actionItem}하며, ${genreItem} 음악의 박자와 멜로디에 맞춰 생생하고 정확한 입모양(립싱크)으로 노래하고 있습니다.
2. 카메라 연출: ${cameraItem} 기법으로 가수의 풍부한 표정과 감정선을 부드럽게 담아냅니다.
3. 영상 품질: 60fps 부드러운 움직임, 눈 깜빡임과 숨을 들이쉬는 자연스러운 흉곽 모션, 무대 조명의 반짝이는 반사광 효과.
4. 분위기: 실제 TV 가요 프로그램이나 대형 콘서트 실황을 보는 듯한 고품격 무대 영상.`;
}

// 4. Generate Master Combined Prompt
export function buildMasterPrompt(state: PromptState): string {
  const music = buildMusicPrompt(state);
  const image = buildImagePrompt(state);
  const video = buildVideoPrompt(state);

  return `========================================
🎵 [나만의 노래 만들기 전체 프롬프트 세트]
========================================

1️⃣ [1단계: 제미나이 음악 & 가사 프롬프트]
${music}

----------------------------------------
2️⃣ [2단계: 가수 이미지 생성 프롬프트]
${image}

----------------------------------------
3️⃣ [3단계: 립싱크 영상 생성 프롬프트]
${video}
========================================`;
}

export const INITIAL_PROMPT_STATE: PromptState = {
  vocal: 'male',
  genre: 'trot',
  topic: 'years',
  mood: 'exciting',
  genderAuto: '멋진 한국 중년 남성 가수',
  costumeAuto: '은은한 광택과 금빛 라인이 들어간 멋진 무대 정장 자켓',
  background: 'concert',
  aspectRatio: '9:16',
  photoStyle: 'realistic',
  cameraAngle: 'closeup',
  singerAction: 'microphone',
};
