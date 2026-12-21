import { useEffect, useState } from 'react';

export type View = 'rules' | 'manual';

/** The URL hash of each view, so either one can be bookmarked, shared and reached with the Back button. */
export const VIEW_HASHES: Record<View, string> = {
  rules: '#november-2025-rules',
  manual: '#october-2026-manual',
};

const viewFromHash = (): View => (window.location.hash === VIEW_HASHES.manual ? 'manual' : 'rules');

export const useHashView = (): View => {
  const [view, setView] = useState<View>(viewFromHash);

  useEffect(() => {
    const onHashChange = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return view;
};
