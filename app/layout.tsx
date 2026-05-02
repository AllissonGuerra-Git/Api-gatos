import "./globals.css";

export const metadata = {
  title: "Api Gatinhos",
  description: "Gerado com Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      {/* Removemos classes extras do body para o CSS global assumir o controle */}
      <body>
        {children}
      </body>
    </html>
  );
}