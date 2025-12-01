import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./_components/Navbar";
export const metadata: Metadata = {
  title: "Contact Manager Application",
  description: "Simple Contact Manager Application App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gray-200">
          <Navbar />
          <main className="px-4 py-6 max-w-7xl mx-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
