import { useState } from 'react';

export function useShortlist() {
  const [ids, setIds] = useState<Set<string>>(() => {
    try {
      const raw = sessionStorage.getItem('shortlist');
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });

  function toggle(id: string) {
    setIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      sessionStorage.setItem('shortlist', JSON.stringify([...next]));
      return next;
    });
  }

  return { ids, toggle, count: ids.size };
}
