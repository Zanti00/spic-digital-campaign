import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseClipboardResult {
  copied: boolean;
  error: string | null;
  copyText: (text: string) => Promise<boolean>;
}

const DEFAULT_RESET_MS = 2500;

function copyWithExecCommandFallback(text: string): boolean {
  if (typeof document === 'undefined' || !document.body) {
    return false;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';

  document.body.appendChild(textarea);
  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

// Reusable clipboard copy hook with execCommand fallback and clean unmount timer cleanup.
export function useClipboard(resetMs: number = DEFAULT_RESET_MS): UseClipboardResult {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, [clearPendingTimer]);

  const copyText = useCallback(
    async (text: string): Promise<boolean> => {
      clearPendingTimer();
      setError(null);

      let didCopy = false;

      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          didCopy = true;
        } catch {
          didCopy = false;
        }
      }

      if (!didCopy) {
        didCopy = copyWithExecCommandFallback(text);
      }

      if (didCopy) {
        setCopied(true);
        if (typeof window !== 'undefined' && resetMs > 0) {
          timerRef.current = window.setTimeout(() => {
            setCopied(false);
            timerRef.current = null;
          }, resetMs);
        }
        return true;
      }

      setCopied(false);
      setError(
        'Clipboard access is blocked in this browser. Select and copy the caption text directly from the box above.',
      );
      return false;
    },
    [clearPendingTimer, resetMs],
  );

  return { copied, error, copyText };
}
