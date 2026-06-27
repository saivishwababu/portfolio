import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sai Vishwa Babu | AI/ML Engineer & Researcher",
  description: "Professional portfolio of Sai Vishwa Babu, M.Sc. Data Science and Artificial Intelligence student at Saarland University, Germany. Showcasing work in Computer Vision, LLM/RAG, and deep learning.",
  keywords: ["Sai Vishwa Babu", "Data Science", "Artificial Intelligence", "Saarland University", "Germany", "Computer Vision", "LLM", "RAG", "Deep Learning", "Machine Learning Intern", "OCR"],
  authors: [{ name: "Sai Vishwa Babu" }],
  creator: "Sai Vishwa Babu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#030712] text-gray-100 antialiased flex flex-col">
        {children}
      </body>
    </html>
  );
}
