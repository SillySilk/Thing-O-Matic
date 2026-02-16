import type { Metadata } from "next";
import "./globals.css";
import { ProjectConfigProvider } from "@/lib/context/ProjectConfigContext";

export const metadata: Metadata = {
  title: "Video Creator",
  description: "Create videos with composable scenes and live preview",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ProjectConfigProvider>{children}</ProjectConfigProvider>
      </body>
    </html>
  );
}
