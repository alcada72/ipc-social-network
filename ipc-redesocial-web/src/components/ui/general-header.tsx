"use client";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export const GeneralHeader = ({ children }: Props) => {
  const router = useRouter();

  return (
    <header className="flex gap-4 items-center pt-3 pb-3 p-6 px-3 lg:px-6">
      <button
        onClick={() => router.back()}
        className="flex justify-center  cursor-pointer items-center border-2 iconborda size-12 rounded-full"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="size-6 iconcolor" />
      </button>
      <div className="flex-1">{children}</div>
    </header>
  );
};
