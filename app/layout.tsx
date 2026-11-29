import type { Metadata } from "next";
import { Unbounded, DM_Sans } from "next/font/google";
import Extras from "./extras";
import "./globals.css";

const display = Unbounded({ subsets: ["latin"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

const title = "Moonbean | The café for night owls";
const description = "Specialty coffee, midnight desserts and long conversations. A demo café concept.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        {children}
        <Extras />
      </body>
    </html>
  );
}