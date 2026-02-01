"use client";
import api from "@/services/api";
import { Notification } from "@/types/notification";
import { useEffect, useState } from "react";
import { NotificationItem } from "./notificationItem";

export default function NotificationArea() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [open, setOpen] = useState(false);

  const fetchNotifications = async () => {
    const res = await api.get("/notifications", {});
    setNotifications(res.data);
  };


  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="w-full flex flex-col">
      <div>
        <div>
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notifyData={notification}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
