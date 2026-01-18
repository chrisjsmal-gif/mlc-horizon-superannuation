import "./globals.css";

export const metadata = {
  title: "MLC Horizon Superannuation",
  description: "MLC Horizon Superannuation Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        {children}
      </body>
    </html>
  );
}