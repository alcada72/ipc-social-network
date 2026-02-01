import Link from "next/link";
import { GeneralHeader } from "../ui/general-header";
import baseURL from "@/services/baseUrl";

export default function ChatHeader({ partner, connected, isTyping }: any) {
  if (!partner) return null;

  return (
    <GeneralHeader>
      <div className="flex gap-4 items-center">
        <Link href={`/${partner.slug}`}>
          <img
            src={
              partner.avatar ? baseURL + partner.avatar : "/default.jpg"
            }
            alt={partner.name}
            className="w-12 h-12 rounded-full object-cover"
          />
        </Link>
        <div className="flex flex-col">
          <Link href={`/${partner.slug}`}>
            <span className="font-semibold text-lg   truncate">
              {partner.name} {connected ? "🟢" : "🔴"}
            </span>
          </Link>
          {isTyping && (
            <span className="text-sm text-gray-400">digitando...</span>
          )}
        </div>
      </div>
    </GeneralHeader>
  );
}
