import { createFileRoute } from "@tanstack/react-router";
import { SupplyPage } from "../features/supplies/pages";

export const Route = createFileRoute("/supplies/$recordId")({
	component: EditPage,
});

function EditPage() {
	const { recordId } = Route.useParams();
	return <SupplyPage id={recordId} />;
}
