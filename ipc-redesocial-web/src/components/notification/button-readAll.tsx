"use client";
import api from "@/services/api";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ButtonReadAll() {
  const HandleReadAllNotofication = async () => {
    const res = await api.post("/notification/read", {});
    if(res.status==200) window.location.reload()
  };
  return (
    <div
      onClick={HandleReadAllNotofication}
      className="cursor-pointer rounded-full size-7 bg-gray-500 p-2 overflow-hidden flex items-center justify-center"
    >
      <div className="bg-gray-700 rounded-full size-5.5 flex items-center justify-center">
        <FontAwesomeIcon
          icon={faCheck}
          className="size-7 text-white font-semibold"
        />
      </div>
    </div>
  );
}
