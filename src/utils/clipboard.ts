import confetti from 'canvas-confetti';
import { soundFx } from './audio';

export async function copyToClipboard(text: string): Promise<boolean> {
  let success = false;

  // 1. Try modern Navigator Clipboard API
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      success = true;
    } catch {
      success = false;
    }
  }

  // 2. Fallback to execCommand('copy') as requested in PRD
  if (!success) {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      // Make it invisible but in viewport
      textArea.style.position = 'fixed';
      textArea.style.top = '0';
      textArea.style.left = '0';
      textArea.style.width = '2em';
      textArea.style.height = '2em';
      textArea.style.padding = '0';
      textArea.style.border = 'none';
      textArea.style.outline = 'none';
      textArea.style.boxShadow = 'none';
      textArea.style.background = 'transparent';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      success = document.execCommand('copy');
      document.body.removeChild(textArea);
    } catch {
      success = false;
    }
  }

  if (success) {
    soundFx.playSuccess();
    // Senior confetti celebration
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#22c55e', '#3b82f6', '#f59e0b', '#a855f7'],
        disableForReducedMotion: true,
      });
    } catch {
      // Ignored if confetti fails
    }
  }

  return success;
}
