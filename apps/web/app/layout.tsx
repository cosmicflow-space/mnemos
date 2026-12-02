import type { Metadata } from "next";
import "./globals.css";

// No-FOUC theme bootstrap. Static, developer-authored, zero user input — the
// standard Next.js pattern for applying the persisted theme before first paint.
// Defaults to light (Zen-Light) when no choice is stored; dark is opt-in.
const themeInit = `(function(){try{var t=localStorage.getItem('mnemos.theme');var d=document.documentElement;if(t==='dark'){d.classList.add('dark');d.classList.remove('light');}else{d.classList.add('light');d.classList.remove('dark');}}catch(e){document.documentElement.classList.add('light');}})();`;

export const metadata: Metadata = {
  title: "Mnemos — Personal RAG",
  description: "Find anything in your files and chat with them, from your desk or your phone. Runs on your own computer, private by default.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/logo.svg", type: "image/svg+xml" },
  },
  openGraph: {
    title: "Mnemos — Personal RAG",
    description: "Find anything in your files and chat with them, from your desk or your phone. Runs on your own computer, private by default.",
    images: ["/logo.svg"],
  },
  twitter: {
    card: "summary",
    title: "Mnemos — Personal RAG",
    description: "Find anything in your files and chat with them, from your desk or your phone. Runs on your own computer, private by default.",
    images: ["/logo.svg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-screen bg-app text-fg antialiased">
        {children}
      </body>
    </html>
  );
}
