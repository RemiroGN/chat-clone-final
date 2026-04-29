import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

function ChatWindow({ chat, onSendMessage }) {
  if (!chat) {
    return <main className="chat-window empty">Seleccioná un chat</main>;
  }

  return (
    <main className="chat-window">
      <header className="chat-header">
        <div className="avatar">{chat.avatar}</div>
        <div>
          <h2>{chat.name}</h2>
          <p>{chat.status}</p>
        </div>
      </header>

      <MessageList messages={chat.messages} />
      <MessageInput onSendMessage={onSendMessage} />
    </main>
  );
}

export default ChatWindow;
