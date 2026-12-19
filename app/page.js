"use client";

import { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import useProductStore from "../store/productStore";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [deleteErrorMessage, setDeleteErrorMessage] = useState("");
  const [deletingProductId, setDeletingProductId] = useState(null);
  const searchText = useProductStore((state) => state.searchText);
  const selectedCategory = useProductStore(
    (state) => state.selectedCategory
  );
  const sortOrder = useProductStore((state) => state.sortOrder);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch("/api/products", {
          signal: controller.signal,
        });

        let data;

        try {
          data = await response.json();
        } catch {
          throw new Error("The server returned an invalid response.");
        }

        if (!response.ok) {
          const message =
            data && typeof data.error === "string"
              ? data.error
              : "Failed to load products.";
          throw new Error(message);
        }

        if (!Array.isArray(data)) {
          throw new Error("The server returned an invalid product list.");
        }

        setProducts((currentProducts) => {
          const loadedProductIds = new Set(data.map((product) => product.id));
          const productsAddedDuringLoad = currentProducts.filter(
            (product) => !loadedProductIds.has(product.id)
          );

          return [...data, ...productsAddedDuringLoad];
        });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setErrorMessage(
          error instanceof TypeError
            ? "Unable to connect to the server. Please try again."
            : error instanceof Error
              ? error.message
              : "Unable to load products."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  const categories = [...new Set(products.map((product) => product.category))];
  const normalizedSearchText = searchText.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesName = product.name
      .toLowerCase()
      .includes(normalizedSearchText);
    const matchesCategory =
      selectedCategory === "" || product.category === selectedCategory;

    return matchesName && matchesCategory;
  });
  const sortedProducts = [...filteredProducts];

  if (sortOrder === "price-asc") {
    sortedProducts.sort(
      (firstProduct, secondProduct) =>
        Number(firstProduct.price) - Number(secondProduct.price)
    );
  } else if (sortOrder === "price-desc") {
    sortedProducts.sort(
      (firstProduct, secondProduct) =>
        Number(secondProduct.price) - Number(firstProduct.price)
    );
  }

  function handleProductAdded(product) {
    setProducts((currentProducts) => [...currentProducts, product]);
    setErrorMessage("");
  }

  async function handleDeleteProduct(product) {
    if (
      deletingProductId !== null ||
      !window.confirm(`Delete "${product.name}"? This action cannot be undone.`)
    ) {
      return;
    }

    setDeletingProductId(product.id);
    setDeleteErrorMessage("");

    try {
      let response;

      try {
        response = await fetch(
          `/api/products?id=${encodeURIComponent(product.id)}`,
          { method: "DELETE" }
        );
      } catch {
        setDeleteErrorMessage(
          "Unable to reach the server. Please try again."
        );
        return;
      }

      let result;

      try {
        result = await response.json();
      } catch {
        setDeleteErrorMessage("The server returned an invalid response.");
        return;
      }

      if (!response.ok) {
        setDeleteErrorMessage(
          result && typeof result.error === "string"
            ? result.error
            : "Failed to delete product."
        );
        return;
      }

      setProducts((currentProducts) =>
        currentProducts.filter((currentProduct) => currentProduct.id !== product.id)
      );
    } finally {
      setDeletingProductId(null);
    }
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <header className="border-b border-slate-200 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Mini Product Listing
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Browse products or add a new item to the list.
        </p>
      </header>

      <section aria-labelledby="add-product-heading" className="space-y-4">
        <h2
          className="text-lg font-semibold text-slate-900 sm:text-xl"
          id="add-product-heading"
        >
          Add product
        </h2>
        <ProductForm onProductAdded={handleProductAdded} />
      </section>

      <section aria-labelledby="products-heading" className="space-y-4">
        <h2
          className="text-lg font-semibold text-slate-900 sm:text-xl"
          id="products-heading"
        >
          Products
        </h2>
        <FilterBar categories={categories} />

        {isLoading ? (
          <p className="py-6 text-center text-slate-600" role="status">
            Loading products...
          </p>
        ) : errorMessage ? (
          <p className="py-6 text-center text-red-700" role="alert">
            {errorMessage}
          </p>
        ) : (
          <>
            {deleteErrorMessage && (
              <p className="py-2 text-sm text-red-700" role="alert">
                {deleteErrorMessage}
              </p>
            )}
            <ProductList
              deletingProductId={deletingProductId}
              onDeleteProduct={handleDeleteProduct}
              products={sortedProducts}
            />
          </>
        )}
      </section>
    </main>
  );
}
