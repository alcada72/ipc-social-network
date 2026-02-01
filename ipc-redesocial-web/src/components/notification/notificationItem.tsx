"use client";
import api from "@/services/api";
import baseURL from "@/services/baseUrl";
import { Notification } from "@/types/notification";
import { formatRelativeTime } from "@/utils/format-ralative";
import { formatarNotification } from "@/utils/formate-message-notification";

import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  notifyData: Notification;
};

export const NotificationItem = ({ notifyData }: Props) => {
  const router = useRouter();
  const { mensagem, link } = formatarNotification(notifyData);
  const openNotifications = async () => {
    await api.put(`/notification/${notifyData.id}/read`);
    router.push(link);
  };

  return (
    <div className="flex items-center mt-2 py-3 border-b-[0.1px] border-gray-500 max-w-screen min-h-10 overflow-hidden ">
      <div className="size-11 mr-2 rounded-full overflow-hidden bg-gray-200">
        <Link href={"/" + notifyData.sender.slug}>
          <img src={baseURL+ notifyData.sender.avatar || "/default.jpg"} alt={"perfil"} className="size-full object-cover" />
        </Link>
      </div>
      <div
        className="flex-1 flex flex-col overflow-hidden"
        onClick={openNotifications}
      >
        <div className="flex flex-wrap items-center gap-x-3">
          <div>
            <div className="text-xs text-gray-500">
              {notifyData.sender.name} -{" "}
              {formatRelativeTime(notifyData.createdAt)}
            </div>
          </div>
        </div>

        <span className="text-lg">{mensagem}</span>
      </div>
      {!notifyData.isRead && (
        <div className="bg-blue-800 size-2 rounded-full"></div>
      )}
    </div>
  );
};
