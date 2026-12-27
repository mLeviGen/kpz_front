import { createFileRoute } from "@tanstack/react-router";
import { SuppliesPage } from "../features/supplies/pages";

export const Route = createFileRoute("/supplies/")({
	component: SuppliesPage,
});
