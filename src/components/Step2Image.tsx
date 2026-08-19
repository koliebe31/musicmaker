import React from 'react';
import { PromptState, BackgroundType, AspectRatioType, FontSizeLevel } from '../types';
import {
  BACKGROUND_OPTIONS,
  ASPECT_RATIO_OPTIONS,
  getAutoGenderText,
  getAutoCostumeText,
  buildImagePrompt,
  GENRE_OPTIONS,
  VOCAL_OPTIONS,
} from '../data/songPresets';
import { CopyButton } from './CopyButton';
import { soundFx } from '../utils/audio';
import { Image as ImageIcon, Sparkles, Check, Link2, RefreshCw } from 'lucide-react';

interface Step2ImageProps {
  state: PromptState;
  onChange: (updater: (prev: PromptState) => PromptState) => void;
  fontSize: FontSizeLevel;
}

export const Step2Image: React.FC<Step2ImageProps> = ({ state, onChange, fontSize }) => {
  const imagePrompt = buildImagePrompt(state);
  const vocalLabel = VOCAL_OPTIONS.find((v) => v.id === state.vocal)?.label || '남성 보컬';
  const genreLabel = GENRE_OPTIONS.find((g) => g.id === state.genre)?.label || '트로트';
  const currentGender = getAutoGenderText(state.vocal);
  const currentCostume = getAutoCostumeText(state.genre, state.vocal);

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
      id="step-2-image-section"
      className="bg-white rounded-3xl border-3 border-emerald-400 shadow-md p-4 sm:p-6 transition-all hover:border-emerald-500"
    >
      {/* Step Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-emerald-100">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-2xl bg-emerald-600 text-white font-black text-sm sm:text-base shadow-sm">
            2단계
          </span>
          <div>
            <h2 className={`text-slate-900 flex items-center gap-1.5 ${getTitleClass()}`}>
              <span>가수 사진(이미지) 만들기</span>
              <ImageIcon className="w-5 h-5 text-emerald-600" />
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium">
              내 사진을 바탕으로 멋진 가수 프로필 사진 프롬프트를 만듭니다.
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          이미지 프롬프트 (Emerald)
        </span>
      </div>

      {/* Automated Linkage Notification Banner for Seniors */}
      <div className="mt-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-start sm:items-center gap-2">
          <Link2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
          <div className="text-xs sm:text-sm text-emerald-950 font-bold">
            <span className="text-emerald-700 font-extrabold mr-1">[1단계 자동 연동 완료]</span>
            보컬 <span className="underline decoration-emerald-500">{vocalLabel}</span> & 장르{' '}
            <span className="underline decoration-emerald-500">{genreLabel}</span>에 맞춰 성별과 의상이 자동으로 정해졌습니다!
          </div>
        </div>
      </div>

      {/* Auto-linked Attributes Display */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-slate-500 shrink-0">자동 성별:</span>
          <span className="text-xs sm:text-sm font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-300">
            👤 {currentGender}
          </span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-xs font-extrabold text-slate-500 shrink-0 mt-1">자동 의상:</span>
          <span className="text-xs sm:text-sm font-bold text-emerald-900 bg-white px-2.5 py-1 rounded-lg border border-slate-300 leading-snug">
            ✨ {currentCostume}
          </span>
        </div>
      </div>

      {/* 1. Background Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          1. 가수가 노래할 무대 배경을 골라주세요
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BACKGROUND_OPTIONS.map((item) => {
            const isSelected = state.background === item.id;
            return (
              <button
                key={item.id}
                id={`btn-bg-${item.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  onChange((prev) => ({ ...prev, background: item.id as BackgroundType }));
                }}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-3 ring-emerald-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <span className="text-2xl sm:text-3xl shrink-0">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center justify-between">
                    <span className="truncate">{item.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-emerald-600 shrink-0 ml-1" />}
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-1">{item.subLabel}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Aspect Ratio Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          2. 사진의 모양(화면 비율)을 골라주세요
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {ASPECT_RATIO_OPTIONS.map((item) => {
            const isSelected = state.aspectRatio === item.id;
            return (
              <button
                key={item.id}
                id={`btn-ratio-${item.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  onChange((prev) => ({ ...prev, aspectRatio: item.id as AspectRatioType }));
                }}
                className={`flex flex-col p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950 ring-3 ring-emerald-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-2xl">{item.icon}</span>
                  {isSelected && (
                    <span className="bg-emerald-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                      선택됨
                    </span>
                  )}
                </div>
                <div className="font-extrabold text-sm sm:text-base text-slate-900">{item.label}</div>
                <p className="text-xs font-semibold text-emerald-700 mt-0.5">{item.subLabel}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Generated Prompt Output Box */}
      <div className="mt-6 bg-slate-900 text-slate-100 rounded-2xl p-4 sm:p-5 border-2 border-emerald-500 relative">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs text-emerald-300 font-bold">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            실시간 자동 생성 결과창 (2단계)
          </span>
          <span className="text-slate-400">사진 기반 고화질 이미지 지시문</span>
        </div>

        <pre
          className={`font-sans whitespace-pre-wrap text-slate-100 tracking-normal ${getTextClass()} select-all`}
        >
          {imagePrompt}
        </pre>
      </div>

      {/* One-Click Copy Button with 3s Feedback */}
      <CopyButton
        id="btn-copy-step-2"
        textToCopy={imagePrompt}
        label="2단계 이미지 프롬프트 복사하기"
        stepName="2단계"
      />
    </section>
  );
};
