import { Link, Outlet } from "@tanstack/react-router";
import type { ReactNode } from "react";

const navigation = [
	{ to: "/suppliers", label: "Постачальники" },
	{ to: "/raw-materials", label: "Сировина" },
	{ to: "/supplies", label: "Поставки" },
] as const;

export function CatalogLayout() {
	return (
		<div className="min-h-screen bg-stone-50 text-stone-900">
			<header className="border-b border-stone-200 bg-white">
				<div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 sm:px-8">
					<Link
						to="/suppliers"
						className="py-4 text-xl font-semibold tracking-tight text-stone-900"
					>
						Сироварня
					</Link>
					<nav
						aria-label="Розділи довідника"
						className="flex flex-wrap gap-1"
					>
						{navigation.map(({ to, label }) => (
							<Link
								key={to}
								to={to}
								className="rounded-md px-3 py-2 text-sm text-stone-600 hover:bg-stone-100"
								activeProps={{
									className: "bg-amber-100 font-semibold text-amber-950",
								}}
							>
								{label}
							</Link>
						))}
					</nav>
				</div>
			</header>
			<main className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
				<Outlet />
			</main>
		</div>
	);
}

export const primaryButton =
	"inline-flex items-center justify-center rounded-md bg-amber-300 px-4 py-2.5 text-sm font-semibold text-stone-950 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 disabled:opacity-50";
export const secondaryButton =
	"inline-flex items-center justify-center rounded-md border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium hover:bg-stone-100 disabled:opacity-50";

export function Notice({
	children,
	error = false,
}: {
	children: ReactNode;
	error?: boolean;
}) {
	return (
		<div
			role={error ? "alert" : "status"}
			className={`rounded-lg border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-900" : "border-stone-200 bg-white text-stone-600"}`}
		>
			{children}
		</div>
	);
}
