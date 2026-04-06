export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-10">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-700">
          Polleria Snubi
        </p>
        <h1 className="text-3xl font-bold text-zinc-900">Base del proyecto lista</h1>
        <p className="max-w-2xl text-zinc-600">
          Este es el punto de inicio para construir tienda online, operacion de pedidos y
          panel administrativo.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <a
          href="/menu"
          className="rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-orange-300 hover:shadow-sm"
        >
          <h2 className="text-lg font-semibold text-zinc-900">Menu publico</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Catalogo para que el cliente vea productos y combos.
          </p>
        </a>
        <a
          href="/carrito"
          className="rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-orange-300 hover:shadow-sm"
        >
          <h2 className="text-lg font-semibold text-zinc-900">Carrito</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Espacio para preparar checkout en el siguiente modulo.
          </p>
        </a>
        <a
          href="/login"
          className="rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-orange-300 hover:shadow-sm"
        >
          <h2 className="text-lg font-semibold text-zinc-900">Login</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Acceso para cliente, staff y administrador.
          </p>
        </a>
        <a
          href="/admin/dashboard"
          className="rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-orange-300 hover:shadow-sm"
        >
          <h2 className="text-lg font-semibold text-zinc-900">Admin dashboard</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Panel principal con metricas y operacion.
          </p>
        </a>
      </section>

      <section className="rounded-xl border border-orange-200 bg-orange-50 p-5 text-sm text-orange-950">
        Dia 1 completado: base tecnica, estructura inicial y rutas preparadas.
      </section>
    </main>
  );
}
