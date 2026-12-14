import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "ReservaLab",
  description: "Reserva de laboratórios do campus",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
        <header className="bg-blue-900 text-white shadow">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold tracking-tight">
              ReservaLab
            </Link>
            <div className="flex gap-4 text-sm font-medium">
              <Link href="/" className="hover:text-blue-200">
                Laboratórios
              </Link>
              <Link href="/reservas/nova" className="hover:text-blue-200">
                Nova reserva
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
          IFRS Campus Restinga · Desenvolvimento de Sistemas 1
        </footer>
      </body>
    </html>
  );
}
