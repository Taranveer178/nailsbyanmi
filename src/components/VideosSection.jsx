import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { getVideoPoster } from "../admin/videoUtils";
import { getVisibleAdminItems, useAdminState } from "../admin/galleryStorage";
import useYouTubeFeed from "../hooks/useYouTubeFeed";
import VideoPlayerModal from "./VideoPlayerModal";

const framerEase = [0.22, 1, 0.36, 1];

export default function VideosSection({ onSeeAll }) {
  const { sections } = useAdminState();
  const channelUrl =
    sections.find((section) => section.id === "videos")?.channelUrl || "";
  const feed = useYouTubeFeed(channelUrl);
  const videos = (channelUrl ? feed.videos : getVisibleAdminItems("videos")).slice(
    0,
    4
  );
  const [activeVideo, setActiveVideo] = useState(null);

  if (!channelUrl && !videos.length) return null;

  return (
    <section className="w-full border-t border-[#2F2C29]/10 bg-[#F6F5F1] py-20 text-[#2F2C29] md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: framerEase }}
          >
            <div className="mb-5 inline-flex items-center rounded-[3px] bg-[#E1D9CC] p-1 pr-4">
              <span className="rounded-[2px] bg-[#2F2C29] px-2.5 py-0.5 text-[12px] font-semibold text-white">
                STUDIO FILMS
              </span>
              <span className="ml-3 text-[13px] font-medium tracking-wide">
                A little more of the process
              </span>
            </div>
            <h2 className="max-w-[720px] text-3xl font-medium leading-[1.15] tracking-[-0.02em] sm:text-4xl md:text-[48px]">
              Artistry in{" "}
              <span className="text-[#8A755F]">every detail.</span>
            </h2>
          </motion.div>
          <button
            type="button"
            onClick={onSeeAll}
            className="cta-fill cta-fill--dark group inline-flex w-fit items-center gap-3 rounded-[3px] bg-[#2F2C29] px-6 py-3.5 text-[14px] font-medium text-[#F6F5F1]"
          >
            <span>View all videos</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
          </button>
        </div>

        {feed.error ? (
          <p role="status" className="border border-[#2F2C29]/10 bg-white p-5 text-[14px] text-[#6E6961]">
            {feed.error}
          </p>
        ) : feed.loading ? (
          <p role="status" className="border border-[#2F2C29]/10 bg-white p-5 text-[14px] text-[#6E6961]">
            Loading the latest studio videos…
          </p>
        ) : videos.length ? (
          <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-7">
            {videos.map((video, index) => (
              <motion.button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.08, ease: framerEase }}
                className="group w-full max-w-[280px] overflow-hidden rounded-[3px] border border-[#2F2C29]/10 bg-white text-left shadow-[0_12px_30px_-18px_rgba(47,44,41,0.2)]"
              >
                <div className="relative aspect-[9/16] overflow-hidden bg-[#2F2C29]">
                  <img
                    src={getVideoPoster(video)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-[#1E1C19]/15 transition-colors group-hover:bg-[#1E1C19]/35">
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
                  <h3 className="text-[17px] font-medium leading-snug">{video.title}</h3>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <p className="border border-[#2F2C29]/10 bg-white p-5 text-[14px] text-[#6E6961]">
            No recent videos are available yet.
          </p>
        )}
      </div>
      {activeVideo && (
        <VideoPlayerModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </section>
  );
}
