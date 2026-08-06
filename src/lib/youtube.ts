const YOUTUBE_VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

export const getYouTubeVideoId = (value?: string): string | null => {
  const input = value?.trim();
  if (!input) return null;
  if (YOUTUBE_VIDEO_ID.test(input)) return input;

  try {
    const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
    const hostname = url.hostname.toLowerCase().replace(/^www\./, "");
    let videoId = "";

    if (hostname === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      const parts = url.pathname.split("/").filter(Boolean);
      videoId = url.pathname === "/watch" ? url.searchParams.get("v") || "" : parts[1] || "";
    }

    return YOUTUBE_VIDEO_ID.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
};

export const getYouTubeEmbedUrl = (value?: string): string | null => {
  const videoId = getYouTubeVideoId(value);
  return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
};
