import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FIREOPS | Fire Safety Operations",
  description: "Fire equipment inspections, asset records and corrective actions for service contractors.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
