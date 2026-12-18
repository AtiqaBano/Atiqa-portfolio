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

export const metadata = {
  title: "Atiqa Bano | Full Stack Developer",
  description:
    "Full Stack Developer specializing in MERN Stack, Next.js, React.js, Node.js, and scalable web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#171426] text-[#F8F3FC] font-sans selection:bg-[#C092E2] selection:text-[#171426]">
        {children}
      </body>
    </html>
  );
}
