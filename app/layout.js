import Preloader from "@/components/ui/preloader";
import { jostMedium, openSans } from "./fonts";
import "./globals.css";
import Providers from "./providers";
import { LanguageProvider } from "./providers/LanguageProvider";

export const metadata = {
  title: "Djantchiemo Kabirou - Software Engineer Personal Portfolio",

   
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${jostMedium.className} ${openSans.variable} over-hiddenn position-relative`}
        style={{
          backgroundImage: "url('/images/slider/body-bg.jpg')",
        }}
      >
        <LanguageProvider>
          <Providers>
            <Preloader />
            {children}
          </Providers>
        </LanguageProvider>
      </body>
    </html>
  );
}
