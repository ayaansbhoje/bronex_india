import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";
import "../../public/bronex-theme.css";

export const metadata = {
  title: "Bronex | Submersible Pumps, Motors & Investment Castings",
  description: "Bronex manufactures submersible pumps, water-filled motors, and precision investment castings for agricultural irrigation, water supply, and industry.",
};

export const viewport = {
  themeColor: "#0a1b2b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
