import { createFileRoute } from "@tanstack/react-router";
import { RawMaterialPage } from "../features/raw-materials/pages";

export const Route = createFileRoute("/raw-materials/new")({
	component: RawMaterialPage,
});
