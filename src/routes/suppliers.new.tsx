import { createFileRoute } from "@tanstack/react-router";
import { SupplierPage } from "../features/suppliers/pages";

export const Route = createFileRoute("/suppliers/new")({
	component: SupplierPage,
});
