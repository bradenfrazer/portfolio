import type { TextareaHTMLAttributes } from "react";
import { cx } from "class-variance-authority";
import { fieldClasses } from "./fieldClasses";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = ({ className, ...props }: TextareaProps) => {
  return <textarea {...props} className={cx(fieldClasses, className)} />;
};
