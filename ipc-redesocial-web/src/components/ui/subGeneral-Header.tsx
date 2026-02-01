'use client'
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";
type Props = {
  children: ReactNode;
};

export default function SubGeneralHeader({ children }: Props) {
  const router = useRouter();
  return (
    <div className="flex items-center">
      <button
        onClick={() => router.back()}
        className="flex justify-center  cursor-pointer items-center  rounded-full size-12"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="size-5  iconcolor" size="2x" />
      </button>
      <div className="flex-1">{children}</div>
    </div>
  );
}
