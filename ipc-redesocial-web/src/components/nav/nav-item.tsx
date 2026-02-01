"use client";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BalaoNumeber from "../notification/balao-numeber";
type Props = {
  label?: string;
  icon: IconDefinition;
  href: string;
  active?: boolean;
  showBalao?: boolean;
};
export const NavItem = ({ label, icon, href, active, showBalao }: Props) => {
  const pathName = usePathname();
  const isMe = pathName === href;
  return (
    <Link
      href={href}
      className={`flex items-center lg:justify-start gap-6 ${label && "py-3"} lg:py-2 ${
        active || isMe
          ? `opacity-100 ${!label && "iconborda-b"} `
          : "opacity-70"
      } hover:opacity-100  `}
    >
      <div className="relative flex items-center justify-center">
        {showBalao && <BalaoNumeber />}
        <FontAwesomeIcon icon={icon} size="2x" className="size-5 iconcolor" />
      </div>
      {label && <div className="text-lg">{label}</div>}
    </Link>
  );
};
