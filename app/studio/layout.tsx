import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Krishna Mistari | Websites and posters",
  description: "Modern websites and social media posters for local businesses.",
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}