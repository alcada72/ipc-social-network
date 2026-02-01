import { NavItem } from "@/components/nav/nav-item";
import { NavLogout } from "@/components/nav/nav-logout";
import { NavMyProfile } from "@/components/nav/nav-myprofile";
import { Logo } from "@/components/ui/logo";
import { RecomendetionArea } from "@/components/ui/recomendention-area";
import { SearchInput } from "@/components/ui/search-input";
import SwitchTheme from "@/components/ui/SwitchTheme";
import { TrendingArea } from "@/components/ui/trending-area";
import {
  faBell,
  faHouse,
  faMessage,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export const dynamic = "force-dynamic"; // ou use 'auto' com revalidate

export const revalidate = 60; // revalida a cada 30 segundos

export default function Layout({ children }: Props) {
  return (
    <main className="min-h-screen flex justify-center mx-auto max-w-7xl">
      <section className="hidden lg:flex flex-col sticky top-0 h-screen w-72 px-3">
        <div className="flex-1 mt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Logo size={44} />
              <div className="text-5xl font-bold">I.P.C</div>
            </div>
            <SwitchTheme />
          </div>

          <nav className="mt-11">
            <NavItem href="/home" label="Pagina Inicial" icon={faHouse} />
            <NavItem href="/profile" label="Meu Perfil" icon={faUser} />
            <NavItem href="/chat" label="Mensagens" icon={faMessage} />
            <NavItem
              href="/home/notification"
              label="Notificações"
              icon={faBell}
              showBalao
            />
          </nav>
        </div>

        <div className="mb-6 max-w-lg">
          <NavLogout />
          <NavMyProfile />
        </div>
      </section>
      <section className="flex-1 max-w-lg md:border-x border-gray-500 relative ">
        {children}
      </section>
      <aside className="hidden lg:flex flex-col gap-6 min-h-screen sticky top-0 h-fit w-96 px-8 py-6 ">
        <SearchInput hideOnSearch />
        <TrendingArea />
        <RecomendetionArea />
      </aside>
    </main>
  );
}
