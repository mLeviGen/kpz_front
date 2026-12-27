import { Link, useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Notice, primaryButton, secondaryButton } from "./catalog-layout";
import { CatalogTable } from "./catalog-table";
import type { createResourceApi } from "./resource-api";

export type Resource = "suppliers" | "raw-materials" | "supplies";
export type RecordFormProps<RecordData, Input> = {
	record?: RecordData;
	saving: boolean;
	onSave: (data: Input) => void;
};

export function ListPage<RecordData extends { id: number | string }, Input>({
	resource,
	title,
	api,
	columns,
	cascades = false,
}: {
	resource: Resource;
	title: string;
	api: ReturnType<typeof createResourceApi<RecordData, Input>>;
	columns: Parameters<typeof CatalogTable<RecordData>>[0]["columns"];
	cascades?: boolean;
}) {
	const query = api.useList();
	const deletion = api.useDelete();
	const remove = (id: string) => {
		const message = cascades
			? "Видалити запис? Пов’язані поставки також буде видалено."
			: "Видалити поставку?";
		if (window.confirm(message)) deletion.mutate(id);
	};
	return (
		<section className="space-y-6">
			<div className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
					{title}
				</h1>
				<Link className={primaryButton} to={`/${resource}/new`}>
					Додати запис
				</Link>
			</div>
			{query.isPending && (
				<Notice>Завантаження записів…</Notice>
			)}
			{query.isError && <Notice error>{query.error.message}</Notice>}
			{deletion.isError && <Notice error>{deletion.error.message}</Notice>}
			{query.data?.length === 0 && (
				<Notice>Записів поки немає.</Notice>
			)}
			{query.data && query.data.length > 0 && (
				<CatalogTable
					rows={query.data}
					columns={columns}
					actions={(row) => (
						<div className="flex justify-end gap-3 whitespace-nowrap">
							<Link
								className="font-medium text-stone-800 underline-offset-4 hover:underline"
								to={`/${resource}/$recordId`}
								params={{ recordId: String(row.id) }}
							>
								Редагувати
							</Link>
							<button
								type="button"
								className="cursor-pointer text-red-800 underline-offset-4 hover:underline disabled:opacity-50"
								onClick={() => remove(String(row.id))}
								disabled={deletion.isPending}
							>
								Видалити
							</button>
						</div>
					)}
				/>
			)}
		</section>
	);
}

export function RecordPage<RecordData, Input>({
	resource,
	title,
	id,
	api,
	renderForm,
}: {
	resource: Resource;
	title: string;
	id?: string;
	api: ReturnType<typeof createResourceApi<RecordData, Input>>;
	renderForm: (props: RecordFormProps<RecordData, Input>) => ReactNode;
}) {
	const mutation = api.useSave(id);
	const navigate = useNavigate();
	const submit = (data: Input) => {
		mutation.mutate(data, {
			onSuccess: () => {
				void navigate({ to: `/${resource}` });
			},
		});
	};
	const render = (record?: RecordData) =>
		renderForm({ record, saving: mutation.isPending, onSave: submit });

	return (
		<section className="max-w-2xl space-y-5">
			<Link className={secondaryButton} to={`/${resource}`}>
				← До списку
			</Link>
			<h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
			{mutation.isError && <Notice error>{mutation.error.message}</Notice>}
			{id ? (
				<LoadedForm key={id} id={id} api={api} render={render} />
			) : (
				render()
			)}
		</section>
	);
}

function LoadedForm<RecordData, Input>({
	id,
	api,
	render,
}: {
	id: string;
	api: ReturnType<typeof createResourceApi<RecordData, Input>>;
	render: (record: RecordData) => ReactNode;
}) {
	const query = api.useRecord(id);
	if (query.isPending)
		return <Notice>Завантаження запису…</Notice>;
	if (query.isError) return <Notice error>{query.error.message}</Notice>;
	return render(query.data);
}

export const formStyle =
	"space-y-5 rounded-xl border border-stone-200 bg-white p-5 sm:p-6";
