import type { LabelHTMLAttributes } from "react";
import { cx } from "class-variance-authority";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export const Label = ({ className, children, ...props }: LabelProps) => {
  return (
    <label
      className={cx("text-sm font-bold text-gray-950", className)}
      {...props}
    >
      {children}
    </label>
  );
};
