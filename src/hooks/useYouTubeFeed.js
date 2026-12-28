import { useEffect, useState } from "react";

export default function useYouTubeFeed(channelUrl) {
  const [feed, setFeed] = useState({
    channelUrl: "",
    videos: [],
    loading: false,
    error: "",
  });

  useEffect(() => {
    if (!channelUrl) return undefined;

    const controller = new AbortController();

    fetch(`/api/youtube-feed?channelUrl=${encodeURIComponent(channelUrl)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "Could not load YouTube videos.");
        }
        if (!Array.isArray(result.videos)) {
          throw new Error("The YouTube feed returned an invalid response.");
        }
        return result.videos;
      })
      .then((videos) =>
        setFeed({ channelUrl, videos, loading: false, error: "" })
      )
      .catch((error) => {
        if (error.name === "AbortError") return;
        console.error("Could not load the YouTube video feed.", error);
        setFeed({
          channelUrl,
          videos: [],
          loading: false,
          error: "Videos could not be loaded right now. Please try again later.",
        });
      });

    return () => controller.abort();
  }, [channelUrl]);

  if (!channelUrl) {
    return { videos: [], loading: false, error: "" };
  }
  if (feed.channelUrl !== channelUrl) {
    return { videos: [], loading: true, error: "" };
  }
  return feed;
}
