export function getVideoDetails(videoUrl) {
  let url;
  try {
    url = new URL(videoUrl);
  } catch {
    return null;
  }

  if (!["http:", "https:"].includes(url.protocol)) return null;

  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  let youtubeId = "";
  if (host === "youtu.be") {
    youtubeId = url.pathname.split("/").filter(Boolean)[0] || "";
  } else if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
    youtubeId =
      url.searchParams.get("v") ||
      url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1] ||
      "";
  }

  if (/^[\w-]{11}$/.test(youtubeId)) {
    return {
      type: "youtube",
      embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}`,
      thumbnailUrl: `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
    };
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const vimeoId = url.pathname.match(/\/(?:video\/)?(\d+)/)?.[1];
    if (vimeoId) {
      return {
        type: "vimeo",
        embedUrl: `https://player.vimeo.com/video/${vimeoId}`,
        thumbnailUrl: "",
      };
    }
  }

  if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) {
    return { type: "file", embedUrl: url.href, thumbnailUrl: "" };
  }

  return null;
}

export function getVideoPoster(item) {
  if (item.poster) return item.poster;
  if (item.image && item.image !== "/logo.webp") return item.image;
  return getVideoDetails(item.videoUrl)?.thumbnailUrl || "/logo.webp";
}

export function isYouTubeChannelUrl(value) {
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      !["youtube.com", "www.youtube.com", "m.youtube.com"].includes(
        url.hostname.toLowerCase()
      ) ||
      url.username ||
      url.password
    ) {
      return false;
    }
    return (
      /^\/channel\/UC[\w-]{22}\/?$/.test(url.pathname) ||
      /^\/@[^/]+(?:\/(?:videos|featured|shorts))?\/?$/.test(url.pathname) ||
      /^\/(?:c|user)\/[^/]+(?:\/(?:videos|featured|shorts))?\/?$/.test(
        url.pathname
      )
    );
  } catch {
    return false;
  }
}
