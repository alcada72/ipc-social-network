import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Logo } from "../ui/logo";
import {
  faHouse,
  faMessage,
  faUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { SearchInput } from "../ui/search-input";
import { NavItem } from "../nav/nav-item";
import { NavLogout } from "../nav/nav-logout";
import { NavMyProfile } from "../nav/nav-myprofile";
import SwitchTheme from "../ui/SwitchTheme";

type Props = {
  closeAction: () => void;
};
export const HomeHenu = ({ closeAction }: Props) => {
  return (
    <div className="lg:hidden  fixed top-0 inset-0  bg z-50 overflow-hidden overflow-y-auto min-h-[100dvh] flex justify-center mx-auto">
      <div className="md:max-w-lg w-full h-full md:border-x p-6 ">
        <div className="flex justify-between items-center  ">
          <Logo size={42} />
          <div className="flex gap-4 justify-center items-center">
            <SwitchTheme hideLabel />
            <div
              onClick={closeAction}
              className="cursor-pointer flex  justify-center items-center  size-11  rounded-full iconborda  border-2"
            >
              <FontAwesomeIcon icon={faXmark} className="size-6 iconcolor" />
            </div>
          </div>
        </div>
        <div className="my-6">
          <SearchInput />
        </div>
        <div>
          <NavMyProfile />
          <NavItem href="/home" label="Pagina Inicial" icon={faHouse} />
          <NavItem href="/chat" label="Mensagens" icon={faMessage} />
          <NavLogout />
        </div>
      </div>
    </div>
  );
};
