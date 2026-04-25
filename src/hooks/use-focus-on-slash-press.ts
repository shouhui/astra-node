import { useEffect, useRef } from "react";


function useFocusOnSlashPress() {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // Helper function to check if element is an input or textarea
  const isInputElement = (element: Element | null): element is HTMLInputElement | HTMLTextAreaElement => {
    return element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement;
  }

  useEffect(() => {
    const handleSlashKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !isInputElement(e.target as Element)) {
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleSlashKeyDown);

    return () => {
      window.removeEventListener('keydown', handleSlashKeyDown);
    };
  }, []);

  return inputRef;
}

export default useFocusOnSlashPress;