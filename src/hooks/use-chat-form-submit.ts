import { useState } from "react";
import { generateUniqueId } from "../lib/generateUniqueId";

function useChatFormSubmit(getAssistantResponse: (value: string) => Promise<{ message: { id: string; created: number; role: string; content: string } }>) {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = inputValue.trim();
    if (!value) {
      return;
    }

    setIsLoading(true);
    setInputValue('');
    const userMessage = {
      content: value,
      role: 'user',
      id: generateUniqueId(),
    };
    setMessages((currentMessages) => [...currentMessages, userMessage]);
    try {
      const { message } = await getAssistantResponse(value);
      setMessages(currentMessages => [...currentMessages, message]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return { messages, isLoading, handleSubmit, inputValue, setInputValue };
}

export default useChatFormSubmit;