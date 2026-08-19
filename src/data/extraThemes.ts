export interface PaintingCategory {
  id: string;
  label: string;
  icon: string;
  subLabel: string;
  artStyle: string;
  prompt: (subject: string, mood: string, ratio: string) => string;
}

export const PAINTING_CATEGORIES: PaintingCategory[] = [
  {
    id: 'flower',
    label: '🌸 활짝 핀 꽃과 정원',
    subLabel: '목련, 동백, 들꽃 수채화',
    icon: '🌺',
    artStyle: '따뜻하고 맑은 수채화 (Watercolor)',
    prompt: (subject, mood, ratio) =>
      `[제미나이/Imagen 이미지 생성 프롬프트]\n따스한 봄 햇살이 비추는 정원에 ${subject || '알록달록 아름다운 야생화와 목련꽃'}이 흐드러지게 핀 풍경을 그려주세요. 화풍은 ${mood || '물감이 맑고 투명하게 번지는 서정적인 수채화 풍'}으로, 섬세한 붓터치와 화사한 색채를 살려주세요. 화면 비율: ${ratio}. 고해상도 예술 작품.`,
  },
  {
    id: 'landscape',
    label: '🏞️ 정겨운 고향과 산수화',
    subLabel: '초가집, 단풍, 강변 풍경',
    icon: '🌄',
    artStyle: '한국화 및 동양 산수화 (Traditional Ink Wash)',
    prompt: (subject, mood, ratio) =>
      `[제미나이/Imagen 이미지 생성 프롬프트]\n안개 낀 아침, ${subject || '정겨운 돌담길과 붉게 물든 감나무가 있는 평화로운 고향 마을'} 풍경을 그려주세요. 화풍은 ${mood || '먹의 농담이 깊고 은은한 한국 산수화 느낌'}으로, 바라보기만 해도 마음이 편안해지는 고즈넉한 정취를 담아주세요. 화면 비율: ${ratio}.`,
  },
  {
    id: 'family',
    label: '👨‍👩‍👧‍👦 따뜻한 가족 & 손주 초상화',
    subLabel: '사랑스러운 손주, 단란한 가족',
    icon: '🎨',
    artStyle: '포근한 유화 및 파스텔화 (Warm Oil Painting)',
    prompt: (subject, mood, ratio) =>
      `[제미나이/Imagen 이미지 생성 프롬프트]\n첨부된 사진 속 ${subject || '해맑게 웃고 있는 귀여운 손주와 온화한 할머니/할아버지'}의 모습을 그려주세요. 화풍은 ${mood || '따스한 노란빛 조명의 클래식 유화 기법'}으로, 인물의 눈가 주름과 따뜻한 표정을 사랑스럽고 온화하게 표현해 주세요. 화면 비율: ${ratio}.`,
  },
  {
    id: 'retro',
    label: '📻 추억의 7080 레트로 풍경',
    subLabel: '옛 골목길, 만화방, 다방',
    icon: '🏛️',
    artStyle: '아련한 빈티지 일러스트 (Vintage Retro)',
    prompt: (subject, mood, ratio) =>
      `[제미나이/Imagen 이미지 생성 프롬프트]\n1970~80년대 한국의 ${subject || '정겨운 골목길, 빨간 우체통과 구멍가게'} 풍경을 그려주세요. 화풍은 ${mood || '아련한 노스탤지어 필름 카메라 색감'}으로, 어릴 적 따뜻했던 추억이 고스란히 묻어나는 풍경화입니다. 화면 비율: ${ratio}.`,
  },
];

export interface PoemCategory {
  id: string;
  label: string;
  icon: string;
  subLabel: string;
  prompt: (title: string, tone: string) => string;
}

export const POEM_CATEGORIES: PoemCategory[] = [
  {
    id: 'seasons',
    label: '🍃 계절의 변화와 사색',
    subLabel: '봄날의 꽃잎, 가을 낙엽, 눈꽃',
    icon: '🍁',
    prompt: (title, tone) =>
      `[제미나이 감성 시(詩) 창작 프롬프트]\n당신은 한국의 대표 서정시인(김소월, 박목월, 나태주)입니다.\n제목: "${title || '어느덧 찾아온 가을 길목에서'}"\n\n- 주제: 계절의 순환 속에서 느끼는 삶의 고마움과 은은한 사색\n- 분위기: ${tone || '따뜻하고 울림이 있는 편안한 어조'}\n- 구성: 총 3~4연으로 이루어진 아름다운 한글 시\n- 낭송하기 좋도록 부드러운 운율과 깊은 여운을 주는 시어로 지어주세요.`,
  },
  {
    id: 'family_poem',
    label: '💌 짝꿍과 자식에게 전하는 편지 시',
    subLabel: '평생 가슴에 담아둔 사랑의 고백',
    icon: '💌',
    prompt: (title, tone) =>
      `[제미나이 가족 헌정 시 창작 프롬프트]\n수십 년 동안 함께 비바람을 견뎌온 사랑하는 ${title || '나의 소중한 짝꿍(아내/남편)'}에게 바치는 감동적인 시를 지어주세요.\n\n- 핵심 감정: 말로는 다 하지 못했던 깊은 고마움과 미안함, 앞으로 함께 걸어갈 시간에 대한 축복\n- 어조: ${tone || '진솔하고 눈시울이 붉어지는 따뜻한 고백'}\n- 스마트폰 카카오톡으로 전송했을 때 읽기 편하도록 알맞은 줄바꿈과 정갈한 문장으로 작성해 주세요.`,
  },
  {
    id: 'memoir',
    label: '📖 나의 인생 100자 회고록 (자서전 첫걸음)',
    subLabel: '내 삶의 가장 빛났던 순간들',
    icon: '📜',
    prompt: (title, tone) =>
      `[제미나이 인생 회고록 및 수필 프롬프트]\n나의 인생 이야기 "${title || '내가 걸어온 길, 후회 없이 사랑했다'}"를 주제로 한 편의 감동적인 짧은 수필(에세이)을 써주세요.\n\n- 내용: 가난했지만 정이 넘쳤던 젊은 날의 분투, 가정을 이루고 자식들을 키워낸 보람, 황혼에 바라본 삶의 아름다움\n- 문체: ${tone || '담담하면서도 가슴 벅찬 희망을 주는 따뜻한 어조'}\n- 자녀들과 손주들에게 전하는 인생의 지혜와 덕담을 마지막에 덧붙여 주세요.`,
  },
];
