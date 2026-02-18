import "./globals.css";

export const metadata = {
  title: "Absensi Seleksi",
  description: "Manage selection attendance",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
