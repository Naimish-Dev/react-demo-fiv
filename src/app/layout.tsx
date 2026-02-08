import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreelanceHub — Your On-Demand Freelancer Agency",
  description:
    "We unite top freelancers under one roof — flexible, fast, escrow-protected. Hire verified freelancers or join as one today.",
  keywords: [
    "freelancer",
    "agency",
    "escrow",
    "web development",
    "design",
    "marketing",
    "content automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
