import React, { useState } from 'react';
import { Copy, CheckCircle2, Volume2, ExternalLink } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';
import { soundFx } from '../utils/audio';

interface CopyButtonProps {
  id: string;
  textToCopy: string;
  label?: string;
  stepName?: string;
  className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  id,
  textToCopy,
  label = '프롬프트 복사하기',
  stepName = '',
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(textToCopy);
    if (success) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 3000); // 3 seconds visual feedback as requested in PRD
    }
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      soundFx.stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      soundFx.speakText(textToCopy, () => {
        setIsSpeaking(false);
      });
    }
  };

  const handleOpenGemini = () => {
    soundFx.playSelect();
    window.open('https://gemini.google.com', '_blank');
  };

  return (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 ${className}`}>
      {/* Main Copy Button - Yellow to Green 3s feedback */}
      <button
        id={id}
        onClick={handleCopy}
        className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-2xl font-black text-base sm:text-lg transition-all duration-200 border-2 shadow-md active:scale-95 cursor-pointer ${
          copied
            ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700 ring-4 ring-emerald-200 scale-102'
            : 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-500 hover:shadow-lg'
        }`}
      >
        {copied ? (
          <>
            <CheckCircle2 className="w-6 h-6 text-white animate-bounce shrink-0" />
            <span className="tracking-tight text-white font-black">
              복사 완료! 제미나이에 붙여넣기 하세요 (3초)
            </span>
          </>
        ) : (
          <>
            <Copy className="w-6 h-6 text-slate-950 shrink-0" />
            <span className="tracking-tight">
              {stepName ? `[${stepName}] ` : ''}
              {label} 📋
            </span>
          </>
        )}
      </button>

      {/* Voice Read Aloud Button */}
      <button
        id={`${id}-voice`}
        onClick={handleSpeak}
        className={`flex items-center justify-center gap-1.5 py-3.5 px-4 rounded-2xl border-2 font-bold text-sm sm:text-base transition-all active:scale-95 shrink-0 ${
          isSpeaking
            ? 'bg-purple-600 text-white border-purple-700 animate-pulse'
            : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
        }`}
        title="프롬프트 내용을 소리내어 읽어줍니다"
      >
        <Volume2 className="w-5 h-5 text-purple-600 shrink-0" />
        <span>{isSpeaking ? '읽는 중 🔊' : '소리 듣기 🔊'}</span>
      </button>

      {/* Open Gemini Direct Button */}
      <button
        id={`${id}-gemini`}
        onClick={handleOpenGemini}
        className="flex items-center justify-center gap-1.5 py-3.5 px-4 rounded-2xl bg-blue-50 hover:bg-blue-100 text-blue-900 border-2 border-blue-300 font-bold text-sm sm:text-base transition-all active:scale-95 shrink-0"
        title="구글 제미나이 웹사이트 바로 열기"
      >
        <ExternalLink className="w-5 h-5 text-blue-600 shrink-0" />
        <span className="whitespace-nowrap">제미나이 열기</span>
      </button>
    </div>
  );
};
