import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../../lib/axios";

type ApiResponse<T> = { message: string; data: T };
const catalogKey = ["catalog"];

const retry = (failureCount: number) => failureCount < 1;

export function createResourceApi<RecordData, Payload>(resource: string) {
	const url = `/${resource}`;
	const key = [...catalogKey, resource];

	function useList() {
		return useQuery({
			queryKey: key,
			queryFn: async () =>
				(await apiClient.get<ApiResponse<RecordData[]>>(url)).data.data,
			retry,
		});
	}

	function useRecord(id: string) {
		return useQuery({
			queryKey: [...key, id],
			queryFn: async () =>
				(
					await apiClient.get<ApiResponse<RecordData>>(
						`${url}/${encodeURIComponent(id)}`
					)
				).data.data,
			retry,
		});
	}

	function useSave(id?: string) {
		const client = useQueryClient();
		return useMutation({
			mutationFn: async (payload: Payload) => {
				if (id === undefined) {
					await apiClient.post(url, payload);
				} else {
					await apiClient.put(`${url}/${encodeURIComponent(id)}`, payload);
				}
			},
			onSuccess: () => client.invalidateQueries({ queryKey: catalogKey }),
		});
	}

	function useDelete() {
		const client = useQueryClient();
		return useMutation({
			mutationFn: async (id: string) => {
				await apiClient.delete(`${url}/${encodeURIComponent(id)}`);
			},
			onSuccess: () => client.invalidateQueries({ queryKey: catalogKey }),
		});
	}

	return { useList, useRecord, useSave, useDelete };
}
