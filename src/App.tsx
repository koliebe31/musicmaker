import React, { useState, useEffect } from 'react';
import { PromptState, FontSizeLevel, AppTab, SavedPromptItem } from './types';
import { INITIAL_PROMPT_STATE } from './data/songPresets';
import { Header } from './components/Header';
import { Step1Music } from './components/Step1Music';
import { Step2Image } from './components/Step2Image';
import { Step3Video } from './components/Step3Video';
import { CombinedCopyBar } from './components/CombinedCopyBar';
import { PaintingTab } from './components/PaintingTab';
import { PoemTab } from './components/PoemTab';
import { HelpGuideModal } from './components/HelpGuideModal';
import { SavedPromptsModal } from './components/SavedPromptsModal';
import { soundFx } from './utils/audio';
import { HelpCircle, Sparkles, Smartphone, ArrowDown, BookOpen, ExternalLink, Lightbulb, Music } from 'lucide-react';

const STORAGE_SAVED_KEY = 'gemini_senior_saved_prompts_v1';
const STORAGE_INSTRUCTOR_KEY = 'gemini_senior_instructor_name_v1';
const STORAGE_FONT_KEY = 'gemini_senior_font_size_v1';

export default function App() {
  const [currentTab, setCurrentTab] = useState<AppTab>('song');
  const [fontSize, setFontSize] = useState<FontSizeLevel>('large'); // default to 'large' for senior readability
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [instructorName, setInstructorName] = useState('시니어 스마트폰 AI 교육원 (강사 양현심)');

  const [promptState, setPromptState] = useState<PromptState>(INITIAL_PROMPT_STATE);
  const [savedItems, setSavedItems] = useState<SavedPromptItem[]>([]);

  // Load persistence
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SAVED_KEY);
      if (saved) {
        setSavedItems(JSON.parse(saved));
      }
      const savedName = localStorage.getItem(STORAGE_INSTRUCTOR_KEY);
      if (savedName) {
        setInstructorName(savedName);
      }
      const savedFont = localStorage.getItem(STORAGE_FONT_KEY) as FontSizeLevel;
      if (savedFont) {
        setFontSize(savedFont);
      }
    } catch {
      // Ignore local storage error
    }
  }, []);

  const handleUpdateInstructorName = (name: string) => {
    setInstructorName(name);
    try {
      localStorage.setItem(STORAGE_INSTRUCTOR_KEY, name);
    } catch {
      // Ignore
    }
  };

  const handleFontSizeChange = (level: FontSizeLevel) => {
    setFontSize(level);
    try {
      localStorage.setItem(STORAGE_FONT_KEY, level);
    } catch {
      // Ignore
    }
  };

  const handleSoundToggle = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.setEnabled(next);
    if (next) {
      soundFx.playSelect();
    }
  };

  const handleSavePrompt = (item: SavedPromptItem) => {
    const updated = [item, ...savedItems];
    setSavedItems(updated);
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const handleDeleteSavedItem = (id: string) => {
    const updated = savedItems.filter((item) => item.id !== id);
    setSavedItems(updated);
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const handleClearAllSaved = () => {
    setSavedItems([]);
    try {
      localStorage.removeItem(STORAGE_SAVED_KEY);
    } catch {
      // Ignore
    }
  };

  const handleReset = () => {
    setPromptState(INITIAL_PROMPT_STATE);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans selection:bg-amber-200">
      {/* Header */}
      <Header
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        fontSize={fontSize}
        onFontSizeChange={handleFontSizeChange}
        soundEnabled={soundEnabled}
        onSoundToggle={handleSoundToggle}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        savedCount={savedItems.length}
        instructorName={instructorName}
        onUpdateInstructorName={handleUpdateInstructorName}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-3 sm:p-5">
        {/* TAB 1: Core 1~3 Steps - Making My Own Song */}
        {currentTab === 'song' && (
          <div className="space-y-6">
            {/* Senior Guidance Card */}
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white rounded-3xl p-4 sm:p-6 shadow-md border-2 border-blue-400">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-amber-400 text-slate-950 font-black text-xs rounded-full">
                      수업 안내
                    </span>
                    <h2 className="text-base sm:text-xl font-black">
                      1단계부터 순서대로 터치하면 완성됩니다!
                    </h2>
                  </div>
                  <p className="text-blue-100 text-xs sm:text-sm mt-1.5 leading-relaxed">
                    1단계에서 보컬과 장르를 고르면, <strong>2단계(가수 의상·성별)</strong>와{' '}
                    <strong>3단계(립싱크 모션)</strong>가 <strong>자동으로 척척 연결</strong>됩니다.
                  </p>
                </div>
                <button
                  onClick={() => {
                    soundFx.playSelect();
                    setIsGuideOpen(true);
                  }}
                  className="shrink-0 px-4 py-2.5 rounded-2xl bg-white text-blue-950 font-black text-xs sm:text-sm hover:bg-amber-300 transition-all shadow-md active:scale-95 flex items-center gap-1.5"
                >
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>3초 복사·붙여넣기 팁</span>
                </button>
              </div>
            </div>

            {/* Step 1: Music (Blue) */}
            <Step1Music state={promptState} onChange={setPromptState} fontSize={fontSize} />

            {/* Step Interlink Arrow */}
            <div className="flex items-center justify-center my-1">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-200 text-slate-700 text-xs font-black border border-slate-300 shadow-xs">
                <span>1단계 선택값이 2단계에 자동 연결됩니다</span>
                <ArrowDown className="w-4 h-4 text-emerald-600 animate-bounce" />
              </div>
            </div>

            {/* Step 2: Singer Image (Emerald) */}
            <Step2Image state={promptState} onChange={setPromptState} fontSize={fontSize} />

            {/* Step Interlink Arrow */}
            <div className="flex items-center justify-center my-1">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-200 text-slate-700 text-xs font-black border border-slate-300 shadow-xs">
                <span>음악 스타일에 맞춘 립싱크 비디오 프롬프트</span>
                <ArrowDown className="w-4 h-4 text-purple-600 animate-bounce" />
              </div>
            </div>

            {/* Step 3: Lip-sync Video (Purple) */}
            <Step3Video state={promptState} onChange={setPromptState} fontSize={fontSize} />

            {/* Master Combined Copy & Save Bar */}
            <CombinedCopyBar
              state={promptState}
              onReset={handleReset}
              onSavePrompt={handleSavePrompt}
            />
          </div>
        )}

        {/* TAB 2: Painting Generator */}
        {currentTab === 'painting' && <PaintingTab fontSize={fontSize} />}

        {/* TAB 3: Poetry Generator */}
        {currentTab === 'poetry' && <PoemTab fontSize={fontSize} />}

        {/* TAB 4: Smartphone Copy/Paste Guide */}
        {currentTab === 'guide' && (
          <div className="bg-white rounded-3xl border-3 border-amber-400 shadow-md p-5 sm:p-7">
            <div className="flex items-center gap-3 pb-4 border-b-2 border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center text-2xl font-black">
                📖
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  스마트폰 AI 활용 꿀팁 & 붙여넣기 총정리
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  어르신들이 가장 헷갈려하시는 조작법을 알기 쉽게 정리했습니다.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              {/* Q&A 1 */}
              <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-200">
                <h3 className="font-black text-base text-blue-950 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
                    Q1
                  </span>
                  <span>복사한 글자는 어디로 들어갔나요?</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                  노란색 <strong>[프롬프트 복사하기]</strong> 버튼을 누르면, 눈에 보이지 않지만 스마트폰의{' '}
                  <strong>'클립보드(임시 기억장치)'</strong>라는 곳에 쏙 저장됩니다.
                  이제 제미나이나 카카오톡 대화창에서 <strong>[붙여넣기]</strong>를 누르기만 하면 나타납니다.
                </p>
              </div>

              {/* Q&A 2 */}
              <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200">
                <h3 className="font-black text-base text-amber-950 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 text-xs flex items-center justify-center">
                    Q2
                  </span>
                  <span>화면에 [붙여넣기] 글자가 안 떠요!</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                  손가락을 너무 살짝 톡 치거나, 너무 빠르게 떼면 안 뜹니다.
                  글을 쓰는 하얀색 빈칸에 손가락을 대고 <strong>"하나, 둘" 속으로 1~2초간 꾹~ 누른 뒤</strong> 떼어보세요.
                  파란색 물방울 표시와 함께 <strong>[붙여넣기]</strong> 말풍선이 뜹니다.
                </p>
              </div>

              {/* Q&A 3 */}
              <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
                <h3 className="font-black text-base text-emerald-950 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center">
                    Q3
                  </span>
                  <span>제미나이에 넣은 뒤에는 어떻게 하나요?</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                  프롬프트가 붙여넣어지면, 오른쪽 아래에 있는 <strong>전송(종이비행기 모양 ✈️ 또는 위쪽 화살표 ↑)</strong> 버튼을
                  누르세요. 인공지능 제미나이가 멋진 가사 3곡과 악기 구성, 음악 스타일을 즉시 답변해 줍니다.
                </p>
              </div>

              {/* Direct Link Buttons */}
              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href="https://gemini.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl flex items-center justify-center gap-2 text-sm sm:text-base active:scale-95 transition-all shadow-md text-center"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>구글 제미나이(Gemini) 바로가기</span>
                </a>
                <button
                  onClick={() => {
                    soundFx.playSelect();
                    setCurrentTab('song');
                  }}
                  className="py-3.5 px-6 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-2xl text-sm transition-all active:scale-95"
                >
                  노래 만들기 계속하기 🎵
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Senior-Friendly Footer */}
      <footer className="mt-12 bg-slate-900 text-slate-400 py-6 px-4 text-center border-t-2 border-slate-800 text-xs sm:text-sm">
        <div className="max-w-4xl mx-auto space-y-2">
          <p className="text-slate-300 font-bold">
            {instructorName} | 시니어 스마트폰 인공지능(AI) 활용 교육 보조 시스템
          </p>
          <p className="text-slate-400 text-xs">
            제미나이(Gemini) · 구글 플로우(Flow) · 리리아(Lyria) · 수노(Suno) 수업 연동 지원
          </p>
          <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-center gap-4">
            <span>© 2026 {instructorName}. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* Help Guide Modal */}
      <HelpGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />

      {/* Saved Prompts Modal */}
      <SavedPromptsModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        savedItems={savedItems}
        onDeleteItem={handleDeleteSavedItem}
        onClearAll={handleClearAllSaved}
      />
    </div>
  );
}
