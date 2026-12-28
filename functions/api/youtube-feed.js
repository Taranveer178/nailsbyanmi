const CHANNEL_URL_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
]);

function getChannelPath(channelUrl) {
  let url;
  try {
    url = new URL(channelUrl);
  } catch {
    return null;
  }

  if (
    url.protocol !== "https:" ||
    !CHANNEL_URL_HOSTS.has(url.hostname.toLowerCase()) ||
    url.username ||
    url.password
  ) {
    return null;
  }

  const path = url.pathname.replace(/\/+$/, "");
  const channelId = path.match(
    /^\/channel\/(UC[\w-]{22})(?:\/(?:videos|featured|shorts))?$/
  )?.[1];
  if (channelId) return { channelId, path };
  if (/^\/@[^/]+(?:\/(?:videos|featured|shorts))?$/.test(path)) {
    return { path };
  }
  if (/^\/(?:c|user)\/[^/]+(?:\/(?:videos|featured|shorts))?$/.test(path)) {
    return { path };
  }
  return null;
}

async function resolveChannelId(channel, fetcher) {
  if (channel.channelId) return channel.channelId;

  const response = await fetcher(`https://www.youtube.com${channel.path}`, {
    headers: { Accept: "text/html" },
    redirect: "follow",
    cf: { cacheTtl: 3600, cacheEverything: true },
  });
  if (!response.ok) {
    throw new Error(`Could not resolve the YouTube channel (${response.status}).`);
  }

  const html = await response.text();
  const redirectedPath = new URL(response.url).pathname;
  const channelId =
    redirectedPath.match(/^\/channel\/(UC[\w-]{22})/)?.[1] ||
    html.match(/"(?:channelId|externalId|browseId)"\s*:\s*"(UC[\w-]{22})"/)?.[1] ||
    html.match(/itemprop=["']channelId["'][^>]*content=["'](UC[\w-]{22})["']/i)?.[1] ||
    html.match(/content=["'](UC[\w-]{22})["'][^>]*itemprop=["']channelId["']/i)?.[1];

  if (!channelId) {
    throw new Error("YouTube did not provide a channel ID for that account link.");
  }
  return channelId;
}

function decodeXml(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16))
    );
}

function getTagValue(xml, tagName) {
  const match = xml.match(
    new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)</${tagName}>`, "i")
  );
  return match ? decodeXml(match[1].trim()) : "";
}

function parseFeed(xml) {
  return [...xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)]
    .map(([, entry]) => {
      const id = getTagValue(entry, "yt:videoId");
      const title = getTagValue(entry, "title");
      const publishedAt = getTagValue(entry, "published");
      const publishedDate = publishedAt ? new Date(publishedAt) : null;
      const displayDate =
        publishedDate && !Number.isNaN(publishedDate.valueOf())
          ? publishedDate.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })
          : "";
      if (!id || !title) return null;
      return {
        id,
        title,
        videoUrl: `https://www.youtube.com/watch?v=${id}`,
        image: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        poster: "",
        tag: "YouTube",
        meta: displayDate,
        publishedAt,
      };
    })
    .filter(Boolean);
}

export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const channel = getChannelPath(url.searchParams.get("channelUrl") || "");
  if (!channel) {
    return Response.json(
      { error: "Enter a valid YouTube channel link." },
      { status: 400 }
    );
  }

  try {
    const channelId = await resolveChannelId(channel, fetch);
    const feedResponse = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
      {
        headers: { Accept: "application/atom+xml, application/xml, text/xml" },
        cf: { cacheTtl: 900, cacheEverything: true },
      }
    );
    if (!feedResponse.ok) {
      throw new Error(`YouTube feed request failed (${feedResponse.status}).`);
    }

    return Response.json(
      { videos: parseFeed(await feedResponse.text()) },
      { headers: { "Cache-Control": "public, max-age=300, s-maxage=900" } }
    );
  } catch (error) {
    console.error("Could not load the YouTube channel feed.", error);
    return Response.json(
      { error: "Could not load videos from YouTube. Please try again later." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
}
