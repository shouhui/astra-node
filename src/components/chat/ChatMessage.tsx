import { Card } from '../ui/card';

export default function ChatMessage({
  role, text, className = '', width = 'w-fit max-w-md'
}: any) {
  return (
    <Card className={`p-5 flex flex-col gap-3 text-wrap break- border-none whitespace-pre-wrap ${width} ${className}`}>
      <h5 className="text-lg font-semibold">{role === 'assistant' ? `✴️ Astra` : `👤 ${role}`}</h5>
      <p>{text}</p>
    </Card>
  );
}
