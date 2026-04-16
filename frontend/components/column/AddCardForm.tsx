'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useBoardContext } from '@/context/BoardContext';

interface Props {
  columnId: string;
}

export default function AddCardForm({ columnId }: Props) {
  const { dispatch } = useBoardContext();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');

  function save() {
    const trimmed = title.trim();
    if (!trimmed) return;
    dispatch({ type: 'ADD_CARD', columnId, title: trimmed, details: '' });
    setTitle('');
    setOpen(false);
  }

  function cancel() {
    setTitle('');
    setOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') cancel();
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1 text-sm text-accent hover:text-primary transition-colors mt-2 w-full"
        data-testid={`add-card-btn-${columnId}`}
      >
        <Plus size={16} />
        Add card
      </button>
    );
  }

  return (
    <div className="mt-2 space-y-2" data-testid={`add-card-form-${columnId}`}>
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Card title"
        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-accent"
        data-testid={`add-card-input-${columnId}`}
      />
      <div className="flex gap-2">
        <button
          disabled={!title.trim()}
          onClick={save}
          className="flex-1 rounded-lg bg-accent text-white text-sm py-1.5 hover:bg-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          data-testid={`add-card-save-${columnId}`}
        >
          Save
        </button>
        <button
          onClick={cancel}
          className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
          data-testid={`add-card-cancel-${columnId}`}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
