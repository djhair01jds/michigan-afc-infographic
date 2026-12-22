import { useEffect, useState } from 'react';
import { CURRENT_EDITION, EditionId, manualEditions } from '../data/manualEditions';

export type View = 'rules' | 'manual';

export interface Location {
  view: View;
  /** The manual edition on show. The current one unless the hash names another. */
  edition: EditionId;
}

/** The URL hash of each view, so either one can be bookmarked, shared and reached with the Back button. */
export const VIEW_HASHES: Record<View, string> = {
  rules: '#november-2025-rules',
  manual: CURRENT_EDITION.hash,
};

const locationFromHash = (): Location => {
  const edition = manualEditions.find(({ hash }) => hash === window.location.hash);
  return { view: edition ? 'manual' : 'rules', edition: (edition ?? CURRENT_EDITION).id };
};

export const useHashView = (): Location => {
  const [location, setLocation] = useState<Location>(locationFromHash);

  useEffect(() => {
    const onHashChange = () => setLocation(locationFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return location;
};
