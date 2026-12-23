import { SITE_URL, THEME_COLOR } from "../src/config/site";
import "./globals.css";

export const viewport = {
  themeColor: THEME_COLOR,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ion Exchange Resin Manufacturers in India | Toyota Chemicals",
  description:
    "Leading ion exchange resin manufacturers in India since 1972 — cation, anion, mixed bed & softener resins from our ISO-certified Vapi plant. Get TDS & a quote.",
  applicationName: "Toyota Chemical Industries",
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
