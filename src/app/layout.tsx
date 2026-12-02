import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aan tafel. | Recepten & Portiecalculator",
  description:
    "Kies een recept, pas de porties aan en maak eenvoudig een boodschappenlijstje.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
