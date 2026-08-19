import React, { useState } from 'react';
import { POEM_CATEGORIES } from '../data/extraThemes';
import { CopyButton } from './CopyButton';
import { soundFx } from '../utils/audio';
import { PenTool, Check, Sparkles, BookOpen } from 'lucide-react';
import { FontSizeLevel } from '../types';

interface PoemTabProps {
  fontSize: FontSizeLevel;
}

export const PoemTab: React.FC<PoemTabProps> = ({ fontSize }) => {
  const [selectedCatId, setSelectedCatId] = useState(POEM_CATEGORIES[0].id);
  const [customTitle, setCustomTitle] = useState('');
  const [moodTone, setMoodTone] = useState('따뜻하고 뭉클한 감동의 어조');

  const currentCategory = POEM_CATEGORIES.find((c) => c.id === selectedCatId) || POEM_CATEGORIES[0];
  const generatedPrompt = currentCategory.prompt(customTitle.trim(), moodTone);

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
    <div className="bg-white rounded-3xl border-3 border-purple-400 shadow-md p-4 sm:p-6">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-purple-100">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center p-2 rounded-2xl bg-purple-600 text-white text-lg shadow-sm">
            <PenTool className="w-6 h-6" />
          </span>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              시니어 감성 시(詩) & 인생 회고록 쓰기
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium">
              평생의 삶과 가족 사랑을 아름다운 시나 수필로 완성해 보세요.
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          확장 수업: 감성 글쓰기
        </span>
      </div>

      {/* 1. Category Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          1. 어떤 글을 짓고 싶으신가요? (글의 종류 선택)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {POEM_CATEGORIES.map((cat) => {
            const isSelected = selectedCatId === cat.id;
            return (
              <button
                key={cat.id}
                id={`btn-poem-${cat.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  setSelectedCatId(cat.id);
                }}
                className={`flex flex-col p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-purple-50 border-purple-600 text-purple-950 ring-3 ring-purple-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-2xl">{cat.icon}</span>
                  {isSelected && (
                    <span className="bg-purple-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                      선택됨
                    </span>
                  )}
                </div>
                <div className="font-extrabold text-sm sm:text-base text-slate-900">{cat.label}</div>
                <p className="text-xs text-slate-600 mt-0.5">{cat.subLabel}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Custom Title / Topic */}
      <div className="mt-5 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
        <label className="block text-slate-900 font-extrabold text-xs sm:text-sm mb-1">
          2. 글의 제목이나 전하고 싶은 대상 (선택 사항):
        </label>
        <input
          type="text"
          value={customTitle}
          onChange={(e) => setCustomTitle(e.target.value)}
          placeholder="예: 40년을 함께 걸어온 내 아내에게, 낙엽 지는 가을 벤치에서, 칠순을 맞이하며"
          className="w-full px-3.5 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* 3. Tone Selector */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          3. 글의 분위기와 어조
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            '따뜻하고 뭉클한 감동의 어조',
            '서정적이고 은은한 시인의 말투',
            '밝고 유쾌하며 희망찬 어조',
            '눈물겹도록 솔직하고 진솔한 고백',
          ].map((tone) => {
            const isSelected = moodTone === tone;
            return (
              <button
                key={tone}
                onClick={() => {
                  soundFx.playSelect();
                  setMoodTone(tone);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all border ${
                  isSelected
                    ? 'bg-purple-600 text-white border-purple-700 shadow-sm'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {tone}
              </button>
            );
          })}
        </div>
      </div>

      {/* Result Output */}
      <div className="mt-6 bg-slate-900 text-slate-100 rounded-2xl p-4 sm:p-5 border-2 border-purple-500 relative">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs text-purple-300 font-bold">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            감성 시·수필 생성 맞춤 프롬프트
          </span>
          <span className="text-slate-400">제미나이에 붙여넣으면 즉시 시를 창작합니다</span>
        </div>
        <pre className={`font-sans whitespace-pre-wrap text-slate-100 ${getTextClass()}`}>
          {generatedPrompt}
        </pre>
      </div>

      {/* Copy Button */}
      <CopyButton
        id="btn-copy-poem"
        textToCopy={generatedPrompt}
        label="시(詩) 프롬프트 복사하기"
      />
    </div>
  );
};
