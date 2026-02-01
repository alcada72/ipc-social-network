"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { getToken } from "@/utils/auth";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    const token = getToken();
    if (token) {
      router.replace("/home");
    } else {
      router.replace("/signin");
    }
  }, []);

  return (
    <div className="min-h-screen  h-full w-full overflow-hidden flex flex-col gap-4 justify-center items-center">
      <Logo size={80} />
      <div className="w-12  h-12 bg-transparent border-4 border-l-gray-400 border-solid border-white border-opacity-400 rounded-full animate-spin"></div>
      <div className="flex  h-2 fixed   bottom-3    flex-col justify-center items-center text-center  text-gray-400 text-xs">
        <div>Instituto Politecnico do Cachiungo</div>
      </div>
    </div>
  );
}
