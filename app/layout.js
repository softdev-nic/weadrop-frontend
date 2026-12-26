import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeSync from "./components/ThemeSync";
import {Metadata} from "next"
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://weadrop.cv"),

  title: {
    default: "WeaDrop | Be weather ready with WeaDrop",
    template: "%s | WeaDrop",
  },

  description:
    "WeaDrop helps businesses discover suppliers for their seasonal needs.",

  applicationName: "WeaDrop",

  alternates: {
    canonical: "/",
  },
    icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    url: "https://weadrop.cv",
    siteName: "WeaDrop",
    title: "WeaDrop | Business Ordering Platform",
    description:
      "Discover suppliers, place orders and coordinate deliveries with WeaDrop.",
  },
}
   
   


 

 
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeSync />
        {children}
      </body>
    </html>
  );
}
