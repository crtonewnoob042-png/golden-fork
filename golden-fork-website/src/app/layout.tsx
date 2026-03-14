import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Golden Fork | Authentic Pakistani Cuisine",
  description: "Experience the rich flavors of Pakistan at Golden Fork. Authentic Pakistani cuisine with traditional recipes, aromatic spices, and warm hospitality. Karachi's finest dining destination.",
  keywords: ["Pakistani Restaurant", "Golden Fork", "Biryani", "Karahi", "BBQ", "Kebabs", "Karachi", "Halal Food"],
  authors: [{ name: "Golden Fork Restaurant" }],
  icons: {
    icon: "/golden-fork-logo.png",
  },
  openGraph: {
    title: "Golden Fork | Authentic Pakistani Cuisine",
    description: "Experience the rich flavors of Pakistan at Golden Fork. Authentic Pakistani cuisine with traditional recipes.",
    url: "https://goldenfork.com",
    siteName: "Golden Fork",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${poppins.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
