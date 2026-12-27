import { createRootRoute } from "@tanstack/react-router";
import { CatalogLayout } from "../features/catalog/catalog-layout";

export const Route = createRootRoute({ component: CatalogLayout });
