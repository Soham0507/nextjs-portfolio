import { Outfit, Ovo} from "next/font/google";
import Head from "next/head";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"], weight:["400", "500", "600", "700"]
});

const ovo = Ovo({
  subsets: ["latin"], weight:["400"]
});

export const metadata = {
  title: "Portfolio - Soham",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <>
      <Head>
        <link rel="icon" href="self-1.png" />
      </Head>
      <html lang="en" className="scroll-smooth">
        <body
          className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white`}
        >
          {children}
        </body>
      </html>
    </>
  );
}
