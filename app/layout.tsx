import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { HideOnAdmin } from "@/components/hideOnAdmin";
import { ClerkProvider} from "@clerk/nextjs"
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "30º Grupo Escoteiro Mathias de Albuquerque",
  description: "Grupo escoteiro voluntário em Pernambuco, filiado à União dos Escoteiros do Brasil. Sempre Alerta desde 2005.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-br"
      className={`${geistSans.variable} ${geistMono.variable} antialiased m-0 p-0`}
    >
      <body className="min-h-screen w-full flex flex-col justify-between bg-black-2 text-white">
        <ClerkProvider>
          <HideOnAdmin>
            <Header style="new" scrollBehavior="classic" />
          </HideOnAdmin>
          <div>{children}</div>
          <HideOnAdmin>
            <Footer />
          </HideOnAdmin>
        </ClerkProvider>
      </body>
    </html>
  );
}