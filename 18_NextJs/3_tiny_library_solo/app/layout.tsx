import Navbar from "./components/Navbar";
import { Nunito_Sans, Lato } from "next/font/google";
import "./globals.css";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const lato = Lato({
  subsets: ["latin"],
  display: "swap",
  weight: ["700"],
  variable: "--font-heading",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={lato.variable}>
      <body className={`${nunitoSans.className} flex flex-wrap items-start px-6 py-4 text-neutral-900`}>
        <Navbar/>
        {children}
     </body>
   </html>
  );
}