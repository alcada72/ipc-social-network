import React from "react";
import { ImageViewer } from "../ui/ImageViewer";
type Props = {
  cover: string;
  user?: {
    name: string;
    slug: string;
  };
};
export default function CoverPhoto({ cover, user }: Props) {
  return (
    <div className=" max-h-40 overflow-hidden flex items-center justify-center">
      <ImageViewer
        className="bg-gray-500  bg-cover bg-center w-full"
        src={cover}
        user={user}
      />
    </div>
  );
}
