import type { Metadata } from "next";
import { Inter, League_Gothic } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const leagueGothic = League_Gothic({
  variable: "--font-league-gothic",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Greedy Adventures — Find your kind of adventure",
  description:
    "Skydive around the world. Vetted dropzones, the price you see, and a free weather reschedule.",
  icons: {
    icon: "/media/brand-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${leagueGothic.variable} light`}
      style={{ colorScheme: "light" }}
    >
      <body>{children}</body>
    </html>
  );
}
