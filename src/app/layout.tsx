import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Ibrahim Tayyab | Web Developer",
  description:
    "Explore web projects by Muhammad Ibrahim Tayyab, featuring thoughtful, modern websites for businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
