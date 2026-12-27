import { createFileRoute } from "@tanstack/react-router";
import { SupplierPage } from "../features/suppliers/pages";

export const Route = createFileRoute("/suppliers/$recordId")({
	component: EditPage,
});

function EditPage() {
	const { recordId } = Route.useParams();
	return <SupplierPage id={recordId} />;
}
