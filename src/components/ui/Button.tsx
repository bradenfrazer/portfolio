import { cx, type VariantProps } from "class-variance-authority";
import { buttonVariants } from "./buttonVariants";

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  className?: string;
  href: string;
  openExternal?: boolean;
  children: React.ReactNode;
}

export const Button = (props: ButtonProps) => {
  const { className, href, openExternal, children, variant } = props;
  return (
    <a
      className={cx(buttonVariants({ variant }), className)}
      href={href}
      target={openExternal ? "_blank" : undefined}
      rel={openExternal ? "noopener noreferrer" : undefined}
    >
      {children}
      {openExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
};
