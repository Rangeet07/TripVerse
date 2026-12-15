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
  metadataBase: new URL('https://hill-tourism-slg.vercel.app/'),

  title: {
    default: 'Hill Tourism | Tours, Bus Tickets & Travel Services',
    template: '%s | Hill Tourism',
  },

  description:
    'Explore tour packages, bus tickets, hotel bookings and travel services from Siliguri with Hill Tourism.',

  applicationName: 'Hill Tourism',

  openGraph: {
    type: 'website',
    siteName: 'Hill Tourism',
    title: 'Hill Tourism | Travel Services from Siliguri',
    description:
      'Discover tours, destinations and bus ticket options from Siliguri.',
    url: '/',
    images: ['/images/hill-tourism-og.jpg'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} ${geistMono.variable} `}>
      <body>{children}</body>
    </html>
  );
}
