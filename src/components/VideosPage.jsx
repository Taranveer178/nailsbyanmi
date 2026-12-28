import { useState } from "react";
import { Play } from "lucide-react";
import { getVideoPoster } from "../admin/videoUtils";
import { getVisibleAdminItems, useAdminState } from "../admin/galleryStorage";
import useYouTubeFeed from "../hooks/useYouTubeFeed";
import VideoPlayerModal from "./VideoPlayerModal";

export default function VideosPage() {
  const { sections } = useAdminState();
  const channelUrl =
    sections.find((section) => section.id === "videos")?.channelUrl || "";
  const feed = useYouTubeFeed(channelUrl);
  const videos = channelUrl
    ? feed.videos
    : getVisibleAdminItems("videos");
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#2F2C29]">
      <section className="border-b border-white/10 bg-[#1E1C19] pb-12 pt-36 text-[#F6F5F1] md:pb-16 md:pt-44">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <span className="mb-5 inline-flex rounded-[3px] bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFD6C7]">
            Glam By Anmi · Sirsa
          </span>
          <h1 className="max-w-[760px] text-4xl font-medium leading-[1.1] tracking-[-0.025em] sm:text-5xl md:text-[62px]">
            Beauty, captured{" "}
            <span className="text-[#9E8870]">in motion.</span>
          </h1>
          <p className="mt-5 max-w-[600px] text-[15.5px] leading-[1.7] text-[#C8C3BA] md:text-[17px]">
            Take a closer look at our salon, artistry, and the details behind
            every finished look.
          </p>
        </div>
      </section>
      <section className="py-12 md:py-16">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          {feed.error ? (
            <div role="alert" className="border border-red-300 bg-red-50 px-6 py-10 text-center text-[14px] text-red-800">
              {feed.error}
            </div>
          ) : feed.loading ? (
            <div role="status" className="border border-[#2F2C29]/10 bg-white px-6 py-10 text-center text-[14px] text-[#6E6961]">
              Loading the latest videos from YouTube…
            </div>
          ) : videos.length ? (
            <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
              {videos.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="group w-full max-w-[300px] overflow-hidden rounded-[3px] border border-[#2F2C29]/10 bg-white text-left shadow-[0_12px_30px_-18px_rgba(47,44,41,0.2)] transition-transform hover:-translate-y-1"
                >
                  <div className="relative aspect-[9/16] overflow-hidden bg-[#2F2C29]">
                    <img
                      src={getVideoPoster(video)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-0 grid place-items-center bg-[#1E1C19]/20 group-hover:bg-[#1E1C19]/35">
                      <span className="grid h-14 w-14 place-items-center rounded-full border border-white/65 bg-[#1E1C19]/55 text-white backdrop-blur-sm">
                        <Play className="ml-1 h-5 w-5 fill-current" />
                      </span>
                    </span>
                  </div>
                  <div className="p-4 sm:p-5">
                    {video.tag && (
                      <span className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-[#8A755F]">
                        {video.tag}
                      </span>
                    )}
                    <h2 className="text-[17px] font-medium leading-snug">{video.title}</h2>
                    {video.meta && (
                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#6E6961]">
                        {video.meta}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-[#2F2C29]/20 bg-white px-6 py-16 text-center">
              <h2 className="text-2xl font-medium">
                {channelUrl ? "No recent videos are available yet" : "Videos are coming soon"}
              </h2>
              <p className="mt-2 text-[14px] text-[#6E6961]">
                Check back soon for more from the studio.
              </p>
            </div>
          )}
          {channelUrl && (
            <div className="mt-12 flex justify-center border-t border-[#2F2C29]/10 pt-10">
              <a
                href={channelUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-fill cta-fill--dark group inline-flex items-center gap-3 rounded-[3px] bg-[#2F2C29] px-6 py-3.5 text-[14px] font-medium text-[#F6F5F1]"
              >
                <span className="grid h-5 w-7 place-items-center rounded-[4px] bg-red-600 text-white">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                <span>Visit YouTube channel</span>
              </a>
            </div>
          )}
        </div>
      </section>
      {activeVideo && (
        <VideoPlayerModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  );
}
