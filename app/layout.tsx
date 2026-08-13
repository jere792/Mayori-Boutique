import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Quicksand } from "next/font/google";
import Header from "./layout/header/Header";
import Main from "./layout/main/Main";
import Footer from "./layout/footer/Footer";
import WhatsAppButton from "./components/whatsappButton/WhatsAppButton";
import "./globals.scss";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mayori Boutique",
  description:
    "Boutique kawaii con productos únicos: ropa, accesorios y más con un toque adorable.",
  icons: {
    icon:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786656403/logotipo-mayuri_r6wzbd.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${quicksand.variable}`}
    >
      <body>
        <Header />
        <Main>{children}</Main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}