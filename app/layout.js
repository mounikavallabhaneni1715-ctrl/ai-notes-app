import "./globals.css";

export const metadata = {
  title: "AI Notes App",
  description: "Simple Notes App"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
