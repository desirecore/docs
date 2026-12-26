import React, {useSyncExternalStore} from 'react';
import Mermaid from '@theme-original/Mermaid';
import type {Props} from '@theme/Mermaid';

const narrowScreen = '(max-width: 700px)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(narrowScreen);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

// Stack horizontal steps on phones so the labels stay at reading size.
export default function ResponsiveMermaid({value}: Props) {
  const narrow = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(narrowScreen).matches,
    () => false,
  );
  return <Mermaid value={narrow ? value.replace(/^(\s*flowchart\s+)LR\b/, '$1TD') : value} />;
}
