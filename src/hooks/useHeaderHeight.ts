import { useEffect, useState } from 'react';

export function useHeaderHeight() {
  const [headerHeight, setHeaderHeight] = useState(0);
  useEffect(() => {
    setHeaderHeight(window.innerHeight / 12);
    const handleResize = () => {
      setHeaderHeight(window.innerHeight / 12);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return headerHeight;
}
