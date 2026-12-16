
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HADIFA | Absensi & Penilaian Mengaji",
  description:
    "Sistem digital untuk absensi siswa, penilaian Ummi, Iqra, dan Tahfidz.",
  applicationName: "HADIFA",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123F35",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
