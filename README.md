# WEB Starter

Bu repo, Next.js (App Router) ve Prisma tabanlı bir başlangıç iskeleti sunar. API için Next.js route handler'ları kullanılır ve ileride ayrı bir Node.js servisinin eklenebilmesi için `src/server` dizini ayrılmıştır.

## Kurulum

```bash
npm install
```

## Ortam Değişkenleri

`.env.example` dosyasını `.env` olarak kopyalayın ve kendi değerlerinizle güncelleyin:

```bash
cp .env.example .env
```

Örnek değişkenler:

- `DATABASE_URL`: PostgreSQL bağlantı adresi
- `NODE_ENV`: Uygulama ortamı (`development`, `production`)

## Çalıştırma

```bash
npm run dev
```

## Prisma

Migrasyon ve client üretimi için:

```bash
npm run prisma:migrate
npm run prisma:generate
```

## Yapı

```text
src/
  app/            # Next.js App Router
  app/api/        # Next.js API routes
  config/         # Ortam değişkenleri
  lib/            # Paylaşılan yardımcılar (Prisma client)
  server/         # Ayrı Node.js servisleri için yer
prisma/           # Prisma şeması
```
