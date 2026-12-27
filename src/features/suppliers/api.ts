import { createResourceApi } from "../catalog/resource-api";

export type SupplierInput = {
	name: string;
	phone: string | null;
	email: string | null;
	address: string | null;
	rating: number | null;
};

export type Supplier = SupplierInput & { id: number };

export const supplierApi = createResourceApi<Supplier, SupplierInput>(
	"suppliers"
);
