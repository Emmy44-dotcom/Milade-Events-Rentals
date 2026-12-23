import "./globals.css";

export const metadata = {
  title: "Milade Rentals | Event Rentals & Decorations",
  description:
    "Book quality canopies, chairs, tables, event decorations and party packages with Milade Rentals.",
  applicationName: "Milade Rentals",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#17251f",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
