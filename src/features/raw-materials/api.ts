import { createResourceApi } from "../catalog/resource-api";

export type RawMaterialInput = {
	name: string;
	unit: string;
	shelfLifeDays: number | null;
	allergenFlag: boolean;
};

export type RawMaterial = RawMaterialInput & { id: number };

export const rawMaterialApi = createResourceApi<RawMaterial, RawMaterialInput>(
	"raw-materials"
);
