import { createFileRoute } from "@tanstack/react-router";
import { SuppliersPage } from "../features/suppliers/pages";

export const Route = createFileRoute("/suppliers/")({
	component: SuppliersPage,
});
