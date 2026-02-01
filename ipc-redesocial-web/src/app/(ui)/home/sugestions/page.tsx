import NavigationHeader from "@/components/nav/header-nav";
import { RecomendetionArea } from "@/components/ui/recomendention-area";
import React from "react";

export default function Page() {
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-col  justify-between px-6 border-b border-gray-900">
        <NavigationHeader />
      </div>
      <RecomendetionArea filldColor label="Sugestões de Contacto"/>
    </div>
  );
}
