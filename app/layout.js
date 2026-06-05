import Footer from "./component/footer/FooterSec";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
import "./css/globals.css";
import { Inter } from "next/font/google";
import "@fortawesome/fontawesome-svg-core/styles.css"; // Import Font Awesome CSS
import { config } from "@fortawesome/fontawesome-svg-core";
import BootstrapClient from "./component/common/BootstrapClient";
import HeaderApp from "./component/common/header/HeaderApp";
import { register } from "swiper/element/bundle";

register();

config.autoAddCss = false;
// Configure DM Sans font
const inter = Inter({
  subsets: ["latin"],
  weights: [400, 500, 600, 700], // Common weights: regular, medium, semi-bold, bold
  variable: "--font-inter", // Optional: CSS variable for custom usage
});

// Metadata for the app
export const metadata = {
  title: "G2 Realty | Service with Integrity",
  description:
    "At G2 REALTY, we provide comprehensive real estate services tailored to your unique needs. Whether you're buying your first home, investing, or managing assets, we guide you every step.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
          integrity="sha512-c42qTSw/wPZ3/5LBzD+Bw5f7bSF2oxou6wEb+I/lqeaKV5FDIfMvvRp772y4jcJLKuGUOpbJMdg/BTl50fJYAw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={inter.className}>
        <BootstrapClient />
        <HeaderApp />
        <main>{children}</main>
        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
}
