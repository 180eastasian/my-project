import "./globals.css";

export const metadata = {
  title: "Fridge Tracker",
  description: "Track what's in your fridge before it expires",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
