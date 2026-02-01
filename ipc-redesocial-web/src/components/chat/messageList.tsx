"use client";
import { useRef, useEffect } from "react";
import MessageBubble from "./MessageBubble";


export default function MessageList({ messages, scrollRef, currentUser }: any) {
  const minhaDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (minhaDivRef.current) {
      minhaDivRef.current.scrollTop = minhaDivRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div ref={minhaDivRef} className="flex-1 overflow-y-auto custom-scroll overflow-x-hidden   max-w-xl px-4 py-3 space-y-2">
      {messages.map((msg: Message) => (
        <MessageBubble
          key={msg.id}
          message={msg}
          isOwn={
            msg.sender?.slug === currentUser ||
            msg.senderId === currentUser // se algum backend retornar assim
          }
        />

      ))}
      <div ref={scrollRef} />
    </div>
  );
}
