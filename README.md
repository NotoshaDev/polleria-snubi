# Polleria Snubi

Sistema para pedidos online y panel administrativo para una polleria.

## Estado actual

Dia 1 completado:

- Base creada con Next.js 16 + TypeScript + Tailwind CSS.
- Estructura inicial para tienda, auth y admin.
- Scripts de lint y formato configurados.
- Variables de entorno de ejemplo preparadas.

## Requisitos

- Node.js 20+
- npm 10+

## Comandos

```bash
npm install
npm run dev
```

Calidad:

```bash
npm run lint
npm run format
npm run format:check
```

Build:

```bash
npm run build
```

## Estructura inicial

- `src/app/(shop)/menu`: vista publica de menu (placeholder)
- `src/app/(shop)/carrito`: carrito (placeholder)
- `src/app/(auth)/login`: inicio de sesion (placeholder)
- `src/app/admin/dashboard`: dashboard admin (placeholder)
- `src/app/admin/pedidos`: gestion de pedidos (placeholder)
- `src/app/admin/productos`: gestion de productos (placeholder)

## Variables de entorno

Revisa `.env.example` y completa `.env.local` para desarrollo local.

## Proximo objetivo

Modulo 2: catalogo y menu (categorias, productos, combos y extras con Prisma + PostgreSQL).
