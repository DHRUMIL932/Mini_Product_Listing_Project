"use client";

import useProductStore from "../store/productStore";

export default function FilterBar({ categories = [] }) {
  const searchText = useProductStore((state) => state.searchText);
  const setSearchText = useProductStore((state) => state.setSearchText);
  const selectedCategory = useProductStore(
    (state) => state.selectedCategory
  );
  const setSelectedCategory = useProductStore(
    (state) => state.setSelectedCategory
  );
  const sortOrder = useProductStore((state) => state.sortOrder);
  const setSortOrder = useProductStore((state) => state.setSortOrder);

  return (
    <div className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
      <div>
        <label
          className="mb-1.5 block text-sm font-medium text-slate-700"
          htmlFor="product-search"
        >
          Search products
        </label>
        <input
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          id="product-search"
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search by product name"
          type="search"
          value={searchText}
        />
      </div>

      <div>
        <label
          className="mb-1.5 block text-sm font-medium text-slate-700"
          htmlFor="product-category-filter"
        >
          Category
        </label>
        <select
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          id="product-category-filter"
          onChange={(event) => setSelectedCategory(event.target.value)}
          value={selectedCategory}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          className="mb-1.5 block text-sm font-medium text-slate-700"
          htmlFor="product-sort-order"
        >
          Sort by price
        </label>
        <select
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
          id="product-sort-order"
          onChange={(event) => setSortOrder(event.target.value)}
          value={sortOrder}
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}