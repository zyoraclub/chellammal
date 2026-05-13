import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Chellammal Matric Higher Secondary School | Tirumalaiyanpatti, Manapparai",
    template: "%s | Chellammal Matric Hr. Sec. School",
  },
  description:
    "Chellammal Matric Higher Secondary School, Tirumalaiyanpatti, Manapparai — quality education with strong values, discipline and excellence. Today's Reader… Tomorrow's Leader.",
  keywords: [
    "Chellammal School",
    "Chellammal Matric Higher Secondary School",
    "Tirumalaiyanpatti School",
    "Manapparai School",
    "Higher Secondary School Trichy",
    "Matric school Tamil Nadu",
  ],
  icons: { icon: "/logo.avif", apple: "/logo.avif" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-white text-ink-900"
        suppressHydrationWarning
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
