function MessageList({ messages }) {
  return (
    <section className="message-list">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`message-row ${
            message.sender === "user" ? "user-row" : "bot-row"
          }`}
        >
          <div
            className={`message-bubble ${
              message.sender === "user" ? "user-message" : "bot-message"
            }`}
          >
            {message.text}
          </div>
        </div>
      ))}
    </section>
  );
}

export default MessageList;
