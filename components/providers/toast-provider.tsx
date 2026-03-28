"use client";

import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { CheckCircle2 } from "lucide-react";

type ToastContextValue = {
  notify: (message: string) => void;
};

const ToastContext = React.createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [message, setMessage] = React.useState("");

  const notify = React.useCallback((nextMessage: string) => {
    setMessage(nextMessage);
    setOpen(false);
    window.setTimeout(() => setOpen(true), 40);
  }, []);

  return (
    <ToastContext.Provider value={{ notify }}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}
        <ToastPrimitive.Root
          open={open}
          onOpenChange={setOpen}
          duration={2200}
          className="fixed bottom-6 right-6 z-[100] flex w-[360px] items-center gap-3 rounded-2xl border border-emerald-100 bg-white p-4 shadow-2xl"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <ToastPrimitive.Description className="text-sm font-medium text-slate-700">
            {message}
          </ToastPrimitive.Description>
        </ToastPrimitive.Root>
        <ToastPrimitive.Viewport className="fixed bottom-0 right-0 z-[100] m-0 flex max-w-[100vw] list-none flex-col gap-2 p-6 outline-none" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
