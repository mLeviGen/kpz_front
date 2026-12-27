import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { primaryButton } from "../catalog/catalog-layout";
import { InputField } from "../catalog/record-fields";
import {
	formStyle,
	ListPage,
	RecordPage,
	type RecordFormProps,
} from "../catalog/record-pages";
import {
	nullableNumber,
	optionalInteger,
	requiredText,
} from "../catalog/validation";
import { supplierApi, type Supplier, type SupplierInput } from "./api";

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

type FormValues = z.infer<typeof supplierSchema>;

function SupplierForm({
	record,
	onSave,
	saving,
}: RecordFormProps<Supplier, SupplierInput>) {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormValues>({
		resolver: zodResolver(supplierSchema),
		defaultValues: {
			name: record?.name ?? "",
			phone: record?.phone ?? "",
			email: record?.email ?? "",
			address: record?.address ?? "",
			rating: record?.rating?.toString() ?? "",
		},
	});
	const submit = (values: FormValues) =>
		onSave({
			name: values.name,
			phone: values.phone || null,
			email: values.email || null,
			address: values.address || null,
			rating: nullableNumber(values.rating),
		});

	return (
		<form className={formStyle} onSubmit={handleSubmit(submit)} noValidate>
			<InputField
				label="Назва"
				field={register("name")}
				error={errors.name?.message}
			/>
			<InputField
				label="Телефон"
				field={register("phone")}
				error={errors.phone?.message}
				inputMode="tel"
			/>
			<InputField
				label="Електронна пошта"
				field={register("email")}
				error={errors.email?.message}
				inputMode="email"
			/>
			<InputField
				label="Адреса"
				field={register("address")}
				error={errors.address?.message}
			/>
			<InputField
				label="Оцінка від 1 до 5"
				field={register("rating")}
				error={errors.rating?.message}
				inputMode="numeric"
			/>
			<button className={primaryButton} disabled={saving} type="submit">
				{saving ? "Збереження…" : "Зберегти"}
			</button>
		</form>
	);
}

export function SuppliersPage() {
	return (
		<ListPage<Supplier, SupplierInput>
			resource="suppliers"
			title="Постачальники"
			api={supplierApi}
			cascades
			columns={[
				{
					label: "Назва",
					render: (row) => (
						<strong className="font-semibold">{row.name}</strong>
					),
				},
				{ label: "Телефон", render: (row) => row.phone ?? "—" },
				{
					label: "Електронна пошта",
					render: (row) => row.email ?? "—",
				},
				{ label: "Адреса", render: (row) => row.address ?? "—" },
				{ label: "Оцінка", render: (row) => row.rating ?? "—" },
			]}
		/>
	);
}

export function SupplierPage({ id }: { id?: string }) {
	return (
		<RecordPage<Supplier, SupplierInput>
			resource="suppliers"
			title={
				id
					? "Редагування постачальника"
					: "Новий постачальник"
			}
			id={id}
			api={supplierApi}
			renderForm={(props) => <SupplierForm {...props} />}
		/>
	);
}
