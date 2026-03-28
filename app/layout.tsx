import type { Metadata } from "next";

import "./globals.css";
import { ToastProvider } from "@/components/providers/toast-provider";

export const metadata: Metadata = {
  title: "TrialFlow | Oncology Trial Prescreening Copilot",
  description:
    "Frontend-first MVP for oncology trial coordinators to prescreen metastatic breast cancer patients against active trials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
