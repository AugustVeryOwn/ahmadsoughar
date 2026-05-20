import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmad Soughar | Commercial Real Estate Consulting",
  description: "Commercial Real Estate Consulting & Investment Advisory in Phoenix, AZ. 7+ years of expertise helping buyers, sellers, investors, and business owners.",
  metadataBase: new URL("https://ahmadsoughar.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
