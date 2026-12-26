import type { ImgHTMLAttributes } from "react";
import { cx } from "class-variance-authority";

type PictureProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "fetchPriority"
> & {
  src: string;
  avifSrc?: string;
  alt: string;
  fetchPriority?: "high" | "low" | "auto";
};

export const Picture = (props: PictureProps) => {
  const {
    src,
    avifSrc,
    alt,
    className,
    loading = "lazy",
    decoding = "async",
    fetchPriority,
    ...rest
  } = props;

  return (
    <picture className="contents">
      {avifSrc && <source type="image/avif" srcSet={avifSrc} />}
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
