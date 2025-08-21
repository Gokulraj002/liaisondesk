// src/app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import "animate.css";

import Header from "./Component/Header/Header";
import Footer from "./Component/Header/Footer";
import BootstrapClientLoader from "./Component/BootstrapClientLoader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Liaisondesk",
  description: "Online documentation service platform for properties.",
  icons: {
    icon: "/favicon.ico.jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <BootstrapClientLoader />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
