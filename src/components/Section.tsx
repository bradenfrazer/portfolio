import { cva, cx, type VariantProps } from "class-variance-authority";
import type { ElementType, ReactNode } from "react";
import { Container } from "./ui/Container";

const sectionClasses = cva(["relative w-full px-5 py-8 md:p-14"], {
  variants: {
    variant: {
      dark: "",
      light: "bg-gray-400 before:bg-gray-400",
      hybrid:
        "bg-[linear-gradient(110deg,var(--tw-gradient-stops))] from-transparent from-65% to-gray-400 to-65% sm:from-50% sm:to-50%",
      mid: "bg-gray-700 before:bg-gray-700",
    },
    slant: {
      true: "skew-y-6",
      false: "",
    },
  },
  defaultVariants: {
    variant: "dark",
    slant: false,
  },
});

interface SectionProps extends VariantProps<typeof sectionClasses> {
  as?: ElementType;
  className?: string;
  title?: string;
  children: ReactNode;
}

export const Section = (props: SectionProps) => {
  const {
    as: Component = "section",
    className,
    title,
    children,
    variant,
    slant,
  } = props;
  const headingId = title
    ? title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    : undefined;

  return (
    <Component
      className={cx(sectionClasses({ variant, slant }), className)}
      {...(headingId ? { "aria-labelledby": headingId } : {})}
    >
      <Container
        className={cx(
          "prose",
          variant !== "light" && "prose-invert",
          slant && "-skew-y-6",
        )}
      >
        {title && (
          <h2 id={headingId} className="m-0 text-3xl md:text-4xl lg:text-5xl">
            {title}
          </h2>
        )}
        <div className="flex w-full flex-col items-center justify-between gap-x-16 md:flex-row [&>*]:flex-1">
          {children}
        </div>
      </Container>
    </Component>
  );
};
