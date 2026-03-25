## BE Point of Sales

Back-end Point of Sales berbasis NestJS 11 + TypeScript. Menggunakan TypeORM dan MySQL sebagai basis data (opsional, diaktifkan via environment variable).

### Stack
- NestJS 11 (@nestjs/common, core, platform-express)
- TypeScript 5
- TypeORM 0.3.x + mysql2
- Jest (unit & e2e)
- ESLint 9 + Prettier 3

### Prasyarat
- Node.js LTS (disarankan ≥ 18)
- Yarn
- MySQL (opsional; project dapat berjalan tanpa DB untuk endpoint root)

### Instalasi
```bash
yarn install
```

### Menjalankan Aplikasi
```bash
# development
yarn start

# watch mode
yarn start:dev

# production
yarn start:prod
```

Setelah berjalan, endpoint dasar:
- GET `/` → mengembalikan `Hello World!` ([app.module.ts](./src/app.module.ts))

### Environment Variables
Konfigurasi dibaca menggunakan `@nestjs/config` dan dimuat secara global. Koneksi database hanya diinisialisasi jika variabel berikut tersedia dan `NODE_ENV !== 'test'`:
- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASS`
- `DB_NAME`
- `DB_SYNC` (`true`/`false`; default `false`, gunakan hanya untuk pengembangan)

Variabel umum:
- `PORT` (default: `3000`)
- `NODE_ENV` (`development`/`test`/`production`)

Contoh `.env` (jangan commit nilai rahasia):
```
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=secret
DB_NAME=pos_db
DB_SYNC=true
```

### Testing
```bash
# unit tests
yarn test

# e2e tests
yarn test:e2e

# coverage
yarn test:cov
```
Catatan: E2E default menguji `GET /` mengembalikan `Hello World!`.

### Lint & Format
```bash
yarn lint
yarn format
```

### Struktur Proyek Singkat
- `src/main.ts` – entrypoint Nest
- `src/app.module.ts` – root module, memuat `ConfigModule`, opsional `TypeOrmModule`, dan module-domain
- `src/config/*` – konfigurasi aplikasi & database
- `src/modules/*` – module domain (auth, user, product, dsb.) dengan controller & service skeleton
- `test/*` – e2e test

### Catatan
- `autoLoadEntities` aktif saat DB diinisialisasi; tambahkan entity pada module terkait untuk dipetakan otomatis.
- Hindari `DB_SYNC=true` di produksi; gunakan migration untuk skema yang terkontrol.
