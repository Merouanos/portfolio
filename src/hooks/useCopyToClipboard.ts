import { useCallback, useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'copied' | 'error';

/** Legacy fallback for browsers or contexts where the async Clipboard API is unavailable. */
function legacyCopy(text: string): boolean {
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

interface UseCopyToClipboardResult {
  status: CopyStatus;
  copy: (text: string) => Promise<boolean>;
}

/** Clipboard copy with a legacy fallback, explicit success/error state and auto reset. */
export function useCopyToClipboard(resetAfterMs = 2600): UseCopyToClipboardResult {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const scheduleReset = useCallback(() => {
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      timerRef.current = null;
    }, resetAfterMs);
  }, [clearTimer, resetAfterMs]);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      let succeeded = false;
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          succeeded = true;
        } else {
          succeeded = legacyCopy(text);
        }
      } catch {
        succeeded = legacyCopy(text);
      }

      setStatus(succeeded ? 'copied' : 'error');
      scheduleReset();
      return succeeded;
    },
    [scheduleReset],
  );

  return { status, copy };
}
