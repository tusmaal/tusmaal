'use client';

import { useEffect, useState } from 'react';

export default function ClientApp({ children }) {
  const [View, setView] = useState(null);

  useEffect(() => {
    let active = true;
    import('../ui/App').then((mod) => {
      if (active) setView(() => mod.default);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!View) return children;
  return <View />;
}
