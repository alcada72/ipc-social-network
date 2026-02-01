import NavigationHeader from "@/components/nav/header-nav";
import ButtonReadAll from "@/components/notification/button-readAll";
import NoticationArea from "@/components/notification/noticationArea";
import SubGeneralHeader from "@/components/ui/subGeneral-Header";

export default function Notification() {
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-col  justify-between px-6 border-b border-gray-900">
        <NavigationHeader />
      </div>
      <SubGeneralHeader>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-medium ">Notificação</span>
          <div className="mr-2">
            <ButtonReadAll/>
          </div>
        </div>
      </SubGeneralHeader>
      <div className="full flex flex-col px-3">
      <NoticationArea />
      </div>
    </div>
  );
}
