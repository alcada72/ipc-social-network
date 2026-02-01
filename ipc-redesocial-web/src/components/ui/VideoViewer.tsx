"use client";

import { faDownload, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect, useCallback } from "react";

type VideosViewerProps = {
  src: string;
  alt?: string;
  className?: string;
  description?: string;
  user?: {
    name: string;
    slug: string;
  };
};

export const VideoViewer = ({
  src,
  alt = "",
  className = "",
  description,
  user,
}: VideosViewerProps) => {
  if (!src) return null;

  const [open, setOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const showSeeMore = description && description.length > 120;

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleKeyDown]);

  return (
    <>
      <div onClick={() => setOpen(true)}>
        <video
          src={src}
          className={`cursor-pointer ${className}`}
          crossOrigin="anonymous"
          onClick={() => setOpen(true)}
        />
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-gray-900 flex items-center justify-center transition-opacity duration-300"
          onClick={() => setOpen(false)}
        >
          <video
            src={src}
            about={alt}
            controls
            crossOrigin="anonymous"
            className="cursor-pointer max-w-[100%] lg:max-w-[60%] max-h-[100%] min-h-[50%] min-w-[100%] lg:min-w-[50%] object-contain"
            onClick={(e) => {
              e.stopPropagation();
              setShowInfo(!showInfo);
            }}
          />
          <div
            className={`absolute ${
              showInfo ? "hidden" : "flex"
            } justify-between p-2 items-center top-0 bg-gray-900/40 lg:max-w-[60%] w-full`}
          >
            <button
              className="cursor-pointer text-white text-4xl"
              onClick={() => setOpen(false)}
              aria-label="Fechar imagem"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              download={src.split("/").pop()}
              aria-label="Download da imagem"
              className="text-white cursor-pointer text-4xl transition"
            >
              <FontAwesomeIcon icon={faDownload} />
            </a>
          </div>
          <div
            className={`absolute ${
              showInfo ? "hidden" : "flex"
            } flex-col justify-center p-2 items-start bottom-0 bg-gray-900/40 lg:max-w-[60%] w-full`}
          >
            <div className="flex flex-col justify-center overflow-hidden gap-0 items-start">
              <div className="font-bold text-lg p-0 block truncate">
                {user?.name}
              </div>
              <span className="text-gray-400 p-0">@{user?.slug}</span>
            </div>
            {description && (
              <div className="text-white">
                <p className={!isExpanded && showSeeMore ? "line-clamp-2" : ""}>
                  {description}
                </p>
                {showSeeMore && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsExpanded(!isExpanded);
                    }}
                    className="text-blue-400 hover:underline text-sm"
                  >
                    {isExpanded ? "Ver menos" : "Ver mais"}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
