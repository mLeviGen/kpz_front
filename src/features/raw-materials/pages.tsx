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
import { rawMaterialApi, type RawMaterial, type RawMaterialInput } from "./api";

const materialSchema = z.object({
	name: requiredText(100, "назву"),
	unit: requiredText(10, "одиницю виміру"),
	shelfLifeDays: optionalInteger(1),
	allergenFlag: z.boolean(),
});

type FormValues = z.infer<typeof materialSchema>;

function RawMaterialForm({
	record,
	onSave,
	saving,
}: RecordFormProps<RawMaterial, RawMaterialInput>) {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormValues>({
		resolver: zodResolver(materialSchema),
		defaultValues: {
			name: record?.name ?? "",
			unit: record?.unit ?? "",
			shelfLifeDays: record?.shelfLifeDays?.toString() ?? "",
			allergenFlag: record?.allergenFlag ?? false,
		},
	});
	const submit = (values: FormValues) =>
		onSave({
			...values,
			shelfLifeDays: nullableNumber(values.shelfLifeDays),
		});

	return (
		<form className={formStyle} onSubmit={handleSubmit(submit)} noValidate>
			<InputField
				label="Назва"
				field={register("name")}
				error={errors.name?.message}
			/>
			<InputField
				label="Одиниця виміру"
				field={register("unit")}
				error={errors.unit?.message}
			/>
			<InputField
				label="Термін зберігання, днів"
				field={register("shelfLifeDays")}
				error={errors.shelfLifeDays?.message}
				inputMode="numeric"
			/>
			<label className="flex items-center gap-2 text-sm font-medium">
				<input
					type="checkbox"
					className="size-4 accent-amber-700"
					{...register("allergenFlag")}
				/>
				Алерген
			</label>
			<button className={primaryButton} disabled={saving} type="submit">
				{saving ? "Збереження…" : "Зберегти"}
			</button>
		</form>
	);
}

export function RawMaterialsPage() {
	return (
		<ListPage<RawMaterial, RawMaterialInput>
			resource="raw-materials"
			title="Сировина"
			api={rawMaterialApi}
			cascades
			columns={[
				{
					label: "Назва",
					render: (row) => (
						<strong className="font-semibold">{row.name}</strong>
					),
				},
				{ label: "Одиниця виміру", render: (row) => row.unit },
				{
					label: "Термін зберігання, днів",
					render: (row) => row.shelfLifeDays ?? "—",
				},
				{
					label: "Алерген",
					render: (row) => (row.allergenFlag ? "Так" : "Ні"),
				},
			]}
		/>
	);
}

export function RawMaterialPage({ id }: { id?: string }) {
	return (
		<RecordPage<RawMaterial, RawMaterialInput>
			resource="raw-materials"
			title={
				id
					? "Редагування сировини"
					: "Нова сировина"
			}
			id={id}
			api={rawMaterialApi}
			renderForm={(props) => <RawMaterialForm {...props} />}
		/>
	);
}
