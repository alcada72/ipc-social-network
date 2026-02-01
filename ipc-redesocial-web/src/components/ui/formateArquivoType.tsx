import baseURL from "@/services/baseUrl";
import path from "path";
import React from "react";
import { ImageViewer } from "./ImageViewer";
import { VideoViewer } from "./VideoViewer";
import { Tweet } from "@/types/tweet";

type Props = {
  tweet: Tweet;
};

export default function FormateArquivoType({ tweet }: Props) {
  if (!tweet.image) return null;

  const ext = path.extname(tweet.image).toLowerCase();

  const imagens = [".png", ".jpg", ".jpeg", ".gif", ".webp"];
  const documentos = [".pdf", ".doc", ".docx", ".txt", ".xlsx", ".xls", ".csv"];
  const videos = [".mp4", ".mov", ".avi", ".mkv"];
  const audios = [".mp3", ".wav", ".ogg", ".flac", ".m4a"];

  if (imagens.includes(ext)) {
    return (
      <ImageViewer
        src={baseURL + tweet.image}
        className="w-full rounded-2xl object-cover"
        user={tweet.user}
        description={tweet.body}
      />
    );
  }

  if (documentos.includes(ext)) {
    return (
      <div className="w-full rounded-2xl overflow-hidden border border-gray-300 p-2 relative bg-gray-50">
        <a
          href={baseURL + tweet.image}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline block"
          title="Abrir documento"
        >
          Abrir documento: 
        </a>
       
      </div>
    );
  }

  if (videos.includes(ext)) {
    return (
      <VideoViewer
        src={baseURL + tweet.image}
        className="w-full rounded-2xl object-cover"
        user={tweet.user}
        description={tweet.body}
      />
    );
  }

  if (audios.includes(ext)) {
    return <audio controls src={baseURL + tweet.image} className="w-full mt-2" />;
  }

  return null;
}
