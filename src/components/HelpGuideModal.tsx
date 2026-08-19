import React, { useState } from 'react';
import { X, Sparkles, Check, ExternalLink, HelpCircle, Smartphone, ArrowRight } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface HelpGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpGuideModal: React.FC<HelpGuideModalProps> = ({ isOpen, onClose }) => {
  const [practiceText, setPracticeText] = useState('');
  const [practicePassed, setPracticePassed] = useState(false);

  if (!isOpen) return null;

  const handlePracticeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setPracticeText(val);
    if (val.length > 5) {
      setPracticePassed(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-3 border-amber-400 shadow-2xl p-5 sm:p-7 relative">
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

        {/* Modal Title */}
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b-2 border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center text-xl font-black shrink-0">
            💡
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              스마트폰 복사 & 붙여넣기 3초 마스터
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              텍스트를 드래그할 필요 없이, 누르고 붙여넣기만 하면 끝납니다!
            </p>
          </div>
        </div>

        {/* 4 Step Visual Cards */}
        <div className="space-y-4">
          {/* Step 1 */}
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-amber-50 border-2 border-amber-200">
            <span className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black text-base flex items-center justify-center shrink-0">
              1
            </span>
            <div>
              <h3 className="font-black text-base text-amber-950 flex items-center gap-1.5">
                <span>노란색 [프롬프트 복사하기] 버튼 터치</span>
                <span className="text-xs bg-amber-200 text-amber-900 px-2 py-0.5 rounded-md font-bold">
                  원클릭
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                앱에서 원하는 버튼을 누른 후, 화면 하단의 커다란 <strong>노란색 복사 버튼</strong>을 한 번만 살짝 터치하세요.
                버튼이 <strong>초록색(복사 완료)</strong>으로 바뀌면 복사가 끝난 것입니다.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-blue-50 border-2 border-blue-200">
            <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-black text-base flex items-center justify-center shrink-0">
              2
            </span>
            <div>
              <h3 className="font-black text-base text-blue-950 flex items-center gap-1.5">
                <span>제미나이(또는 카카오톡) 대화창으로 이동</span>
                <Smartphone className="w-4 h-4 text-blue-600" />
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                스마트폰의 <strong>제미나이(Gemini)</strong> 앱이나 웹사이트(gemini.google.com), 혹은 카카오톡 채팅방을 엽니다.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-purple-50 border-2 border-purple-200">
            <span className="w-8 h-8 rounded-full bg-purple-600 text-white font-black text-base flex items-center justify-center shrink-0">
              3
            </span>
            <div>
              <h3 className="font-black text-base text-purple-950">
                <span>글 쓰는 빈 공간을 손가락으로 1초간 "꾸욱~" 누르기</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                메시지를 입력하는 하얀색 빈칸을 손가락으로 <strong>1초 동안 꾹 누르고</strong> 뗍니다.
                화면에 둥근 말풍선으로 <strong>[붙여넣기]</strong>라는 글자가 뜹니다.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white font-black text-base flex items-center justify-center shrink-0">
              4
            </span>
            <div>
              <h3 className="font-black text-base text-emerald-950 flex items-center gap-1.5">
                <span>[붙여넣기] 누르고 [전송] 누르면 완성!</span>
                <Sparkles className="w-4 h-4 text-emerald-600" />
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                말풍선의 <strong>[붙여넣기]</strong>를 콕 누르면 긴 문장이 마법처럼 한 번에 들어갑니다!
                그다음 <strong>전송(종이비행기)</strong> 버튼을 누르면 AI가 멋진 노래와 사진을 만들어 줍니다.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Practice Box for Seniors */}
        <div className="mt-6 p-4 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-black text-sm text-slate-900 flex items-center gap-1.5">
              <span>🎯 [실습하기] 여기서 붙여넣기를 연습해 보세요!</span>
            </h4>
            {practicePassed && (
              <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> 성공! 아주 잘하셨습니다!
              </span>
            )}
          </div>
          <p className="text-xs text-slate-600 mb-2">
            아래 상자를 <strong>손가락으로 1초간 꾹 누른 뒤 [붙여넣기]</strong>를 터치해 보세요:
          </p>
          <textarea
            value={practiceText}
            onChange={handlePracticeChange}
            placeholder="여기를 1초 동안 꾹 누르고 [붙여넣기]를 눌러보세요..."
            rows={3}
            className="w-full p-3 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-sans"
          />
        </div>

        {/* Gemini Website Direct Link */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-2">
          <a
            href="https://gemini.google.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playSelect()}
            className="w-full sm:flex-1 py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl flex items-center justify-center gap-2 text-sm sm:text-base active:scale-95 transition-all shadow-md text-center"
          >
            <span>구글 제미나이(Gemini) 사이트 바로가기</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            onClick={() => {
              soundFx.playSelect();
              onClose();
            }}
            className="w-full sm:w-auto py-3.5 px-6 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-2xl text-sm transition-all active:scale-95"
          >
            가이드 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
