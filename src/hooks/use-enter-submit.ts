import { useRef } from "react";


function useEnterSubmit() {
  const formRef = useRef<HTMLFormElement>(null);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  return { formRef, onKeyDown: handleKeyDown };
}

export default useEnterSubmit;