import type {
  ReactNode,
  FC,
  FormHTMLAttributes,
  LabelHTMLAttributes,
  HTMLAttributes,
} from "react";

interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  children: ReactNode;
}

export const Form: FC<FormProps> = ({ children, ...props }) => {
  return <form {...props}>{children}</form>;
};

interface FormItemProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const FormItem: FC<FormItemProps> = ({ children, ...props }) => (
  <div className="mb-4" {...props}>
    {children}
  </div>
);

interface FormLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}

export const FormLabel: FC<FormLabelProps> = ({ children, ...props }) => (
  <label className="block mb-2 text-sm font-medium text-gray-900" {...props}>
    {children}
  </label>
);

interface FormControlProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const FormControl: FC<FormControlProps> = ({ children, ...props }) => (
  <div className="mb-2" {...props}>
    {children}
  </div>
);

interface FormDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export const FormDescription: FC<FormDescriptionProps> = ({
  children,
  ...props
}) => (
  <p className="text-sm text-gray-500" {...props}>
    {children}
  </p>
);

interface FormMessageProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
}

export const FormMessage: FC<FormMessageProps> = ({ children, ...props }) => {
  if (!children) return null; // แสดงเฉพาะเมื่อมีข้อความ error
  return (
    <p className="text-sm text-red-500" {...props}>
      {children}
    </p>
  );
};
