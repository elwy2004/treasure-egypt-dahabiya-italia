import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const title = "Egitto in dahabiya · Luxor, Assuan e Il Cairo in 8 giorni | Treasure Egypt Tours";
const description =
  "Il vostro viaggio in famiglia lungo il Nilo: Karnak, la Valle dei Re, quattro notti in dahabiya a vela da Esna ad Assuan, Philae e le Piramidi di Giza. Programma di Treasure Egypt Tours.";

export const metadata: Metadata = {
  metadataBase: new URL("https://treasure-egypt-dahabiya-italia.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "it_IT",
    type: "website",
    images: [{ url: "/img/hero.jpg", width: 1600, height: 1000, alt: "Dahabiya sul Nilo al tramonto" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/img/hero.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f7f2e9" };

// Printed flyers carry this URL: Spanish browsers go to the Spanish site, other non-Italian ones to English.
const LANG_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{var q=new URLSearchParams(location.search).get('lang');if(q==='it'){try{localStorage.setItem('te-lang','it')}catch(e){}return}var s=null;try{s=localStorage.getItem('te-lang')}catch(e){}if(s==='it')return;var l=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();if(l&&l.indexOf('it')!==0){location.replace(l.indexOf('es')===0?'https://treasure-egypt-dahabiya-espana.vercel.app/':'https://treasure-egypt-dahabiya-usa.vercel.app/')}}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" suppressHydrationWarning className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
