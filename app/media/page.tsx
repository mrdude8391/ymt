import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { VIDEOS } from "@/content/videos";
import { GALLERY_SEP_2026 } from "@/content/gallery";
import Photo from "./_components/Photo";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Photos and videos of YMT Lion Dance performances.",
};

const MediaPage = () => {
  return (
    
      <FadeIn className="max-container padding-container flex flex-col gap-16 mt-10 mb-32"
      >
        <h1 className="bold-32 text-gold-100">Media</h1>
        <section className="flexCenter flex-col gap-10 mb-10">
          {/* 2026 Photos */}
          <div className="w-full">
            <h2 className="text-gold-100">2026 Photos</h2>
            <ul className="flex flex-wrap gap-4 justify-center">
              {GALLERY_SEP_2026.map((photo) => (
                <li key={photo.src}>
                  <Photo src={photo.src} alt={photo.alt} />
                </li>
              ))}
            </ul>
          </div>
          <ul className="max-container padding-container flex flex-col gap-16 my-10 ">
            {VIDEOS.map((video) => (
              <li key={video.title}>
                <YouTubeEmbed title={video.title} src={video.src} />
              </li>
            ))}
          </ul>
        </section>
      </FadeIn>

  );
};

export default MediaPage;
