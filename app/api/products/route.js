import pool from "../../../lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    const result = await pool.query(
      "SELECT id, name, category, price, created_at FROM products ORDER BY id ASC"
    );

    return Response.json(result.rows);
  } catch (error) {
    console.error("GET /api/products failed:", error);
    return Response.json(
      { error: "Failed to fetch products." },
      { status: 500 }
    );
  }

}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json(
      { error: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const category =
    typeof body.category === "string" ? body.category.trim() : "";
  const rawPrice = body.price;
  const price =
    typeof rawPrice === "number"
      ? rawPrice
      : typeof rawPrice === "string" && rawPrice.trim() !== ""
        ? Number(rawPrice)
        : Number.NaN;

  if (!name) {
    return Response.json(
      { error: "Product name is required." },
      { status: 400 }
    );
  }

  if (name.length > 100) {
    return Response.json(
      { error: "Product name must be 100 characters or fewer." },
      { status: 400 }
    );
  }

  if (!category) {
    return Response.json(
      { error: "Category is required." },
      { status: 400 }
    );
  }

  if (category.length > 50) {
    return Response.json(
      { error: "Category must be 50 characters or fewer." },
      { status: 400 }
    );
  }

  if (!Number.isFinite(price) || price < 0 || price > 99999999.99) {
    return Response.json(
      { error: "Price must be a valid number between 0 and 99999999.99." },
      { status: 400 }
    );
  }

  try {
    const result = await pool.query(
      `INSERT INTO products (name, category, price)
       VALUES ($1, $2, $3)
       RETURNING id, name, category, price, created_at`,
      [name, category, price]
    );

    return Response.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error("POST /api/products failed:", error);
    return Response.json(
      { error: "Failed to create product." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const rawId = new URL(request.url).searchParams.get("id");

  if (!rawId || !/^[1-9]\d*$/.test(rawId)) {
    return Response.json(
      { error: "A valid product ID is required." },
      { status: 400 }
    );
  }

  const id = Number(rawId);

  if (!Number.isSafeInteger(id)) {
    return Response.json(
      { error: "A valid product ID is required." },
      { status: 400 }
    );
  }

  try {
    const result = await pool.query(
      `DELETE FROM products
       WHERE id = $1
       RETURNING id, name, category, price, created_at`,
      [id]
    );

    if (result.rowCount === 0) {
      return Response.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Product deleted successfully.",
      product: result.rows[0],
    });
  } catch (error) {
    console.error("DELETE /api/products failed:", error);
    return Response.json(
      { error: "Failed to delete product." },
      { status: 500 }
    );
  }
}