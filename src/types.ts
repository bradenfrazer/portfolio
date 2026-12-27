export type ButtonData = {
  label: string;
  url: string;
  variant?: "primary" | "secondary";
};

export type ResponsiveImage = {
  src: string;
  avifSrcSet: string;
  webpSrcSet: string;
  sizes: string;
  width: number;
  height: number;
};

export type ProjectData = {
  title: string;
  description: string;
  image: ResponsiveImage;
  imageAlt: string;
  status?: string;
  stack?: string[];
  urls?: ButtonData[];
};
