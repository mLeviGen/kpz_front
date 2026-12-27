import { z } from "zod";

export const requiredText = (max: number, label: string) =>
	z
		.string()
		.trim()
		.min(1, `Вкажіть ${label}.`)
		.max(max, `Максимум ${max} символів.`);

export const optionalInteger = (min: number, max = 2147483647) =>
	z
		.string()
		.trim()
		.refine(
			(value) =>
				value === "" ||
				(/^\d+$/.test(value) && Number(value) >= min && Number(value) <= max),
			`Введіть ціле число від ${min} до ${max}.`
		);

export function nullableNumber(value: string) {
	return value === "" ? null : Number(value);
}
