import Link from "next/link";

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-lg font-semibold text-zinc-900">Panel Admin</h1>
          <nav className="flex gap-4 text-sm text-zinc-600">
            <Link href="/admin/dashboard" className="hover:text-zinc-900">
              Dashboard
            </Link>
            <Link href="/admin/pedidos" className="hover:text-zinc-900">
              Pedidos
            </Link>
            <Link href="/admin/productos" className="hover:text-zinc-900">
              Productos
            </Link>
          </nav>
        </div>
      </header>
      <div className="mx-auto w-full max-w-6xl px-6 py-8">{children}</div>
    </div>
  );
}
