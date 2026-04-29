function Sidebar({
  chats,
  selectedChatId,
  onSelectChat,
  onAddChat,
  onDeleteChat,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Chats</h2>
        <button onClick={onAddChat}>+</button>
      </div>

      <div className="chat-list">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-item ${
              chat.id === selectedChatId ? "active" : ""
            }`}
          >
            <div
              className="chat-content"
              onClick={() => onSelectChat(chat.id)}
            >
              <div className="avatar">{chat.avatar}</div>

              <div className="chat-info">
                <h3>{chat.name}</h3>
                <p>{chat.status}</p>
              </div>
            </div>

            {chat.name !== "Soporte" && (
              <button
                className="delete-btn"
                onClick={() => {
                    onDeleteChat(chat.id);
                }}
              >
                🗑
              </button>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;