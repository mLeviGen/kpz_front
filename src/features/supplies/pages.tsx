import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Notice, primaryButton } from "../catalog/catalog-layout";
import { InputField, SelectField } from "../catalog/record-fields";
import {
	formStyle,
	ListPage,
	RecordPage,
	type RecordFormProps,
} from "../catalog/record-pages";
import { nullableNumber, optionalInteger } from "../catalog/validation";
import { rawMaterialApi } from "../raw-materials/api";
import { supplierApi } from "../suppliers/api";
import { supplyApi, type Supply, type SupplyInput } from "./api";

const relationId = z
	.string()
	.regex(/^[1-9]\d*$/, "Оберіть запис зі списку.");
const supplySchema = z.object({
	supplierId: relationId,
	rawMaterialId: relationId,
	costNumeric: z
		.string()
		.trim()
		.regex(
			/^\d{1,8}([.,]\d{1,2})?$/,
			"Введіть невід’ємну ціну з максимум двома десятковими знаками."
		),
	leadTimeDays: optionalInteger(0),
});

type FormValues = z.infer<typeof supplySchema>;

function SupplyForm({
	record,
	onSave,
	saving,
}: RecordFormProps<Supply, SupplyInput>) {
	const suppliers = supplierApi.useList();
	const materials = rawMaterialApi.useList();
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormValues>({
		resolver: zodResolver(supplySchema),
		defaultValues: {
			supplierId: record?.supplier.id.toString() ?? "",
			rawMaterialId: record?.rawMaterial.id.toString() ?? "",
			costNumeric: record?.costNumeric ?? "",
			leadTimeDays: record?.leadTimeDays?.toString() ?? "",
		},
	});
	const submit = (values: FormValues) =>
		onSave({
			supplierId: Number(values.supplierId),
			rawMaterialId: Number(values.rawMaterialId),
			costNumeric: values.costNumeric.replace(",", "."),
			leadTimeDays: nullableNumber(values.leadTimeDays),
		});

	if (suppliers.isError || materials.isError) {
		return (
			<Notice error>{(suppliers.error ?? materials.error)?.message}</Notice>
		);
	}
	if (suppliers.isPending || materials.isPending)
		return <Notice>Завантаження довідників…</Notice>;
	if (suppliers.data.length === 0 || materials.data.length === 0) {
		return (
			<Notice>
				Для створення поставки потрібні{" "}
				<Link to="/suppliers/new" className="underline">
					постачальник
				</Link>
				{" і "}
				<Link to="/raw-materials/new" className="underline">
					сировина
				</Link>
				.
			</Notice>
		);
	}

	return (
		<form className={formStyle} onSubmit={handleSubmit(submit)} noValidate>
			<SelectField
				label="Постачальник"
				field={register("supplierId")}
				options={suppliers.data}
				error={errors.supplierId?.message}
			/>
			<SelectField
				label="Сировина"
				field={register("rawMaterialId")}
				options={materials.data}
				error={errors.rawMaterialId?.message}
			/>
			<InputField
				label="Ціна за одиницю"
				field={register("costNumeric")}
				error={errors.costNumeric?.message}
				inputMode="decimal"
			/>
			<InputField
				label="Термін доставки, днів"
				field={register("leadTimeDays")}
				error={errors.leadTimeDays?.message}
				inputMode="numeric"
			/>
			<button className={primaryButton} disabled={saving} type="submit">
				{saving ? "Збереження…" : "Зберегти"}
			</button>
		</form>
	);
}

export function SuppliesPage() {
	return (
		<ListPage<Supply, SupplyInput>
			resource="supplies"
			title="Поставки"
			api={supplyApi}
			columns={[
				{
					label: "Постачальник",
					render: (row) => (
						<Link
							className="font-semibold hover:underline"
							to="/suppliers/$recordId"
							params={{ recordId: String(row.supplier.id) }}
						>
							{row.supplier.name}
						</Link>
					),
				},
				{
					label: "Сировина",
					render: (row) => (
						<Link
							className="hover:underline"
							to="/raw-materials/$recordId"
							params={{ recordId: String(row.rawMaterial.id) }}
						>
							{row.rawMaterial.name}
						</Link>
					),
				},
				{
					label: "Ціна за одиницю",
					render: (row) => row.costNumeric,
				},
				{
					label: "Термін доставки, днів",
					render: (row) => row.leadTimeDays ?? "—",
				},
			]}
		/>
	);
}

export function SupplyPage({ id }: { id?: string }) {
	return (
		<RecordPage<Supply, SupplyInput>
			resource="supplies"
			title={
				id
					? "Редагування поставки"
					: "Нова поставка"
			}
			id={id}
			api={supplyApi}
			renderForm={(props) => <SupplyForm {...props} />}
		/>
	);
}
