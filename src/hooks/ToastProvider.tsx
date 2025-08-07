import type { ReactNode } from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import React, { createContext, useState } from "react";

type ToastType = "success" | "error" | "warning";

interface ToastContextType {
  showToast: (title: string, description?: string, type?: ToastType) => void;
}

// กำหนด default value เป็น undefined เพื่อให้ TypeScript รู้ว่าต้องเช็คก่อนใช้
export const ToastContext = createContext<ToastContextType | undefined>(
  undefined
);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [toastTitle, setToastTitle] = useState("");
  const [toastDescription, setToastDescription] = useState("");
  const [toastType, setToastType] = useState<ToastType>("success");

  const showToast = (
    title: string,
    description = "",
    type: ToastType = "success"
  ) => {
    setToastTitle(title);
    setToastDescription(description);
    setToastType(type);
    setOpen(true);
  };

  const bgColorClass = {
    success: "bg-green-600",
    error: "bg-red-600",
    warning: "bg-yellow-600",
  }[toastType];

  return (
    <ToastContext.Provider value={{ showToast }}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}

        <ToastPrimitive.Root
          open={open}
          onOpenChange={setOpen}
          duration={3000}
          className={`
            ${bgColorClass} text-white rounded p-4 shadow-lg
            data-[state=open]:animate-fade-in-ease
            data-[state=closed]:animate-fade-out-ease
          `}
        >
          <ToastPrimitive.Title className="font-bold">
            {toastTitle}
          </ToastPrimitive.Title>
          {toastDescription && (
            <ToastPrimitive.Description>
              {toastDescription}
            </ToastPrimitive.Description>
          )}
          <ToastPrimitive.Action asChild altText="Close">
            <button className="ml-4 underline">Close</button>
          </ToastPrimitive.Action>
        </ToastPrimitive.Root>

        <ToastPrimitive.Viewport className="fixed bottom-0 right-0 p-4 space-y-2 w-[320px] max-w-full z-[9999]" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
};
