import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";

export default function MessageInput({ onSend, onTyping }: any) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setText("");
    await onSend(text);
    setLoading(false);
    new Audio("/sounds/message.mp3").play();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 p-2 border-t bg-black"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onTyping();
        }}
        required
        placeholder="Digite uma mensagem..."
        className="flex-1 px-4 py-2 outline-none rounded-full iconborda text-white"
        disabled={loading}
      />
      <button
        type="submit"
        className="p-2 bg-blue-500 text-white rounded-full"
        disabled={loading}
      >
        {loading ? "..." : <FontAwesomeIcon icon={faPaperPlane} />}
      </button>
    </form>
  );
}
