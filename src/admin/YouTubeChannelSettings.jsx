import { useState } from "react";
import { Check, Video } from "lucide-react";
import { isYouTubeChannelUrl } from "./videoUtils";

const fieldClass =
  "w-full rounded-[2px] border border-[#2F2C29]/15 bg-[#F6F5F1] px-4 py-3 text-[14px] text-[#2F2C29] placeholder-[#8C8275] focus:border-[#8A755F] focus:outline-none";

export default function YouTubeChannelSettings({ channelUrl, onSave }) {
  const [value, setValue] = useState(channelUrl);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedValue = value.trim();
    if (trimmedValue && !isYouTubeChannelUrl(trimmedValue)) {
      setError("Enter a YouTube channel link, such as youtube.com/@yourchannel.");
      setSaved(false);
      return;
    }

    setError("");
    setSaved(false);
    if (await onSave(trimmedValue)) {
      setSaved(true);
    } else {
      setError("Cloud save failed. Please check the admin sync status and try again.");
    }
  };

  return (
    <section className="max-w-[760px] rounded-[3px] border border-[#2F2C29]/12 bg-white p-5 shadow-[0_12px_30px_-18px_rgba(47,44,41,0.12)] sm:p-7">
      <div className="mb-6 flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[3px] bg-[#DFD6C7]/65 text-[#8A755F]">
          <Video className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-[20px] font-medium text-[#2F2C29]">
            YouTube channel feed
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-[#6E6961]">
            Add your channel link once. The 3 newest uploads appear on the
            homepage, and the recent feed appears on the Videos page.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="youtube-channel-url"
            className="mb-1.5 block text-[12px] font-medium text-[#2F2C29]"
          >
            YouTube channel link
          </label>
          <input
            id="youtube-channel-url"
            type="url"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setSaved(false);
              setError("");
            }}
            placeholder="https://www.youtube.com/@yourchannel"
            className={fieldClass}
          />
          <p className="mt-1.5 text-[11.5px] text-[#6E6961]">
            Channel links using @handle, /channel/, /c/, or /user/ are supported.
            Leave blank to disconnect the feed.
          </p>
        </div>
        {error && (
          <p role="alert" className="text-[13px] text-red-700">{error}</p>
        )}
        {saved && (
          <p role="status" className="text-[13px] text-emerald-800">
            YouTube channel settings saved.
          </p>
        )}
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-[3px] bg-[#2F2C29] px-5 py-3 text-[13.5px] font-medium text-[#F6F5F1] transition-colors hover:bg-[#8A755F]"
        >
          <Check className="h-4 w-4" />
          Save channel
        </button>
      </form>
    </section>
  );
}
