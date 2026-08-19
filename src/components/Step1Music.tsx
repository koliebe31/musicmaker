import React, { useState } from 'react';
import { PromptState, VocalType, GenreType, TopicType, MoodType, FontSizeLevel } from '../types';
import { VOCAL_OPTIONS, GENRE_OPTIONS, TOPIC_OPTIONS, MOOD_OPTIONS, buildMusicPrompt } from '../data/songPresets';
import { CopyButton } from './CopyButton';
import { soundFx } from '../utils/audio';
import { Music, Check, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

interface Step1MusicProps {
  state: PromptState;
  onChange: (updater: (prev: PromptState) => PromptState) => void;
  fontSize: FontSizeLevel;
}

export const Step1Music: React.FC<Step1MusicProps> = ({ state, onChange, fontSize }) => {
  const [showDetailInput, setShowDetailInput] = useState(false);
  const musicPrompt = buildMusicPrompt(state);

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

  const getTitleClass = () => {
    switch (fontSize) {
      case 'xlarge':
        return 'text-xl sm:text-2xl font-black';
      case 'large':
        return 'text-lg sm:text-xl font-black';
      default:
        return 'text-base sm:text-lg font-bold';
    }
  };

  return (
    <section
      id="step-1-music-section"
      className="bg-white rounded-3xl border-3 border-blue-400 shadow-md p-4 sm:p-6 transition-all hover:border-blue-500"
    >
      {/* Step Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-blue-100">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-2xl bg-blue-600 text-white font-black text-sm sm:text-base shadow-sm">
            1단계
          </span>
          <div>
            <h2 className={`text-slate-900 flex items-center gap-1.5 ${getTitleClass()}`}>
              <span>제미나이 음악 & 가사 만들기</span>
              <Music className="w-5 h-5 text-blue-600" />
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium">
              보컬, 장르, 주제를 누르면 가사와 음악 지시문이 자동 완성됩니다.
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
          음악 프롬프트 (Blue)
        </span>
      </div>

      {/* 1. Vocal Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          1. 누구의 목소리로 부를까요? (보컬 선택)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {VOCAL_OPTIONS.map((item) => {
            const isSelected = state.vocal === item.id;
            return (
              <button
                key={item.id}
                id={`btn-vocal-${item.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  onChange((prev) => ({ ...prev, vocal: item.id as VocalType }));
                }}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50 border-blue-600 text-blue-950 ring-3 ring-blue-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <span className="text-2xl sm:text-3xl shrink-0">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center justify-between">
                    <span>{item.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                  </div>
                  <p className="text-xs text-slate-500 truncate">{item.subLabel}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Genre Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          2. 어떤 음악 스타일이 좋으신가요? (장르 선택)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {GENRE_OPTIONS.map((item) => {
            const isSelected = state.genre === item.id;
            return (
              <button
                key={item.id}
                id={`btn-genre-${item.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  onChange((prev) => ({ ...prev, genre: item.id as GenreType }));
                }}
                className={`flex flex-col p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50 border-blue-600 text-blue-950 ring-3 ring-blue-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-2xl">{item.icon}</span>
                  {isSelected && (
                    <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                      선택됨
                    </span>
                  )}
                </div>
                <div className="font-extrabold text-sm sm:text-base text-slate-900">{item.label}</div>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.subLabel}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Topic Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          3. 노래에 담고 싶은 이야기 (주제 선택)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {TOPIC_OPTIONS.map((item) => {
            const isSelected = state.topic === item.id;
            return (
              <button
                key={item.id}
                id={`btn-topic-${item.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  onChange((prev) => ({ ...prev, topic: item.id as TopicType }));
                }}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50 border-blue-600 text-blue-950 ring-3 ring-blue-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <span className="text-2xl sm:text-3xl shrink-0">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center justify-between">
                    <span className="truncate">{item.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-blue-600 shrink-0 ml-1" />}
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-1">{item.subLabel}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Mood Selection & Custom Details */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
        <div className="w-full sm:w-auto">
          <label className="block text-slate-900 font-extrabold text-xs sm:text-sm mb-1.5">
            4. 곡의 분위기:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {MOOD_OPTIONS.map((item) => {
              const isSelected = state.mood === item.id;
              return (
                <button
                  key={item.id}
                  id={`btn-mood-${item.id}`}
                  onClick={() => {
                    soundFx.playSelect();
                    onChange((prev) => ({ ...prev, mood: item.id as MoodType }));
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all border ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <span className="mr-1">{item.icon}</span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Custom detail toggle */}
        <button
          onClick={() => setShowDetailInput(!showDetailInput)}
          className="text-blue-700 hover:text-blue-900 text-xs font-bold flex items-center gap-1 mt-1 sm:mt-0"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>직접 이야기 덧붙이기 (선택)</span>
          {showDetailInput ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Custom Detail Input Box */}
      {showDetailInput && (
        <div className="mt-3 p-3 bg-amber-50 rounded-2xl border border-amber-300">
          <label className="block text-amber-950 font-bold text-xs mb-1">
            가사에 꼭 넣고 싶은 사람 이름이나 특별한 사연이 있다면 적어주세요:
          </label>
          <input
            type="text"
            value={state.customTopicDetail || ''}
            onChange={(e) => {
              const val = e.target.value;
              onChange((prev) => ({ ...prev, customTopicDetail: val }));
            }}
            placeholder="예: 30주년 은혼식, 우리 손주 민준이 첫돌, 봄날의 경주 여행"
            className="w-full px-3 py-2 text-sm bg-white rounded-xl border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      )}

      {/* Live Generated Prompt Output Box */}
      <div className="mt-6 bg-slate-900 text-slate-100 rounded-2xl p-4 sm:p-5 border-2 border-blue-500 relative">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs text-blue-300 font-bold">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            실시간 자동 생성 결과창 (1단계)
          </span>
          <span className="text-slate-400">제미나이 맞춤 한글 지시문</span>
        </div>

        <pre
          className={`font-sans whitespace-pre-wrap text-slate-100 tracking-normal ${getTextClass()} select-all`}
        >
          {musicPrompt}
        </pre>
      </div>

      {/* One-Click Copy Button with 3s Feedback */}
      <CopyButton
        id="btn-copy-step-1"
        textToCopy={musicPrompt}
        label="1단계 음악 프롬프트 복사하기"
        stepName="1단계"
      />
    </section>
  );
};
