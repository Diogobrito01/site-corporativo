import type { Metadata } from "next";
import "./globals.css";
import { AppThemeProvider } from "./(theme)/ThemeProvider";
import { Header } from "./(components)/Header";
import { Footer } from "./(components)/Footer";
import { CookieBanner } from "./(components)/CookieBanner";
import Box from "@mui/material/Box";

export const metadata: Metadata = {
  title: {
    default: "Advocacia | Site Institucional",
    template: "%s | Advocacia",
  },
  description:
    "Site institucional de advocacia com foco em atuação especializada, ética e excelência.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning={true}>
        <AppThemeProvider>
          <Header />
          <Box component="main">{children}</Box>
          <CookieBanner />
          <Footer />
        </AppThemeProvider>
      </body>
    </html>
  );
}
