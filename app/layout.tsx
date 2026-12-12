import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marimat3d.vercel.app"),
  title: "Marimat Personalizados 3D | Brindes corporativos de fim de ano",
  description:
    "Chaveiros, suportes de celular e miniaturas impressos em 3D com a marca da sua empresa. Brindes de fim de ano para clientes e equipe, feitos em Embu das Artes.",
  icons: { icon: "/img/logo-mark.png" },
  openGraph: {
    title: "Marimat Personalizados 3D",
    description: "Brindes corporativos impressos em 3D, com o logo da sua empresa.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Marimat Personalizados 3D" }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
