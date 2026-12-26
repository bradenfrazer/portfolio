export type ButtonData = {
  label: string;
  url: string;
  variant?: "primary" | "secondary";
};

export type ProjectData = {
  title: string;
  description: string;
  imageUrl: string;
  imageAvifUrl?: string;
  imageAlt?: string;
  status?: string;
  stack?: string[];
  urls?: ButtonData[];
};
