import { env } from "@/config/env";

export default function Home() {
  return (
    <main>
      <h1>Next.js App Router Starter</h1>
      <p>
        Bu proje Next.js + Prisma + API routes için başlangıç iskeleti sağlar.
      </p>
      <ul>
        <li>API health: <code>/api/health</code></li>
        <li>Database URL: <code>{env.DATABASE_URL}</code></li>
      </ul>
    </main>
  );
}
