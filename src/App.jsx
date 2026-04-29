import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Soporte",
      avatar: "S",
      status: "online",
      messages: [
        {
          id: 1,
          text: "Hola, soy el asistente automático. ¿En qué puedo ayudarte?",
          sender: "bot",
        },
      ],
    },
    {
      id: 2,
      name: "Ventas",
      avatar: "V",
      status: "última vez hace 10 min",
      messages: [
        {
          id: 1,
          text: "Bienvenido al chat de ventas.",
          sender: "bot",
        },
      ],
    },
  ]);

  const [selectedChatId, setSelectedChatId] = useState(1);

  const selectedChat = chats.find((chat) => chat.id === selectedChatId);


  const deleteChat = (chatId) => {
    const updatedChats = chats.filter((chat) => chat.id !== chatId);

    setChats(updatedChats);


    if (chatId === selectedChatId && updatedChats.length > 0) {
      setSelectedChatId(updatedChats[0].id);
    }
  };


  const addNewChat = () => {
    const newId = Date.now();

    const newChat = {
      id: newId,
      name: `Nuevo chat ${chats.length + 1}`,
      avatar: `C${chats.length + 1}`,
      status: "online",
      messages: [
        {
          id: Date.now(),
          text: "Nuevo chat creado. Escribí tu primer mensaje.",
          sender: "bot",
        },
      ],
    };

    setChats([...chats, newChat]);
    setSelectedChatId(newId);
  };


  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      text,
      sender: "user",
    };

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === selectedChatId
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      )
    );


    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: "Respuesta automática: recibí tu mensaje correctamente.",
        sender: "bot",
      };

      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === selectedChatId
            ? { ...chat, messages: [...chat.messages, botMessage] }
            : chat
        )
      );
    }, 1000);
  };

  return (
    <div className="app">
      <Sidebar
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
        onAddChat={addNewChat}
        onDeleteChat={deleteChat}
      />

      <ChatWindow chat={selectedChat} onSendMessage={sendMessage} />
    </div>
  );
}

export default App;