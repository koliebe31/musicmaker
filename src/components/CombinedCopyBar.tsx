import React, { useState } from 'react';
import { PromptState, SavedPromptItem } from '../types';
import { buildMasterPrompt, VOCAL_OPTIONS, GENRE_OPTIONS, TOPIC_OPTIONS, buildMusicPrompt, buildImagePrompt, buildVideoPrompt } from '../data/songPresets';
import { copyToClipboard } from '../utils/clipboard';
import { soundFx } from '../utils/audio';
import { Layers, BookmarkPlus, Check, RotateCcw, Share2, Sparkles, CheckCircle2 } from 'lucide-react';

interface CombinedCopyBarProps {
  state: PromptState;
  onReset: () => void;
  onSavePrompt: (item: SavedPromptItem) => void;
}

export const CombinedCopyBar: React.FC<CombinedCopyBarProps> = ({ state, onReset, onSavePrompt }) => {
  const [masterCopied, setMasterCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  const masterPrompt = buildMasterPrompt(state);

  const handleCopyAll = async () => {
    const success = await copyToClipboard(masterPrompt);
    if (success) {
      setMasterCopied(true);
      setTimeout(() => setMasterCopied(false), 3000);
    }
  };

  const handleSaveToBox = () => {
    const vocalLabel = VOCAL_OPTIONS.find((v) => v.id === state.vocal)?.label || '남성 보컬';
    const genreLabel = GENRE_OPTIONS.find((g) => g.id === state.genre)?.label || '트로트';
    const topicLabel = TOPIC_OPTIONS.find((t) => t.id === state.topic)?.label || '지나온 세월';

    const newItem: SavedPromptItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      title: `${genreLabel} - ${topicLabel} (${vocalLabel})`,
      vocalLabel,
      genreLabel,
      topicLabel,
      musicPrompt: buildMusicPrompt(state),
      imagePrompt: buildImagePrompt(state),
      videoPrompt: buildVideoPrompt(state),
    };

    onSavePrompt(newItem);
    soundFx.playSuccess();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleShareKakao = async () => {
    // If Web Share API is available (Mobile devices)
    if (navigator.share) {
      try {
        await navigator.share({
          title: '내가 만든 제미나이 노래 프롬프트',
          text: masterPrompt,
        });
        soundFx.playSuccess();
      } catch {
        // Fallback to copy
        await handleCopyAll();
      }
    } else {
      // Fallback: Copy to clipboard with notice
      const success = await copyToClipboard(masterPrompt);
      if (success) {
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 3000);
      }
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 border-3 border-amber-400 shadow-xl mt-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-400 text-slate-950 font-black text-lg">
              📦
            </span>
            <h3 className="text-lg sm:text-xl font-black text-amber-300">
              1~3단계 전체 프롬프트 한 번에 복사 & 저장
            </h3>
          </div>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            음악, 가수 이미지, 영상 프롬프트 3종 세트를 통째로 복사하거나 내 보관함에 보관하세요.
          </p>
        </div>

        {/* Action Buttons Grid */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Master Copy All */}
          <button
            id="btn-copy-all-master"
            onClick={handleCopyAll}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-black text-sm sm:text-base border-2 shadow-lg transition-all active:scale-95 cursor-pointer ${
              masterCopied
                ? 'bg-emerald-600 border-emerald-500 text-white ring-4 ring-emerald-300'
                : 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-300 hover:shadow-amber-400/30'
            }`}
          >
            {masterCopied ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-white animate-bounce shrink-0" />
                <span>3종 전체 복사 완료! (3초)</span>
              </>
            ) : (
              <>
                <Layers className="w-5 h-5 text-slate-950 shrink-0" />
                <span>전체 프롬프트 한 번에 복사</span>
              </>
            )}
          </button>

          {/* Save to History / Favorites */}
          <button
            id="btn-save-prompt-item"
            onClick={handleSaveToBox}
            className={`flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-2xl font-bold text-sm border-2 transition-all active:scale-95 cursor-pointer ${
              savedSuccess
                ? 'bg-emerald-700 text-white border-emerald-600'
                : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700'
            }`}
            title="현재 설정을 내 보관함에 저장합니다"
          >
            {savedSuccess ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>보관함 저장 완료!</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-4 h-4 text-amber-400" />
                <span>보관함에 저장</span>
              </>
            )}
          </button>

          {/* Share Button (Kakao / Mobile Share) */}
          <button
            id="btn-share-prompt"
            onClick={handleShareKakao}
            className={`flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-2xl font-bold text-sm border-2 transition-all active:scale-95 cursor-pointer ${
              shareSuccess
                ? 'bg-emerald-700 text-white border-emerald-600'
                : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-500/40'
            }`}
            title="카카오톡 또는 메모장으로 공유하기"
          >
            <Share2 className="w-4 h-4 text-amber-300" />
            <span>{shareSuccess ? '복사됨 (카톡에 붙여넣기)' : '카톡/공유'}</span>
          </button>

          {/* Reset State */}
          <button
            id="btn-reset-options"
            onClick={() => {
              soundFx.playSelect();
              onReset();
            }}
            className="flex items-center justify-center gap-1.5 px-3.5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 font-bold text-xs border border-slate-700 active:scale-95 transition-all"
            title="선택 항목을 처음 상태로 되돌립니다"
          >
            <RotateCcw className="w-4 h-4" />
            <span>처음으로</span>
          </button>
        </div>
      </div>
    </div>
  );
};
