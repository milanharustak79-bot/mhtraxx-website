export const metadata = {
  title: "MHTraxx – Transport & Logistics",
  description: "Expresní doprava do 3,5 t po celé EU – MHTraxx",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs">
      <body className="bg-[#E6E9EC] text-[#1A3C6C]">
        {children}
      </body>
    </html>
  );
}
