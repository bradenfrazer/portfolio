import type { InputHTMLAttributes } from "react";
import { cx } from "class-variance-authority";
import { fieldClasses } from "./fieldClasses";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = ({ className, ...props }: InputProps) => {
  return <input {...props} className={cx(fieldClasses, className)} />;
};
