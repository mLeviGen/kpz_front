## Запуск у Windows

Потрібні Node.js 22.13+ (гілка 22), pnpm та запущений backend із репозиторію `kpz_back` на порту 4000. Отримайте JWT через POST `/v1/auth/login` (навчальний адміністратор `admin@admin.com` / `pass1`).

```powershell
Copy-Item .env.example .env.local
notepad .env.local
pnpm install --frozen-lockfile
pnpm dev
```

У файлі `.env.local` вставте отриманий JWT у `VITE_API_AUTH_TOKEN`; не комітьте його. Відкрийте http://localhost:5173. Три розділи підтримують CRUD постачальників, сировини та поставок.
