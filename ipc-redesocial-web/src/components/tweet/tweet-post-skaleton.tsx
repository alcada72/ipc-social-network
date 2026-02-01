import { faImage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Button } from "../ui/button";

export default function TweetPostSkaleton() {
  return (
    <div className="flex gap-3 px-4 py-6 border-b animate-pulse border-gray-700 max-w-full overflow-hidden w-full">
      <div >
        <img
          src={"/default.jpg"}
          className="size-12 rounded-full bg-gray-500/10 cursor-pointer  border object-cover"
        />
        
      </div>
      <div className="flex-1 max-w-full w-0 ">
        <div
          className="min-h-14 max-h-30 overflow-hidden overflow-y-auto  max-w-full outline-none text-lg border rounded-2xl p-2
           empty:before:text-gray-500 empty:before:content-[attr(data-placeholder)] 
           before:italic before:pointer-events-none"
          role="textbox"
          data-placeholder="O que estás a pensar?..."
          aria-label="Campo de texto"
        ></div>

        <div className="flex justify-between items-center mt-2">
          <div className="cursor-pointer">
            <FontAwesomeIcon icon={faImage} className="size-6" />
            <input type="file" accept="image/*" hidden />
          </div>

          <div className="w-28">
            <Button label={"Postar"} size={3} disabled={true} />
          </div>
        </div>
      </div>
    </div>
  );
}
