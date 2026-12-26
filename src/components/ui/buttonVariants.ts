import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "relative inline-flex items-center gap-2 rounded-full border-4 border-gray-950 px-4 py-2 text-sm font-bold text-gray-950 no-underline shadow transition duration-100 hover:translate-x-1 hover:translate-y-1 hover:opacity-100 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950 motion-reduce:transition-none sm:text-base",
  ],
  {
    variants: {
      variant: {
        primary: "bg-yellow",
        secondary: "bg-white",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);
