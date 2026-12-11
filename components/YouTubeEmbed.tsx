import type { Video } from "@/content/videos";

// A titled, responsive YouTube player. Renders a <div>, so wrap it in an <li>
// yourself when it is part of a list.
const YouTubeEmbed = ({ title, src }: Video) => {
  return (
    <div className="mb-14 max-w-[854px]">
      <h3 className="mb-10 text-gold-100">{title}</h3>
      <div className="w-full max-w-[854px] max-h-[480px] mx-auto aspect-video">
        <iframe
          src={src}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default YouTubeEmbed;
