import { useEffect } from "react";
import { X } from "lucide-react";
import { getVideoDetails } from "../admin/videoUtils";

export default function VideoPlayerModal({ video, onClose }) {
  const details = getVideoDetails(video.videoUrl);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!details) return null;

  return (
    <div
      role="presentation"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1E1C19]/90 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-[460px]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-[3px] bg-[#F6F5F1] text-[#2F2C29] transition-colors hover:bg-[#DFD6C7]"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mx-auto h-[min(72dvh,720px)] aspect-[9/16] max-w-[90vw] overflow-hidden rounded-[3px] bg-black shadow-2xl">
          {details.type === "file" ? (
            <video
              src={details.embedUrl}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          ) : (
            <iframe
              src={`${details.embedUrl}?autoplay=1`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          )}
        </div>
        <h2 className="mt-4 text-xl font-medium text-[#F6F5F1]">{video.title}</h2>
      </div>
    </div>
  );
}
