import { useState } from "react";
import { FaRobot, FaPaperPlane } from "react-icons/fa";

function AIChatbot() {
  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "Hello 👋, main YashVerse AI hoon. Main tumhari padhai mein madad kar sakta hoon.",
    },
  ]);

  const handleSend = () => {
    if (message.trim() === "") return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    const msg = message.toLowerCase();

    let reply = "";

    if (msg.includes("hello") || msg.includes("hi")) {
      reply = "Hello 👋! Kaise help kar sakta hoon?";
    } 
    
    else if (msg.includes("who are you") || msg.includes("tum kon")) {
      reply =
        "Main YashVerse AI Assistant hoon. Main students ki padhai aur learning me help karta hoon.";
    }

    else if (msg.includes("python")) {
      reply =
        "Python ek high-level programming language hai jo AI, Machine Learning aur Data Science me use hoti hai.";
    }

    else if (msg.includes("c language") || msg.includes("c programming")) {
      reply =
        "C programming ek basic programming language hai jo logic building ke liye bahut useful hai.";
    }

    else if (msg.includes("ai") || msg.includes("artificial intelligence")) {
      reply =
        "AI machines ko human intelligence ki tarah kaam karne ki capability deta hai.";
    }

    else if (msg.includes("machine learning")) {
      reply =
        "Machine Learning AI ka part hai jisme machines data se learn karti hain.";
    }

    else if (msg.includes("exam") || msg.includes("study")) {
      reply =
        "Apna syllabus divide karo, daily practice karo aur previous year questions solve karo.";
    }

    else if (msg.includes("thank")) {
      reply =
        "You're welcome 😊. Kuch bhi puchna ho to pucho.";
    }

    else {
      reply =
        "🚀 Ye abhi YashVerse AI ka demo version hai. Jaldi hi advanced AI features add honge.";
    }


    const botMessage = {
      sender: "bot",
      text: reply,
    };


    setChat((prev) => [
      ...prev,
      userMessage,
      botMessage,
    ]);

    setMessage("");
  };


  return (
    <section className="bg-slate-950 py-20 px-6">
      <div className="max-w-4xl mx-auto">

        <div className="flex items-center gap-3 mb-8">
          <FaRobot className="text-4xl text-blue-500" />

          <h2 className="text-4xl font-bold text-white">
            YashVerse AI Assistant
          </h2>
        </div>


        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 h-[500px] overflow-y-auto">

          {chat.map((msg, index) => (

            <div
              key={index}
              className={`mb-4 flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-[75%] px-5 py-3 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800 text-gray-200"
                }`}
              >
                {msg.text}
              </div>

            </div>

          ))}

        </div>


        <div className="flex gap-4 mt-6">

          <input
            type="text"
            placeholder="Ask anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 text-white outline-none"
          />


          <button
            onClick={handleSend}
            className="bg-blue-600 hover:bg-blue-700 px-6 rounded-2xl text-white"
          >
            <FaPaperPlane />
          </button>

        </div>


      </div>
    </section>
  );
}

export default AIChatbot;