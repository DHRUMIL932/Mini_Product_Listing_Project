export default function ProductList({ products = [] }) {
  return (
    <section
      aria-label="Products"
      className="overflow-hidden rounded-lg border border-slate-200 bg-white"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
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
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {products.length === 0 ? (
              <tr>
                <td
                  className="px-6 py-10 text-center text-slate-500"
                  colSpan={3}
                >
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 text-right tabular-nums text-slate-900">
                    {Number(product.price).toFixed(2)}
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