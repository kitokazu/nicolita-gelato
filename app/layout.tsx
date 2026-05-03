import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nicolita ニコリータ — 横浜・港北のジェラート",
  description:
    "Yokohama farm-to-cone gelato, one week at a time. A rotating menu built from neighborhood farms and the produce that doesn't make it to the shelf.",
};

// Runs before paint to avoid FOUC when the user has previously chosen a language.
const langInitScript = `(function(){try{var s=localStorage.getItem('nicolita-lang');if(s==='jp'||s==='en'){document.documentElement.setAttribute('data-lang',s);document.documentElement.setAttribute('lang',s==='jp'?'ja':'en');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" data-lang="jp">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&family=Noto+Sans+JP:wght@300;400;500&family=Noto+Serif+JP:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
