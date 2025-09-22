import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GadgetHub",
  description: "Latest Gadgets, Smart Devices & Electronics",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-200">
        {/* Header */}
        <header className="p-6 bg-gradient-to-r from-black to-blue-900 text-white flex justify-between items-center shadow-lg">
          <h1 className="text-2xl font-bold">🔌 GadgetHub</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-cyan-300">Home</a>
            <a href="/about" className="hover:text-cyan-300">About</a>
            <a href="/contact" className="hover:text-cyan-300">Contact</a>
          </nav>
        </header>

        {/* Main */}
        <main className="p-8">{children}</main>

        {/* Footer */}
        <footer className="p-4 bg-black text-center text-gray-300 mt-8">
          © 2025 GadgetHub | Smart Tech for Smart People
        </footer>
      </body>
    </html>
  );
}
