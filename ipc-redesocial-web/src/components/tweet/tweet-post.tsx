"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";
import api from "@/services/api";
import baseURL from "@/services/baseUrl";
import { getToken } from "@/utils/auth";
import { faImage } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button } from "../ui/button";
import TweetPostSkaleton from "./tweet-post-skaleton";

type Props = {
  id?: string;
  redirect?: boolean;
  set?: () => void;
};

export const TweetPost = ({ id, redirect, set }: Props) => {
  const user = useCurrentUser();
  const contentRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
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
    const content = contentRef.current?.innerText.trim();
    const token = getToken();

    if (!content || !token) return;

    const formData = new FormData();
    formData.append("body", content);
    if (id) formData.append("answer", id);
    if (image) formData.append("image", image);

    setIsPosting(true);

    try {
      const res = await api.post(`/tweet`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const data = await res.data;

      const newPost = data.tweet;
      set && set();
      // Reset campos
      if (contentRef.current) contentRef.current.innerText = "";
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error("Erro ao criar post:", err);
    } finally {
      setIsPosting(false);
    }
  };
  const handleRedictComposer = () => {
    if (redirect) {
      router.push("/tweet/composer");
    }
  };

  if (!user) return <TweetPostSkaleton />;

  return (
    <div className="flex gap-3 px-3 py-1 border-b border-gray-700 max-w-full overflow-hidden w-full">
      <div>
        <Link href={`/${user.slug}`}>
          <img
            src={baseURL + user.avatar}
            alt={user.name}
            className="size-12 rounded-full cursor-pointer border object-cover"
          />
        </Link>
      </div>
      <div onClick={handleRedictComposer} className="flex-1 max-w-full w-0 ">
        <div
          ref={contentRef}
          className="min-h-12 max-h-30   overflow-hidden custom-scroll overflow-y-auto  max-w-full outline-none text-lg border rounded-2xl p-2
           empty:before:text-gray-500 empty:before:content-[attr(data-placeholder)] 
           before:italic before:pointer-events-none"
          contentEditable={redirect ? false : true}
          role="textbox"
          data-placeholder="O que estás a pensar?..."
          aria-label="Campo de texto"
        ></div>

        {image && (
          <div className="mt-2 text-sm text-green-400">
            Imagem selecionada: {image.name}
          </div>
        )}
        {!redirect && (
          <div className="flex justify-between items-center mt-2">
            <div onClick={handleImageUploadClick} className="cursor-pointer">
              <FontAwesomeIcon icon={faImage} className="size-6" />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileChange}
              />
            </div>

            <div className="w-28">
              <Button
                label={isPosting ? "comentar..." : "comentar"}
                size={3}
                onClick={handlePostClick}
                disabled={isPosting}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
