import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammah Ibrahim Tayyab | Web Developer",
  description:
    "Explore web projects by Muhammah Ibrahim Tayyab, featuring thoughtful, modern websites for businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
