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
  title: {
    default: "HillTourism | Tours, Travel & Bus Tickets",
    template: "%s | HillTourism",
  },
  description:
    "Explore tour packages, destinations, hotel bookings and bus ticket enquiries from Siliguri with TravelGo.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} `}>
      <body>{children}</body>
    </html>
  );
}
