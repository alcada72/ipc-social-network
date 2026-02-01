import { faBell, faHome, faMessage, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { NavItem } from "./nav-item";


export default function Nav() {
  return (
    <div className="flex items-center justify-between mt-2 lg:hidden">
      <NavItem label={""} icon={faHome} href={"/home"} />
      <NavItem label={""} icon={faMessage} href={"/chat"} />
      <NavItem label={""} icon={faUserPlus} href={"/profile"} />
      <NavItem label={""} icon={faBell} href={""} />
    </div>
  );
}
