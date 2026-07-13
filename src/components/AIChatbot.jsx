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

    setChat((prev) => [...prev, userMessage]);

    const msg = message.toLowerCase();

    let reply = "";

    if (msg.includes("hello") || msg.includes("hi")) {
      reply = "Hello 👋! Main YashVerse AI hoon.";
    }

    else if (msg.includes("python")) {
      reply =
        "Python ek programming language hai jo AI, ML aur Data Science me use hoti hai.";
    }

    else if (
      msg.includes("c language") ||
      msg.includes("c programming")
    ) {
      reply =
        "C programming logic building aur software development ke liye use hoti hai.";
    }

    else if (
      msg.includes("ai") ||
      msg.includes("artificial intelligence")
    ) {
      reply =
        "Artificial Intelligence machines ko smart banati hai.";
    }

    else if (msg.includes("machine learning")) {
      reply =
        "Machine Learning AI ka ek hissa hai jisme computer data se seekhta hai.";
    }

    else if (msg.includes("dbms")) {
      reply =
        "DBMS ka full form Database Management System hai.";
    }

    else if (
      msg.includes("operating system") ||
      msg.includes("os")
    ) {
      reply =
        "Operating System computer ke hardware aur software ko manage karta hai.";
    }

    else if (msg.includes("data structure")) {
      reply =
        "Data Structure data ko organize aur store karne ka tarika hai.";
    }

    else if (msg.includes("java")) {
      reply =
        "Java ek object-oriented programming language hai.";
    }

    else if (
      msg.includes("exam") ||
      msg.includes("study")
    ) {
      reply =
        "Daily thoda-thoda padhai karo aur PYQs solve karo.";
    }

    else if (msg.includes("math")) {
      reply =
        "Math me regular practice hi sabse important hai.";
    }

    else if (msg.includes("sgpa")) {
      reply =
        "SGPA calculator Dashboard me available hai.";
    }

    else if (msg.includes("notes")) {
      reply =
        "Notes section me jaakar apne subject ke notes dekh sakte ho.";
    }

    else if (msg.includes("pyq")) {
      reply =
        "PYQ section me previous year question papers available hain.";
    }

    else if (
      msg.includes("thank") ||
      msg.includes("thanks")
    ) {
      reply = "Welcome bhai 😄";
    }

    else {
      reply =
        "🤖 Main abhi demo mode me hoon. Jaldi hi advanced AI add ki jayegi.";
    }

    const botMessage = {
      sender: "bot",
      text: reply,
    };

    setTimeout(() => {
      setChat((prev) => [...prev, botMessage]);
    }, 500);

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