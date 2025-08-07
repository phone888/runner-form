import { useState } from "react";
import { Input } from "./input";
import { FaEyeSlash } from "react-icons/fa";
import { AiOutlineEye } from "react-icons/ai";

interface TogglePasswordProps extends React.ComponentPropsWithRef<"input"> {
  className?: string;
}

export function TogglePassword({
  className = "",
  ...props
}: TogglePasswordProps) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <Input
        type={show ? "text" : "password"}
        className={className + " pr-10"}
        {...props}
      />
      <span
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xl text-green-500"
        onClick={() => setShow((s) => !s)}
        tabIndex={0}
        role="button"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <FaEyeSlash /> : <AiOutlineEye />}
      </span>
    </div>
  );
}
