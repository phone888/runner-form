import type { LabelHTMLAttributes, FC } from "react";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export const Label: FC<LabelProps> = ({
  children,
  className = "",
  ...props
}) => (
  <label className={`text-gray-700 font-medium ${className}`} {...props}>
    {children}
  </label>
);
