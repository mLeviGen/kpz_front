import { createResourceApi } from "../catalog/resource-api";
import type { RawMaterial } from "../raw-materials/api";
import type { Supplier } from "../suppliers/api";

export type SupplyInput = {
	supplierId: number;
	rawMaterialId: number;
	costNumeric: string;
	leadTimeDays: number | null;
};

export type Supply = {
	id: string;
	supplier: Supplier;
	rawMaterial: RawMaterial;
	costNumeric: string;
	leadTimeDays: number | null;
};

export const supplyApi = createResourceApi<Supply, SupplyInput>("supplies");
