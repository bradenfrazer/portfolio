import type { ImgHTMLAttributes } from "react";
import { cx } from "class-variance-authority";

type PictureProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "fetchPriority"
> & {
  src: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  alt: string;
  sizes?: string;
  fetchPriority?: "high" | "low" | "auto";
};

export const Picture = (props: PictureProps) => {
  const {
    src,
    avifSrcSet,
    webpSrcSet,
    alt,
    sizes,
    className,
    loading = "lazy",
    decoding = "async",
    fetchPriority,
    ...rest
  } = props;

  return (
    <picture className="contents">
      {avifSrcSet && (
        <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      )}
      {webpSrcSet && (
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        className={cx(className)}
        {...(fetchPriority ? { fetchpriority: fetchPriority } : {})}
        {...rest}
      />
    </picture>
  );
};
