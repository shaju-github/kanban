'use client';

import { useState, useRef, useEffect } from 'react';
import { useBoardContext } from '@/context/BoardContext';

interface Props {
  columnId: string;
  title: string;
  cardCount: number;
}

export default function ColumnHeader({ columnId, title, cardCount }: Props) {
  const { dispatch } = useBoardContext();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  function commit() {
    const trimmed = draft.trim();
    if (trimmed) {
      dispatch({ type: 'RENAME_COLUMN', columnId, title: trimmed });
    } else {
      setDraft(title);
    }
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') commit();
    if (e.key === 'Escape') {
      setDraft(title);
      setEditing(false);
    }
  }

  return (
    <div className="flex items-center justify-between mb-3 px-1">
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          className="text-sm font-semibold uppercase tracking-wider text-primary bg-transparent border-b-2 border-accent outline-none w-full"
          data-testid={`column-title-input-${columnId}`}
        />
      ) : (
        <button
          onClick={() => { setDraft(title); setEditing(true); }}
          className="text-sm font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors text-left truncate"
          data-testid={`column-title-${columnId}`}
        >
          {title}
        </button>
      )}
      <span className="ml-2 text-xs font-medium text-white bg-accent rounded-full px-2 py-0.5 shrink-0">
        {cardCount}
      </span>
    </div>
  );
}
