import type { ReactNode } from "react";

export function CatalogTable<T extends { id: number | string }>({
	rows,
	columns,
	actions,
}: {
	rows: T[];
	columns: { label: string; render: (row: T) => ReactNode }[];
	actions: (row: T) => ReactNode;
}) {
	return (
		<div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
			<table className="w-full border-collapse text-left text-sm">
				<thead className="border-b border-stone-200 bg-stone-100 text-stone-700">
					<tr>
						{columns.map(({ label }) => (
							<th
								key={label}
								scope="col"
								className="whitespace-nowrap px-4 py-3 font-semibold"
							>
								{label}
							</th>
						))}
						<th scope="col" className="px-4 py-3 text-right font-semibold">
							Дії
						</th>
					</tr>
				</thead>
				<tbody className="divide-y divide-stone-100">
					{rows.map((row) => (
						<tr key={row.id} className="hover:bg-stone-50">
							{columns.map(({ label, render }) => (
								<td key={label} className="px-4 py-3">
									{render(row)}
								</td>
							))}
							<td className="px-4 py-3 text-right">{actions(row)}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
