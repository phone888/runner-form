import type { FC, ReactNode, HTMLAttributes, TdHTMLAttributes } from "react";
import clsx from "clsx";

interface TableProps extends HTMLAttributes<HTMLTableElement> {
  children: ReactNode;
  className?: string;
}

export const Table: FC<TableProps> = ({ children, className, ...props }) => {
  return (
    <table
      className={clsx(
        "min-w-full border-collapse border border-gray-300",
        className
      )}
      {...props}
    >
      {children}
    </table>
  );
};

interface TableHeadProps extends HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode;
  className?: string;
}

export const TableHead: FC<TableHeadProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <thead className={clsx("bg-gray-100", className)} {...props}>
      {children}
    </thead>
  );
};

interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode;
  className?: string;
}

export const TableBody: FC<TableBodyProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <tbody className={className} {...props}>
      {children}
    </tbody>
  );
};

interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  children: ReactNode;
  className?: string;
}

export const TableRow: FC<TableRowProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <tr
      className={clsx("even:bg-gray-50 hover:bg-gray-100", className)}
      {...props}
    >
      {children}
    </tr>
  );
};

interface TableHeaderCellProps extends HTMLAttributes<HTMLTableCellElement> {
  children: ReactNode;
  className?: string;
}

export const TableHeaderCell: FC<TableHeaderCellProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <th
      className={clsx(
        "border border-gray-300 px-4 py-2 text-left font-semibold text-gray-700",
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
};

interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  children: ReactNode;
  className?: string;
}

export const TableCell: FC<TableCellProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <td
      className={clsx("border border-gray-300 px-4 py-2", className)}
      {...props} // colSpan และ attribute td อื่น ๆ จะถูกส่งไปที่ <td> ได้
    >
      {children}
    </td>
  );
};
