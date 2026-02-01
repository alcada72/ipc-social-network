"use client";
import {
  faHome,
  faMessage,
  faUserPlus,
  faBell,
} from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useState } from "react";
import { NavItem } from "./nav-item";

export default function NavigationHeader() {
  const [showHeaderTop, setShowHeaderTop] = useState(true);
  useEffect(() => {
    const handleScroll = () => {
      if (window.pageYOffset > 1) {
        setShowHeaderTop(false);
      } else {
        setShowHeaderTop(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.addEventListener("scroll", handleScroll);
    };
  }, [showHeaderTop]);
  return (
    <div
      className={`flex items-center justify-between  lg:hidden ${
        showHeaderTop
          ? "relative p-2"
          : "fixed z-40 bg w-full top-0 left-0 px-6 py-2"
      } `}
    >
      <NavItem icon={faHome} href={"/home"} />
      <NavItem icon={faMessage} href={"/chat"} />
      <NavItem icon={faUserPlus} href={"/home/sugestions"} />
      <NavItem icon={faBell} href={"/home/notification"} showBalao />
    </div>
  );
}
