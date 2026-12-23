import { ComponentProps } from "react";
import NextImage from "next/image";
import path from "path";
import sharp from "sharp";

// Reads the real dimensions of a local screenshot so it is never stretched and
// the page does not shift while it loads.
async function getLocalSize(src: string) {
  if (!src.startsWith("/")) return null;
  try {
    const { width, height } = await sharp(
      path.join(process.cwd(), "public", decodeURIComponent(src))
    ).metadata();
    return width && height ? { width, height } : null;
  } catch {
    return null;
  }
}

export default async function Image({
  src,
  alt = "",
  width,
  height,
  ...props
}: ComponentProps<"img">) {
  if (!src) return null;
  const size = await getLocalSize(src);
  const image = (
    <NextImage
      {...props}
      src={src}
      alt={alt}
      width={Number(width) || size?.width || 900}
      height={Number(height) || size?.height || 350}
      sizes="(max-width: 1024px) 90vw, 900px"
      quality={90}
      style={{ height: "auto" }}
    />
  );
  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      title="Open full-size image"
      className="block w-fit"
    >
      {image}
    </a>
  );
}
