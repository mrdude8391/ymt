import React from "react";
import Image from "next/image";

interface PhotoProps {
  src: string;
  alt?: string;
  key?: string;
}
const Photo = ({ src, alt = "", key = "" }: PhotoProps) => {
  return (
    <div>
      <Image
        src={src}
        alt={alt}
        width={0}
        height={0}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="h-[50vh] w-auto object-cover"
      />
    </div>
  );
};

export default Photo;
