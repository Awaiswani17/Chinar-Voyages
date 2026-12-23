import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;
  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-5 right-5 z-[60] max-w-sm animate-modal-in">
      <div
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-lift ${
          isError
            ? 'border-red-200 bg-white text-red-700'
            : 'border-ink/10 bg-ink text-white'
        }`}
      >
        {isError ? (
          <AlertCircle className="h-4 w-4 shrink-0" />
        ) : (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        )}
        <p className="text-[13px] font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-1 opacity-70 hover:opacity-100 transition"
          aria-label="Dismiss notification"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
