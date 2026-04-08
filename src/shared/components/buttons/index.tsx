import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  children?: ReactNode;
}

export default function Button(props: ButtonProps) {
  const { label, children, className = "", ...restProps } = props;

  return (
    <button className={`app-button ${className}`} {...restProps}>
      {label ?? children}
    </button>
  );
}