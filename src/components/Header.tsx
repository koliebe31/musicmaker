import React, { useState } from 'react';
import { FontSizeLevel, AppTab } from '../types';
import { Volume2, VolumeX, Sparkles, BookOpen, Bookmark, Music, Palette, PenTool, Award, HelpCircle } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface HeaderProps {
  currentTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  fontSize: FontSizeLevel;
  onFontSizeChange: (level: FontSizeLevel) => void;
  soundEnabled: boolean;
  onSoundToggle: () => void;
  onOpenGuide: () => void;
  onOpenSaved: () => void;
  savedCount: number;
  instructorName: string;
  onUpdateInstructorName: (name: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onTabChange,
  fontSize,
  onFontSizeChange,
  soundEnabled,
  onSoundToggle,
  onOpenGuide,
  onOpenSaved,
  savedCount,
  instructorName,
  onUpdateInstructorName,
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(instructorName);

  const handleNameSave = () => {
    onUpdateInstructorName(tempName.trim() || '시니어 스마트폰 AI 교육원');
    setIsEditingName(false);
  };

  return (
    <header className="bg-white border-b-2 border-slate-200 shadow-sm sticky top-0 z-30">
      {/* Top Utility Bar for Seniors: High Contrast & Quick Controls */}
      <div className="bg-slate-900 text-slate-100 px-3 py-2 text-xs sm:text-sm">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Author / Instructor Badge */}
          <div className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            {isEditingName ? (
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="bg-slate-800 text-white px-2 py-0.5 rounded text-xs border border-amber-400"
                  placeholder="이름 또는 교육기관 입력"
                  autoFocus
                />
                <button
                  onClick={handleNameSave}
                  className="bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded text-xs"
                >
                  저장
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <span className="font-semibold text-amber-300">{instructorName}</span>
                <button
                  onClick={() => {
                    setTempName(instructorName);
                    setIsEditingName(true);
                  }}
                  className="text-slate-400 hover:text-white underline text-[11px] ml-1"
                  title="소속/이름 변경하기"
                >
                  [이름 변경]
                </button>
              </div>
            )}
          </div>

          {/* Right Controls: Font Zoom, Sound, Guide */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Font Size Selector */}
            <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
              <span className="text-slate-400 text-[11px] px-1.5 hidden sm:inline">글자 크기:</span>
              <button
                id="btn-font-normal"
                onClick={() => {
                  soundFx.playSelect();
                  onFontSizeChange('normal');
                }}
                className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
                  fontSize === 'normal'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="기본 크기"
              >
                보통
              </button>
              <button
                id="btn-font-large"
                onClick={() => {
                  soundFx.playSelect();
                  onFontSizeChange('large');
                }}
                className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
                  fontSize === 'large'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="크게 (어르신 추천)"
              >
                크게 🔍
              </button>
              <button
                id="btn-font-xlarge"
                onClick={() => {
                  soundFx.playSelect();
                  onFontSizeChange('xlarge');
                }}
                className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
                  fontSize === 'xlarge'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="아주 크게 (돋보기)"
              >
                아주크게 🔎
              </button>
            </div>

            {/* Sound Toggle */}
            <button
              id="btn-sound-toggle"
              onClick={onSoundToggle}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold transition-all ${
                soundEnabled
                  ? 'bg-emerald-700 text-emerald-100 hover:bg-emerald-600'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
              title="효과음 켜기/끄기"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden xs:inline">{soundEnabled ? '소리 켜짐' : '소리 꺼짐'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Title Banner */}
      <div className="max-w-4xl mx-auto px-4 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white text-lg shadow">
                🎵
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1.5">
                제미나이 프롬프트 도우미
                <span className="text-blue-600 text-base sm:text-lg font-bold">
                  (나만의 노래 만들기)
                </span>
              </h1>
            </div>
            <p className="text-slate-600 font-medium text-xs sm:text-sm mt-1 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>
                버튼을 <strong>콕콕 터치</strong>하면 고도화된 프롬프트가 저절로 만들어집니다!
              </span>
            </p>
          </div>

          {/* Quick Action Buttons: Guide & Saved */}
          <div className="flex items-center gap-2 shrink-0 pt-1 sm:pt-0">
            <button
              id="btn-open-guide-modal"
              onClick={() => {
                soundFx.playSelect();
                onOpenGuide();
              }}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border-2 border-amber-300 font-bold text-xs sm:text-sm active:scale-95 transition-all shadow-sm"
            >
              <HelpCircle className="w-4 h-4 text-amber-600" />
              <span>복사·붙여넣기 사용법</span>
            </button>

            <button
              id="btn-open-saved-modal"
              onClick={() => {
                soundFx.playSelect();
                onOpenSaved();
              }}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border-2 border-blue-300 font-bold text-xs sm:text-sm active:scale-95 transition-all shadow-sm relative"
            >
              <Bookmark className="w-4 h-4 text-blue-600" />
              <span>내 보관함</span>
              {savedCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 text-[11px] bg-blue-600 text-white rounded-full font-black">
                  {savedCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Navigation Tabs (Single-view app with expandable theme tabs as requested in PRD Section 5) */}
        <div className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-100 overflow-x-auto pb-1 scrollbar-none">
          <button
            id="tab-btn-song"
            onClick={() => {
              soundFx.playSelect();
              onTabChange('song');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all border-2 ${
              currentTab === 'song'
                ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <Music className="w-4 h-4" />
            <span>1~3단계: 나만의 노래 만들기</span>
            <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">
              핵심수업
            </span>
          </button>

          <button
            id="tab-btn-painting"
            onClick={() => {
              soundFx.playSelect();
              onTabChange('painting');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all border-2 ${
              currentTab === 'painting'
                ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>멋진 그림 그리기</span>
          </button>

          <button
            id="tab-btn-poetry"
            onClick={() => {
              soundFx.playSelect();
              onTabChange('poetry');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all border-2 ${
              currentTab === 'poetry'
                ? 'bg-purple-600 text-white border-purple-700 shadow-sm'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>감성 시(詩)·회고록 쓰기</span>
          </button>

          <button
            id="tab-btn-guide"
            onClick={() => {
              soundFx.playSelect();
              onTabChange('guide');
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all border-2 ${
              currentTab === 'guide'
                ? 'bg-amber-500 text-slate-950 border-amber-600 shadow-sm font-black'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>스마트폰 꿀팁 가이드</span>
          </button>
        </div>
      </div>
    </header>
  );
};
