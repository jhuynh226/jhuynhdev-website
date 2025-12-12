import { useEffect } from 'react'

export function useBlock() {
  useEffect(() => {
    document.body.classList.add('block-page');
    document.documentElement.classList.add('block-page');
    return () => {
      document.body.classList.remove('block-page');
      document.documentElement.classList.remove('block-page');
    };
  }, []);
}