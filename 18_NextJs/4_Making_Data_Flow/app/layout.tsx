import "./globals.css";
import NavBar from "@/components/NavBar";
import { Roboto } from "next/font/google";


const roboto = Roboto({
  subsets:['latin'],
})
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <NavBar/>
        {children}
      </body>
    </html>
  );
}

/*  
CHALLENGE - Font Optimisation (Roboto)  
- Import Google Font's "Roboto" using Next’s built-in font system  
- Apply it to the entire app via `layout.tsx`  

DOCS:
- https://nextjs.org/docs/app/getting-started/fonts#google-fonts  
*/