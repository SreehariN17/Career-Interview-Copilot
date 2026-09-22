import { useState } from "react";
import UploadDocuments from "./UploadDocuments";

function App() {
  // two pieces of memory: user input and chat history
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);

  /* 
    res = Send an HTTP POST Request to "/chat" endpoint with user input as JSON
    data = Converts Gemini AI's JSON response into a JavaScript object 
    returns the response
  */
  async function chat() {
    // Don't send empty messages
    if (message.trim() === "") return;

    const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: message, history: history}),
      }
    );

    const data = await res.json();
    

    const updatedHistory = [
      ...history,
      {
          role: "user",
          content: message
      },
      {
          role: "assistant",
          content: data.response
      }
    ];
    setHistory(updatedHistory);
    setMessage("");
  }

  return (
    <div 
      style={{
      width: "700px",
      margin: "40px auto",
      fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Career Interview Copilot</h1>
      
      <h1> <UploadDocuments /> </h1>

      <hr/>

      {/* Chat History */}
      <div
        style={{
        minHeight: "400px",
        marginBottom: "20px",
        }}
      >
        {history.map((msg, index) => (
        <div 
          key={index}
          style={{
            background:
              msg.role === "user" ? "#dbeafe" : "#f3f4f6",
            padding: "12px",
            borderRadius: "10px",
            marginBottom: "12px",
          }}
        >
            <strong>{msg.role === "user" ? "👤 You" : "🤖 Copilot"}</strong>

            <p style={{ marginTop: "8px" }}>{msg.content}</p>

        </div>
        ))}
      </div>

      {/* Input */}
      <input
        type = "text"
        placeholder = "Ask about your documents..."
        value = {message}
        onChange = {(e) => setMessage(e.target.value)}
        onKeyDown = {(e) => {
          if (e.key === "Enter"){
            chat();
          }
        }}
        style={{
          width: "80%",
          padding: "12px",
          marginRight: "10px",
        }}
      />

      <button 
        onClick={chat}
        style={{
        padding: "12px 20px",
        }}
      >
        Send
      </button>

    </div>
  );
}

export default App;