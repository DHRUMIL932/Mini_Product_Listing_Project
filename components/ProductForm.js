"use client";

import { useState } from "react";

export default function ProductForm({ onProductAdded }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const numericPrice = Number(price);

    if (!trimmedName) {
      setErrorMessage("Product name is required.");
      return;
    }

    if (trimmedName.length > 100) {
      setErrorMessage("Product name must be 100 characters or fewer.");
      return;
    }

    if (!trimmedCategory) {
      setErrorMessage("Category is required.");
      return;
    }

    if (trimmedCategory.length > 50) {
      setErrorMessage("Category must be 50 characters or fewer.");
      return;
    }

    if (
      price.trim() === "" ||
      !Number.isFinite(numericPrice) ||
      numericPrice < 0 ||
      numericPrice > 99999999.99
    ) {
      setErrorMessage(
        "Price must be a valid number between 0 and 99999999.99."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      let response;

      try {
        response = await fetch("/api/products", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            category: trimmedCategory,
            price: numericPrice,
          }),
        });
      } catch {
        setErrorMessage("Unable to reach the server. Please try again.");
        return;
      }

      let createdProduct;

      try {
        createdProduct = await response.json();
      } catch {
        setErrorMessage("The server returned an invalid response.");
        return;
      }

      if (!response.ok) {
        setErrorMessage(createdProduct.error || "Unable to add product.");
        return;
      }

      onProductAdded(createdProduct);
      setName("");
      setCategory("");
      setPrice("");
      setSuccessMessage("Product added successfully.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-slate-700"
            htmlFor="product-name"
          >
            Product name
          </label>
          <input
            autoComplete="off"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            id="product-name"
            maxLength={100}
            onChange={(event) => setName(event.target.value)}
            required
            type="text"
            value={name}
          />
        </div>

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-slate-700"
            htmlFor="product-category"
          >
            Category
          </label>
          <input
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            id="product-category"
            maxLength={50}
            onChange={(event) => setCategory(event.target.value)}
            required
            type="text"
            value={category}
          />
        </div>

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-slate-700"
            htmlFor="product-price"
          >
            Price
          </label>
          <input
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            id="product-price"
            max="99999999.99"
            min="0"
            onChange={(event) => setPrice(event.target.value)}
            required
            step="0.01"
            type="number"
            value={price}
          />
        </div>
      </div>

      {errorMessage && (
        <p className="text-sm text-red-700" role="alert">
          {errorMessage}
        </p>
      )}
      {successMessage && (
        <p className="text-sm text-green-700" role="status">
          {successMessage}
        </p>
      )}

      <button
        className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Adding product..." : "Add product"}
      </button>
    </form>
  );
}