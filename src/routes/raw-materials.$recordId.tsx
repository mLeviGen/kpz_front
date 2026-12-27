import { createFileRoute } from "@tanstack/react-router";
import { RawMaterialPage } from "../features/raw-materials/pages";

export const Route = createFileRoute("/raw-materials/$recordId")({
	component: EditPage,
});

function EditPage() {
	const { recordId } = Route.useParams();
	return <RawMaterialPage id={recordId} />;
}
