import Footer from "@/components/footer";
import NavBar from "@/components/Navbar";
import "@/styles/globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <NavBar />
        <main className="flex-grow max-w-[1444px] w-[80%] mx-auto pt-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
