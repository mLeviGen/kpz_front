import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

export const fieldStyle =
	"w-full rounded-md border border-stone-300 bg-white px-3 py-2.5 text-sm outline-offset-2 focus-visible:outline-amber-700 aria-invalid:border-red-600";

export function Field({
	label,
	name,
	error,
	children,
}: {
	label: string;
	name: string;
	error?: string;
	children: ReactNode;
}) {
	return (
		<div className="space-y-1.5">
			<label htmlFor={name} className="block text-sm font-semibold">
				{label}
			</label>
			{children}
			{error && (
				<p id={`${name}-error`} className="text-sm text-red-800" role="alert">
					{error}
				</p>
			)}
		</div>
	);
}

export function InputField({
	label,
	field,
	error,
	inputMode,
}: {
	label: string;
	field: UseFormRegisterReturn;
	error?: string;
	inputMode?: "numeric" | "decimal" | "email" | "tel";
}) {
	return (
		<Field label={label} name={field.name} error={error}>
			<input
				{...field}
				id={field.name}
				inputMode={inputMode}
				className={fieldStyle}
				aria-invalid={Boolean(error)}
				aria-describedby={error ? `${field.name}-error` : undefined}
			/>
		</Field>
	);
}

export function SelectField({
	label,
	field,
	options,
	error,
}: {
	label: string;
	field: UseFormRegisterReturn;
	options: { id: number; name: string }[];
	error?: string;
}) {
	return (
		<Field label={label} name={field.name} error={error}>
			<select
				{...field}
				id={field.name}
				className={fieldStyle}
				aria-invalid={Boolean(error)}
				aria-describedby={error ? `${field.name}-error` : undefined}
			>
				<option value="">Оберіть зі списку</option>
				{options.map(({ id, name }) => (
					<option key={id} value={id}>
						{name}
					</option>
				))}
			</select>
		</Field>
	);
}
