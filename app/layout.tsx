import type { Metadata } from "next";
import { Exo_2, Montserrat } from "next/font/google";
import "./globals.css";

const exo2 = Exo_2({
  variable: "--next-exo2",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--next-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NewsLetter",
  description: "NewsLetter",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${exo2.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
