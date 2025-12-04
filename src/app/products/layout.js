// app/productLayout.jsx
"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProductLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header />

      {/* Main Product Content */}
      <main className="flex-1 bg-gray-50 py-10 px-4 md:px-10">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
