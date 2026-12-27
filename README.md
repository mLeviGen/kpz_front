# Звіт з лабораторно-практичних робіт №8–9
## Сироварня — фронтенд

**Мета.** Розробити клієнтський застосунок на базі Vite, React і TypeScript, інтегрувати його з REST API бекенду та реалізувати CRUD-інтерфейс.

### Реалізований функціонал

Три розділи застосунку: «Постачальники», «Сировина», «Поставки». У кожному доступні список, створення, редагування за ID і видалення із підтвердженням. Поставки відображають назви постачальника й сировини та дозволяють вибрати їх під час створення запису. В інтерфейсі передбачені стани завантаження, пустого списку та помилок API.

| Розділ | Список | Створення | Редагування |
| --- | --- | --- | --- |
| Постачальники | /suppliers | /suppliers/new | /suppliers/:recordId |
| Сировина | /raw-materials | /raw-materials/new | /raw-materials/:recordId |
| Поставки | /supplies | /supplies/new | /supplies/:recordId |

Маршрути визначені через TanStack Router у [src/routes](src/routes). Спільні сторінки та таблиці реалізовано в [record-pages.tsx](src/features/catalog/record-pages.tsx) і [catalog-table.tsx](src/features/catalog/catalog-table.tsx).

### Конфігурація API-клієнта

Адресу API і JWT задають локально у `.env.local` за зразком [.env.example](.env.example). Для базового завдання токен отримують через Postman; токен не включено до звіту або репозиторію. Axios обробляє відповіді, помилки валідації, 401 та 403 ([axios.ts](src/lib/axios.ts)).

```ts
const token = import.meta.env.VITE_API_AUTH_TOKEN?.trim();

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/v1",
  headers: token
    ? { Authorization: token.startsWith("Bearer ") ? token : `Bearer ${token}` }
    : undefined,
  timeout: 10000,
});
```

### TanStack Query

Для трьох сутностей створено окремі API-модулі ([suppliers](src/features/suppliers/api.ts), [raw-materials](src/features/raw-materials/api.ts), [supplies](src/features/supplies/api.ts)), які використовують спільну реалізацію [resource-api.ts](src/features/catalog/resource-api.ts). Запит списку:

```ts
function useList() {
  return useQuery({
    queryKey: key,
    queryFn: async () =>
      (await apiClient.get<ApiResponse<RecordData[]>>(url)).data.data,
    retry,
  });
}
```

Створення/редагування і видалення виконуються через `useMutation`; після успішної операції кеш каталогу оновлюється через `invalidateQueries`.

### React Hook Form та Zod

Схеми перевіряють введені значення ще до відправлення на сервер. У формі постачальника перевіряються назва, телефон, електронна пошта та рейтинг. Приклад полів зі [схеми постачальника](src/features/suppliers/pages.tsx):

```ts
export const supplierSchema = z.object({
	name: requiredText(100, "назву"),
	phone: z
		.string()
		.trim()
		.max(32, "Максимум 32 символи.")
		.refine(
			(value) => value === "" || value.replace(/\D/g, "").length >= 10,
			"Введіть щонайменше 10 цифр."
		),
	email: z
		.string()
		.trim()
		.max(128, "Максимум 128 символів.")
		.refine(
			(value) =>
				value === "" ||
				/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}$/.test(value),
			"Введіть коректну електронну адресу."
		),
	address: z.string().trim(),
	rating: optionalInteger(1, 5),
});
```

Форма підключає схему через `resolver: zodResolver(supplierSchema)` і відображає повідомлення про помилки. Сировина та поставки мають власні схеми з відповідними обмеженнями.

### Результати перевірки

**Список сутностей.** Сторінка «Поставки» показує пов’язані назви, ціну і термін доставки. Доступні додавання, редагування й видалення.

![Список поставок у браузері](docs/supplies-list.png)

**Валідація форми.** Порожня назва та некоректні телефон і пошта відхилені на клієнті.

![Помилки валідації Zod](docs/form-validation.png)

**Мережевий запит.** У Chrome DevTools вкладка Network показує XHR `supplies` зі статусом 200; [фактичний журнал HTTP-запитів](docs/browser-network.json) містить методи, адреси й статуси.

![Chrome DevTools Network](docs/devtools-network.png)

**Висновок.** Реалізовано клієнтський CRUD для трьох пов’язаних сутностей, маршрутизацію, кешування та валідацію. Фактичні скриншоти підтверджують роботу списку, форми та HTTP-запитів. Окремий UI логіну не реалізовано: це опціональне завдання, базовий сценарій використовує JWT із локального оточення.

### Особливості реалізації та підсумкова перевірка

JWT зберігається лише в локальному `.env.local`. Після мутацій TanStack Query оновлює кеш, а помилки 401/403 показуються в інтерфейсі. Старий бойлерплейт потребує Node.js 22; 27.12.2026 успішно виконано виробничу збірку та unit-тест Vitest (1/1). Окремий UI логіну не є обов’язковою частиною роботи.

## Запуск у Windows

Потрібні Node.js 22.13+ (гілка 22), pnpm та запущений backend із репозиторію `kpz_back` на порту 4000. Отримайте JWT через POST `/v1/auth/login` (навчальний адміністратор `admin@admin.com` / `pass1`).

```powershell
Copy-Item .env.example .env.local
notepad .env.local
pnpm install --frozen-lockfile
pnpm dev
```

У файлі `.env.local` вставте отриманий JWT у `VITE_API_AUTH_TOKEN`; не комітьте його. Відкрийте http://localhost:5173. Три розділи підтримують CRUD постачальників, сировини та поставок. Підсумкова збірка та unit-тест 27.12.2026 пройшли.
