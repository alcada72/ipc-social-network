import { User } from "@/types/user";
import Link from "next/link";
import { Button } from "./button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

type Props = {
  user: User;
};

export const ListUsers = ({ user }: Props) => {
  return (
    <div className="flex items-center">
      <div className="size-10 mr-2 rounded-full overflow-hidden">
        <Link href={`/${user.slug}`}>
          <img src={user.avatar} alt={user.name} className="size-full" />
        </Link>
      </div>
      <div className="flex-1 overflow-hidden ">
        <Link href={`/${user.slug}`} className="block truncate">
          {user.name}
        </Link>
        <div className="trucate text-sm text-gray-400">@{user.slug}</div>
      </div>
      <div className="pl-2 w-20">
        <Button label="Seguir" size={3} />
      </div>
    </div>
  );
};
