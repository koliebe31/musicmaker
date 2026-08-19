import React, { useState } from 'react';
import { SavedPromptItem } from '../types';
import { X, Trash2, Copy, Check, Bookmark, Calendar, ArrowRight } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';
import { soundFx } from '../utils/audio';

interface SavedPromptsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedItems: SavedPromptItem[];
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
}

export const SavedPromptsModal: React.FC<SavedPromptsModalProps> = ({
  isOpen,
  onClose,
  savedItems,
  onDeleteItem,
  onClearAll,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyItem = async (item: SavedPromptItem) => {
    const fullText = `[${item.title}]\n\n1. 음악 프롬프트:\n${item.musicPrompt}\n\n2. 이미지 프롬프트:\n${item.imagePrompt}\n\n3. 영상 프롬프트:\n${item.videoPrompt}`;
    const success = await copyToClipboard(fullText);
    if (success) {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 3000);
    }
  };

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    return `${d.getMonth() + 1}월 ${d.getDate()}일 ${d.getHours()}시 ${d.getMinutes()}분`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-3 border-blue-400 shadow-2xl p-5 sm:p-7 relative">
        {/* Close Button */}
        <button
          onClick={() => {
            soundFx.playSelect();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all active:scale-95"
          title="닫기"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100 pr-10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl font-black shrink-0">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                내가 만든 노래 프롬프트 보관함
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                총 <strong>{savedItems.length}개</strong>의 노래 프롬프트가 보관되어 있습니다.
              </p>
            </div>
          </div>
        </div>

        {/* Content list */}
        <div className="mt-5 space-y-4">
          {savedItems.length === 0 ? (
            <div className="text-center py-12 px-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <span className="text-4xl">📁</span>
              <h3 className="font-extrabold text-base text-slate-800 mt-2">
                아직 보관된 프롬프트가 없습니다
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                메인 화면 하단의 <strong>[보관함에 저장]</strong> 버튼을 누르면 언제든지 다시 꺼내볼 수 있습니다.
              </p>
            </div>
          ) : (
            savedItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 hover:border-blue-300 transition-all"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-base text-slate-900">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatDate(item.timestamp)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span className="text-xs font-bold px-2 py-0.5 bg-blue-100 text-blue-800 rounded-md">
                    {item.vocalLabel}
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md">
                    {item.genreLabel}
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 bg-purple-100 text-purple-800 rounded-md">
                    {item.topicLabel}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
                  <button
                    onClick={() => handleCopyItem(item)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all active:scale-95 ${
                      copiedId === item.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                    }`}
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>복사 완료! (3초)</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>이 프롬프트 복사하기</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      soundFx.playSelect();
                      onDeleteItem(item.id);
                    }}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
                    title="삭제하기"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer actions */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          {savedItems.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('저장된 프롬프트를 모두 비우시겠습니까?')) {
                  onClearAll();
                }
              }}
              className="text-xs font-bold text-slate-400 hover:text-red-500"
            >
              전체 비우기
            </button>
          )}

          <button
            onClick={() => {
              soundFx.playSelect();
              onClose();
            }}
            className="ml-auto py-2.5 px-6 bg-slate-900 text-white font-bold rounded-xl text-sm transition-all active:scale-95"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
