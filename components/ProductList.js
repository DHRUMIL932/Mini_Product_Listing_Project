export default function ProductList({
  products = [],
  onDeleteProduct,
  deletingProductId = null,
}) {
  return (
    <section
      aria-label="Products"
      className="overflow-hidden rounded-lg border border-slate-200 bg-white"
    >
      <div>
        <table className="w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="hidden bg-slate-50 text-xs uppercase tracking-wide text-slate-500 sm:table-header-group">
            <tr>
              <th className="px-6 py-3 font-medium" scope="col">
                Product
              </th>
              <th className="px-6 py-3 font-medium" scope="col">
                Category
              </th>
              <th className="px-6 py-3 text-right font-medium" scope="col">
                Price
              </th>
              <th className="px-6 py-3 text-right font-medium" scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {products.length === 0 ? (
              <tr>
                <td
                  className="px-6 py-10 text-center text-slate-500"
                  colSpan={4}
                >
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="grid gap-3 border-b border-slate-200 p-4 last:border-b-0 sm:table-row sm:border-0 sm:p-0"
                >
                  <td className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 px-0 py-0 sm:table-cell sm:px-6 sm:py-4">
                    <span className="text-xs font-medium text-slate-500 sm:hidden">
                      Product
                    </span>
                    <span className="font-medium text-slate-900">
                      {product.name}
                    </span>
                  </td>
                  <td className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 px-0 py-0 sm:table-cell sm:px-6 sm:py-4">
                    <span className="text-xs font-medium text-slate-500 sm:hidden">
                      Category
                    </span>
                    <span className="text-slate-600">{product.category}</span>
                  </td>
                  <td className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 px-0 py-0 sm:table-cell sm:px-6 sm:py-4 sm:text-right">
                    <span className="text-xs font-medium text-slate-500 sm:hidden">
                      Price
                    </span>
                    <span className="tabular-nums text-slate-900">
                      {Number(product.price).toFixed(2)}
                    </span>
                  </td>
                  <td className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 px-0 py-0 sm:table-cell sm:px-6 sm:py-4 sm:text-right">
                    <span className="text-xs font-medium text-slate-500 sm:hidden">
                      Actions
                    </span>
                    <button
                      aria-label={`Delete ${product.name}`}
                      className="w-fit rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      disabled={deletingProductId !== null}
                      onClick={() => onDeleteProduct(product)}
                      type="button"
                    >
                      {deletingProductId === product.id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}