"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: { background: "#0f172a", color: "#f8fafc", fontSize: "14px" },
        }}
      />
    </SessionProvider>
  );
}
