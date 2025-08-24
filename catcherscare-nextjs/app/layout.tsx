import "./../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catchers Care Ltd — Providing first class care since 1995",
  description: "CQC‑registered domiciliary and live‑in care across Sussex. Compassionate, reliable support at home.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Catchers Care Ltd",
    description: "Providing first class care since 1995",
    type: "website",
    url: "https://catcherscareltd.co.uk",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
