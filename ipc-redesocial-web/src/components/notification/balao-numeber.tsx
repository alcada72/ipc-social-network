"use client ";
import api from "@/services/api";
import React, { useEffect, useState } from "react";

export default function BalaoNumeber() {
  const [numberNotify, setnumberNotify] = useState(0);
  const getNotificationCount = async () => {
    const res = await api.get("/notifications/count", {});
    setnumberNotify(res.data);
  };
 
  useEffect(() => {
    getNotificationCount();
  }, []);
 if (numberNotify === 0) return null;
  return (
    <div className=" opacity-100 absolute -top-1 -right-1 text-xs bg-red-700 text-white rounded-full overflow-hidden p-2 size-3  flex items-center justify-center">
      <span className="text-xs font-semibold text-center">{numberNotify}</span>
    </div>
  );
}
