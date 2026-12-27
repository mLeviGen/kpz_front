import axios from "axios";

type ApiError = {
	errorMessage?: string;
	errorsValidation?: Record<string, string>[] | null;
};

const token = import.meta.env.VITE_API_AUTH_TOKEN?.trim();

export const apiClient = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/v1",
	headers: token
		? { Authorization: token.startsWith("Bearer ") ? token : `Bearer ${token}` }
		: undefined,
	timeout: 10000,
});

apiClient.interceptors.response.use(undefined, (error: unknown) => {
	if (!axios.isAxiosError<ApiError>(error)) return Promise.reject(error);
	const response = error.response;
	const validation = response?.data.errorsValidation
		?.flatMap((fields) => Object.values(fields))
		.join(". ");
	let message =
		validation ||
		response?.data.errorMessage ||
		"Не вдалося з’єднатися з API.";
	if (response?.status === 401) {
		message =
			"Оновіть токен із Postman у файлі frontend/.env.local.";
	}
	if (response?.status === 403) {
		message =
			"Для роботи з довідником потрібен обліковий запис адміністратора.";
	}
	return Promise.reject(new Error(message));
});
