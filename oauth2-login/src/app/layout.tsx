import type { Metadata } from "next";
import "./globals.css";
import MsalProviderWrapper from "@/components/Msal/MsalProviderWrapper";

export const metadata: Metadata = {
  title: "OAuth2",
  description: "OAuth2 Playground App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <MsalProviderWrapper>
        <body>{children}</body>
      </MsalProviderWrapper>
    </html>
  );
}
