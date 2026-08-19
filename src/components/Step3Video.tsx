import React from 'react';
import { PromptState, CameraAngleType, SingerActionType, FontSizeLevel } from '../types';
import {
  CAMERA_ANGLE_OPTIONS,
  SINGER_ACTION_OPTIONS,
  buildVideoPrompt,
  GENRE_OPTIONS,
} from '../data/songPresets';
import { CopyButton } from './CopyButton';
import { soundFx } from '../utils/audio';
import { Video, Check, Link2, Film } from 'lucide-react';

interface Step3VideoProps {
  state: PromptState;
  onChange: (updater: (prev: PromptState) => PromptState) => void;
  fontSize: FontSizeLevel;
}

export const Step3Video: React.FC<Step3VideoProps> = ({ state, onChange, fontSize }) => {
  const videoPrompt = buildVideoPrompt(state);
  const genreLabel = GENRE_OPTIONS.find((g) => g.id === state.genre)?.label || '트로트';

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
      id="step-3-video-section"
      className="bg-white rounded-3xl border-3 border-purple-400 shadow-md p-4 sm:p-6 transition-all hover:border-purple-500"
    >
      {/* Step Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-purple-100">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-2xl bg-purple-600 text-white font-black text-sm sm:text-base shadow-sm">
            3단계
          </span>
          <div>
            <h2 className={`text-slate-900 flex items-center gap-1.5 ${getTitleClass()}`}>
              <span>립싱크 영상 프롬프트 만들기</span>
              <Video className="w-5 h-5 text-purple-600" />
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium">
              가수가 음악에 맞춰 진짜 노래하는 것처럼 입을 움직이는 영상 프롬프트입니다.
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          영상 프롬프트 (Purple)
        </span>
      </div>

      {/* Automated Linkage Notification Banner */}
      <div className="mt-4 bg-purple-50 border-2 border-purple-300 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-start sm:items-center gap-2">
          <Link2 className="w-5 h-5 text-purple-600 shrink-0 mt-0.5 sm:mt-0" />
          <div className="text-xs sm:text-sm text-purple-950 font-bold">
            <span className="text-purple-700 font-extrabold mr-1">[1단계 장르 자동 연결]</span>
            <span className="underline decoration-purple-500">"{genreLabel}"</span> 스타일에 맞춰 가수가
            감정을 담아 노래하는 맞춤 립싱크 모션이 자동 적용되었습니다!
          </div>
        </div>
      </div>

      {/* 1. Camera Motion Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          1. 카메라가 가수를 어떻게 비출까요? (카메라 앵글)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {CAMERA_ANGLE_OPTIONS.map((item) => {
            const isSelected = state.cameraAngle === item.id;
            return (
              <button
                key={item.id}
                id={`btn-camera-${item.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  onChange((prev) => ({ ...prev, cameraAngle: item.id as CameraAngleType }));
                }}
                className={`flex flex-col p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-purple-50 border-purple-600 text-purple-950 ring-3 ring-purple-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-2xl">{item.icon}</span>
                  {isSelected && (
                    <span className="bg-purple-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                      선택됨
                    </span>
                  )}
                </div>
                <div className="font-extrabold text-sm sm:text-base text-slate-900">{item.label}</div>
                <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{item.subLabel}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Singer Action & Emotion Selection */}
      <div className="mt-5">
        <label className="block text-slate-900 font-extrabold text-sm sm:text-base mb-2">
          2. 가수의 동작과 제스처를 골라주세요
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {SINGER_ACTION_OPTIONS.map((item) => {
            const isSelected = state.singerAction === item.id;
            return (
              <button
                key={item.id}
                id={`btn-action-${item.id}`}
                onClick={() => {
                  soundFx.playSelect();
                  onChange((prev) => ({ ...prev, singerAction: item.id as SingerActionType }));
                }}
                className={`flex flex-col p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-purple-50 border-purple-600 text-purple-950 ring-3 ring-purple-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-2xl">{item.icon}</span>
                  {isSelected && (
                    <span className="bg-purple-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                      선택됨
                    </span>
                  )}
                </div>
                <div className="font-extrabold text-sm sm:text-base text-slate-900">{item.label}</div>
                <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{item.subLabel}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Generated Prompt Output Box */}
      <div className="mt-6 bg-slate-900 text-slate-100 rounded-2xl p-4 sm:p-5 border-2 border-purple-500 relative">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs text-purple-300 font-bold">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping"></span>
            실시간 자동 생성 결과창 (3단계)
          </span>
          <span className="text-slate-400">Google Flow 및 비디오 생성 포맷</span>
        </div>

        <pre
          className={`font-sans whitespace-pre-wrap text-slate-100 tracking-normal ${getTextClass()} select-all`}
        >
          {videoPrompt}
        </pre>
      </div>

      {/* One-Click Copy Button with 3s Feedback */}
      <CopyButton
        id="btn-copy-step-3"
        textToCopy={videoPrompt}
        label="3단계 영상 프롬프트 복사하기"
        stepName="3단계"
      />
    </section>
  );
};
