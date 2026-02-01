import { formatRelativeTime } from "@/utils/format-ralative";

export default function MessageBubble({ message, isOwn }: any) {
  return (
    <div className={`flex sm:max-w-full px-4 md:px-4 ${isOwn ? "justify-end" : "justify-start"}`}>
      <div
        className={`p-3 rounded-2xl max-w-[70%] sm:max-w-[50%] md:max-w-[50%] lg:max-w-[50%] text-lg break-words whitespace-pre-wrap
      ${isOwn
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-gray-200 text-black rounded-bl-none"
          } shadow-sm`}
      >
        <p>{message.content}</p>
        <span className="text-[11px] block text-right opacity-60 mt-1">
          {formatRelativeTime(message.createdAt)}
        </span>
      </div>
    </div>

  );
}
