import ComposerArea from "@/components/composer/composerArea";
import { NavMyProfile } from "@/components/nav/nav-myprofile";
import { GeneralHeader } from "@/components/ui/general-header";
import React from "react";

export default function page() {
  return (
    <div className="flex flex-col">
      <GeneralHeader>
        <div className="flex items-center justify-center">
          <span className="text-2xl font-medium mr-1.5 lg:mr-2.5">
            Criar publicação
          </span>
        </div>
      </GeneralHeader>
      <div className="px-5 mt-1.5">
        <NavMyProfile />
        <ComposerArea />
      </div>
    </div>
  );
}
