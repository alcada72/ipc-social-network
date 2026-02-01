import { user } from "@/data/user";
import path from "path";
import React from "react";
import { ImageViewer } from "./ImageViewer";
type Props = {
  file: File | null;
  previewUrl: string;
};
export default function PreviewAllArquivos({ file, previewUrl }: Props) {
  const renderPreview = () => {
    if (!file || !previewUrl) return null;

    const ext = path.extname(file.name).toLowerCase();
    const images = [".png", ".jpg", ".jpeg", ".gif", ".webp"];
    const videos = [".mp4", ".mov", ".avi", ".mkv"];
    const audios = [".mp3", ".wav", ".ogg"];
    const documents = [
      ".pdf",
      ".doc",
      ".docx",
      ".txt",
      ".xls",
      ".xlsx",
      ".csv",
    ];

    if (images.includes(ext)) {
      return (
        <ImageViewer
          src={previewUrl}
          user={user}
          className="w-full rounded-2xl object-contain"
        />
      );
    } else if (videos.includes(ext)) {
      return (
        <video
          src={previewUrl}
          controls
          className="w-full rounded-2xl object-cover"
        />
      );
    } else if (audios.includes(ext)) {
      return <audio src={previewUrl} controls className="w-full mt-2" />;
    } else if (documents.includes(ext)) {
      return (
        <a
          href={previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline mt-2 block"
        >
          Abrir documento: {file.name}
        </a>
      );
    } else {
      return <p>Tipo de arquivo não suportado</p>;
    }
  };
  return <div>{renderPreview()}</div>;
}
