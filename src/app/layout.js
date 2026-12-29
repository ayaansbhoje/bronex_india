import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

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
      <body className="site-body [&:has(.application-dialog[open])]:overflow-hidden">
        <a className="
          skip fixed z-10 top-3 left-3 py-2.5 px-3.5 bg-[color:var(--white)] text-ink [transform:translateY(-150%)]
          focus:transform-none [&:not(:focus)]:[clip-path:inset(50%)]
        " href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
