"use client";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { getToken } from "@/utils/auth";
import React, { useRef, useState } from "react";
import { TextArea } from "../ui/textarea";

import api from "@/services/api";
import {
  faImage,
  faVideo
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import TweetPostSkaleton from "../tweet/tweet-post-skaleton";
import { AwaitingModal } from "../ui/awaitingModal";
import { Button } from "../ui/button";

export default function ComposerArea() {
  const [fieldPost, setFieldPost] = useState("");
  const user = useCurrentUser();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [image, setImage] = useState<File | null>(null);
  const [isPosting, setIsPosting] = useState(false);

  const handleImageUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImage(file);
  };

  const handlePostClick = async () => {
    const content = fieldPost.trim();
    const token = getToken();

    if (!content || !token) return;

    const formData = new FormData();
    formData.append("body", content);
    if (image) formData.append("image", image);

    setIsPosting(true);

    try {
      const res = await api.post(`/tweet`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (!res.data) {
        throw new Error("Erro ao criar post");
      }
      const data = await res.data;

      const newPost = data.tweet;
      console.log("Post criado com sucesso:", newPost);

      // Reset campos
      setFieldPost("");
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = "";

      router.replace("/home");
    } catch (err) {
      console.error("Erro ao criar post:", err);
    } finally {
      setIsPosting(false);
    }
  };

  if (!user) return <TweetPostSkaleton />;
  return (
    <div className="mt-6">
      <TextArea
        value={fieldPost}
        filled
        onChange={(text) => setFieldPost(text)}
        placholder={"O que estas a pensar"}
        rows={8}
      />
      {image && (
        <div className="mt-2 text-sm text-green-400">
          Arquivo selecionada: {image.name}
    
        </div>
      )}
      <div className="flex flex-col justify-between items-start mt-2 gap-5">
        <div>
          <div onClick={handleImageUploadClick} className="cursor-pointer">
            <FontAwesomeIcon
              icon={faImage}
              className="size-6 text-green-500 mr-1.5"
            />
            <label className="text-lg font-medium">Imagem</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileChange}
            />
          </div>
          <div onClick={handleImageUploadClick} className="cursor-pointer">
            <FontAwesomeIcon
              icon={faVideo}
              className="size-6 text-red-800 mr-1.5"
            />
            <label className="text-lg font-medium">Video</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              hidden
              onChange={handleFileChange}
            />
          </div>
        </div>
        {isPosting && <AwaitingModal message={"Publicando"} />}
        <div className="w-full">
          <Button
            label={"Publicar"}
            size={3}
            onClick={handlePostClick}
            disabled={isPosting}
          />
        </div>
      </div>
    </div>
  );
}
