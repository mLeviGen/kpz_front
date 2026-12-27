import { createFileRoute } from "@tanstack/react-router";
import { SupplyPage } from "../features/supplies/pages";

export const Route = createFileRoute("/supplies/new")({
	component: SupplyPage,
});
