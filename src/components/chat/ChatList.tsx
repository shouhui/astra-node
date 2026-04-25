import ChatBubbleLoading from './ChatBubbleLoading';
import ChatMessage from './ChatMessage';

const ChatList = ({ messages, isLoading }: any) => {
  console.debug(messages);
  return (
    <ul className="flex flex-col gap-5">
      {messages.map((message: any) => (
        <li key={message?.id}>
          <ChatMessage
            role={message.role}
            text={message.content}
            className={`${message.role === 'assistant' ? 'mr-auto' : 'ml-auto'} border-none`}
          />
        </li>
      ))}
      {isLoading ? (
        <li key={messages.length + 1}>
          <ChatBubbleLoading />
        </li>
      ) : null}
    </ul>
  );
};

export default ChatList;
