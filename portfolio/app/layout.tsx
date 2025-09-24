import type { Metadata } from "next";
import { Geist, Geist_Mono,Poppins,Roboto_Slab,Figtree} from "next/font/google";
import "./globals.css";


const figtree = Figtree({
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sam Ayo",
  description: "Machine Learning & AI engineer with full stack Software Engineering experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${figtree.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
