import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Owais | Web Developer & Digital Creative",
  description:
    "Thoughtful, modern websites for businesses ready to make an impression. Explore selected web projects by Owais.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
