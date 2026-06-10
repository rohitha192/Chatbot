import React, { useState } from "react";
import "./App.css";  // ✅ Make sure this line is present

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    // Add user message
    setChat([...chat, { sender: "user", text: message }]);

    // Send to backend
    const res = await fetch("https://d184b5a468a0.ngrok-free.app/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    console.log(data);

    // Add bot response
    setChat((prev) => [...prev, { sender: "bot", text: data.reply }]);
    setMessage("");
  };

  return (
    <div className="App">
      <div className="chat-container">
        {/* Header */}
        <div className="chat-header">Gemini Chatbot</div>

        {/* Messages */}
        <div className="chat-messages">
          {chat.map((msg, i) => (
            <div key={i} className={`message ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input Section */}
        <div className="chat-input">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;
