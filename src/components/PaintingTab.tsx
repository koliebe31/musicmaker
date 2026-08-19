import React, { useState } from 'react';
import { PAINTING_CATEGORIES } from '../data/extraThemes';
import { ASPECT_RATIO_OPTIONS } from '../data/songPresets';
import { CopyButton } from './CopyButton';
import { soundFx } from '../utils/audio';
import { Palette, Check, Sparkles } from 'lucide-react';
import { AspectRatioType, FontSizeLevel } from '../types';

interface PaintingTabProps {
  fontSize: FontSizeLevel;
}

export const PaintingTab: React.FC<PaintingTabProps> = ({ fontSize }) => {
  const [selectedCatId, setSelectedCatId] = useState(PAINTING_CATEGORIES[0].id);
  const [aspectRatio, setAspectRatio] = useState<AspectRatioType>('16:9');
  const [customSubject, setCustomSubject] = useState('');

  const currentCategory = PAINTING_CATEGORIES.find((c) => c.id === selectedCatId) || PAINTING_CATEGORIES[0];
  const ratioLabel = ASPECT_RATIO_OPTIONS.find((r) => r.id === aspectRatio)?.label || '가로형 (16:9)';

  const generatedPrompt = currentCategory.prompt(
    customSubject.trim(),
    currentCategory.artStyle,
    ratioLabel
  );

  const getTextClass = () => {
    switch (fontSize) {
      case 'xlarge':
        return 'text-lg sm:text-xl leading-relaxed';
      case 'large':
        return 'text-base sm:text-lg leading-relaxed';
      default:
        return 'text-sm sm:text-base leading-relaxed';
    }
  };

  return (
    <div className="bg-white rounded-3xl border-3 border-emerald-400 shadow-md p-4 sm:p-6">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-emerald-100">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center p-2 rounded-2xl bg-emerald-600 text-white text-lg shadow-sm">
            <Palette className="w-6 h-6" />
          </span>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              시니어 맞춤 멋진 그림 그리기 프롬프트
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium">
              꽃, 풍경, 정겨운 고향, 손주 초상화 등 원하는 그림 스타일을 터치하세요!
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          확장 수업: AI 그림
        </span>
      </div>

      {/* 1. Category Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          1. 어떤 그림을 그리고 싶으신가요? (그림 주제 선택)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {PAINTING_CATEGORIES.map((cat) => {
            const isSelected = selectedCatId === cat.id;
            return (
              <button
                key={cat.id}
                id={`btn-paint-${cat.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  setSelectedCatId(cat.id);
                }}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-3 ring-emerald-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <span className="text-2xl sm:text-3xl shrink-0">{cat.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center justify-between">
                    <span>{cat.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                  </div>
                  <p className="text-xs text-slate-600">{cat.subLabel}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Custom Detail (Optional) */}
      <div className="mt-5 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
        <label className="block text-slate-900 font-extrabold text-xs sm:text-sm mb-1">
          2. 특별히 그리고 싶은 구체적인 대상이 있나요? (선택 사항):
        </label>
        <input
          type="text"
          value={customSubject}
          onChange={(e) => setCustomSubject(e.target.value)}
          placeholder="예: 붉은 동백꽃과 참새 두 마리, 시골 외갓집 감나무, 활짝 웃는 우리 손녀"
          className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* 3. Aspect Ratio */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          3. 그림 모양 (화면 비율)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {ASPECT_RATIO_OPTIONS.map((ratio) => {
            const isSelected = aspectRatio === ratio.id;
            return (
              <button
                key={ratio.id}
                id={`btn-paint-ratio-${ratio.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  setAspectRatio(ratio.id as AspectRatioType);
                }}
                className={`flex flex-col p-3 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-3 ring-emerald-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <div className="font-extrabold text-sm text-slate-900">{ratio.label}</div>
                <p className="text-xs text-emerald-700 font-semibold mt-0.5">{ratio.subLabel}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Output */}
      <div className="mt-6 bg-slate-900 text-slate-100 rounded-2xl p-4 sm:p-5 border-2 border-emerald-500 relative">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs text-emerald-300 font-bold">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            AI 그림 생성 맞춤 프롬프트
          </span>
          <span className="text-slate-400">제미나이 / Imagen 붙여넣기용</span>
        </div>
        <pre className={`font-sans whitespace-pre-wrap text-slate-100 ${getTextClass()}`}>
          {generatedPrompt}
        </pre>
      </div>

      {/* Copy Button */}
      <CopyButton
        id="btn-copy-painting"
        textToCopy={generatedPrompt}
        label="그림 프롬프트 복사하기"
      />
    </div>
  );
};
