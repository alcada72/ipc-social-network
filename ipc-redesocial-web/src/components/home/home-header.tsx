"use client";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { Logo } from "../ui/logo";
import { HomeHenu } from "./home-menu";
import NavigationHeader from "../nav/header-nav";

export const HomeHeader = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showHeaderTop, setShowHeaderTop] = useState(true);
  useEffect(() => {
    if (showMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const handleScroll = () => {
      if (window.pageYOffset > 2) {
        setShowHeaderTop(false);
      } else {
        setShowHeaderTop(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.addEventListener("scroll", handleScroll);
    };
  }, [showHeaderTop,showMenu]);

  return (
    <header
      className={`flex ${
        showHeaderTop ? "relative pt-3.5" : "absolute z-40 bg w-full"
      }  flex-col justify-between px-6  border-b border-gray-900 lg:hidden`}
    >
      {showHeaderTop && (
        <div className="flex justify-between w-full">
          <div className="flex items-center gap-1.5">
            <div className="lg:hidden">
              <Logo size={32} />
            </div>
            <div className="text-4xl font-bold">I.P.C</div>
          </div>

          <div
            className="lg:hidden cursor-pointer"
            onClick={() => setShowMenu(true)}
          >
            <FontAwesomeIcon
              icon={faBars}
              size="2x"
              className="size-5 iconcolor"
            />
          </div>
        </div>
      )}

      <NavigationHeader />
      {showMenu && <HomeHenu closeAction={() => setShowMenu(false)} />}
    </header>
  );
};
