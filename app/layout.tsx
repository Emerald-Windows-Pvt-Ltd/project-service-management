import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emerald Windows | Service & Warranty Portal",
  description:
    "Raise and track service tickets for your Emerald Windows installations. Fast, transparent, and reliable after-sales support.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect rx='6' width='32' height='32' fill='%23059669'/%3E%3Cpath d='M9 9h5v5H9zM18 9h5v5h-5zM9 18h5v5H9zM18 18h5v5h-5z' fill='white' fill-opacity='0.95' rx='1'/%3E%3C/svg%3E",
  },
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
