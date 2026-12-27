import { createFileRoute } from "@tanstack/react-router";
import { RawMaterialsPage } from "../features/raw-materials/pages";

export const Route = createFileRoute("/raw-materials/")({
	component: RawMaterialsPage,
});
