'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useBoardContext } from '@/context/BoardContext';

export default function CardModal() {
  const { activeCard, dispatch, closeCard } = useBoardContext();
  const [title, setTitle] = useState(activeCard?.card.title ?? '');
  const [details, setDetails] = useState(activeCard?.card.details ?? '');

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeCard();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeCard]);

  if (!activeCard) return null;

  function save() {
    const trimmed = title.trim();
    if (!trimmed || !activeCard) return;
    dispatch({
      type: 'UPDATE_CARD',
      columnId: activeCard.columnId,
      cardId: activeCard.card.id,
      title: trimmed,
      details,
    });
    closeCard();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) closeCard(); }}
      data-testid="modal-overlay"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
      >
        <div className="flex items-start justify-between mb-4">
          <h2 id="modal-heading" className="text-base font-semibold text-primary">Edit card</h2>
          <button
            onClick={closeCard}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">
              Title
            </label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-accent"
              data-testid="modal-title-input"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">
              Details
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={5}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-accent resize-none"
              data-testid="modal-details-input"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={save}
            className="flex-1 rounded-lg bg-accent text-white text-sm py-2 hover:bg-primary transition-colors font-medium"
            data-testid="modal-save-btn"
          >
            Save
          </button>
          <button
            onClick={closeCard}
            className="flex-1 rounded-lg border border-gray-200 text-gray-600 text-sm py-2 hover:bg-gray-50 transition-colors"
            data-testid="modal-cancel-btn"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
