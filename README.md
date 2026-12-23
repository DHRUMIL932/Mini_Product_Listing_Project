# Mini Product Listing Application

A full-stack product listing application built with Next.js, PostgreSQL, Tailwind CSS, and Zustand. Users can browse, add, and delete products, search by name, filter by category, and sort by price.

## Features

- **Product listing:** Display products stored in PostgreSQL.
- **Add products:** Create products with a name, category, and price.
- **Delete products:** Confirm before deleting a product.
- **Search:** Find products by name.
- **Category filter:** Filter products by category.
- **Price sorting:** Sort by default order, low to high, or high to low.
- **State management:** Zustand stores the search text, selected category, and sort order.
- **Responsive interface:** Tailwind CSS styling for mobile and desktop.
- **API and error handling:** Next.js Route Handlers provide product data, with loading, validation, and error messages in the UI.

## Technologies

| Technology | Purpose |
| --- | --- |
| Next.js App Router | Frontend and API routes |
| React | User interface components |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive layout |
| Zustand | Shared search, category, and sorting state |
| PostgreSQL | Relational product database |
| Node.js and `pg` | Runtime and PostgreSQL connectivity |
| Docker | Local PostgreSQL container |
| Fetch API | Requests from the frontend to the API |

## Project Structure

```text
mini-product-listing/
├── app/
│   ├── api/
│   │   └── products/
│   │       └── route.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── FilterBar.js
│   ├── ProductForm.js
│   └── ProductList.js
├── database/
│   └── schema.sql
├── lib/
│   └── db.js
├── store/
│   └── productStore.js
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/DHRUMIL932/Mini_Product_Listing_Project.git
cd mini-product-listing
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the repository URL.

### 2. Install dependencies

```bash
npm install
```

### 3. Start PostgreSQL with Docker

Make sure Docker Desktop is installed and running. Pull the PostgreSQL image:

```bash
docker pull postgres:17
```

Create and start the database container:

```bash
docker run --name delta-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=YOUR_DB_PASSWORD -e POSTGRES_DB=product_db -p 5432:5432 -v postgres_data:/var/lib/postgresql/data -d postgres:17
```

Use your own password in place of `YOUR_DB_PASSWORD`. Keep the same database name, user, and password in `.env.local`. If the container already exists, start it with:

```bash
docker start delta-postgres
```

The container must have port `5432` published to the host for the local Next.js app to connect.

### 4. Create and seed the products table

From the project directory, apply the schema and sample data from the SQL file using PowerShell:

```powershell
Get-Content .\database\schema.sql -Raw | docker exec -i delta-postgres psql -U postgres -d product_db
```

The `products` table has these columns:

| Column | Type |
| --- | --- |
| `id` | `SERIAL PRIMARY KEY` |
| `name` | `VARCHAR(100) NOT NULL` |
| `category` | `VARCHAR(50) NOT NULL` |
| `price` | `NUMERIC(10, 2) NOT NULL CHECK (price >= 0)` |
| `created_at` | `TIMESTAMP NOT NULL DEFAULT NOW()` |

### 5. Configure environment variables

Create `.env.local` in the project directory:

```env
DATABASE_URL=postgresql://postgres:YOUR_DB_PASSWORD@localhost:5432/product_db
```

Replace `YOUR_DB_PASSWORD` with the password configured for the container. If the password contains URL-reserved characters, URL-encode them. Never commit `.env.local` or real database credentials.

### 6. Run the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Documentation

All endpoints use `/api/products`.

### `GET /api/products`

Returns all products as a JSON array, including their IDs and creation timestamps.

Example response:

```json
[
  {
    "id": 1,
    "name": "Wireless Mouse",
    "category": "Electronics",
    "price": "24.99",
    "created_at": "<ISO timestamp>"
  }
]
```

PostgreSQL `NUMERIC` values are returned as strings by `pg`.

### `POST /api/products`

Creates a product.

Request body:

```json
{
  "name": "Laptop Stand",
  "category": "Accessories",
  "price": 999
}
```

Returns the new product with HTTP `201`. Missing or invalid fields return HTTP `400`; database errors return HTTP `500`.

### `DELETE /api/products?id=1`

Deletes the product with the specified ID. A successful response returns HTTP `200` with a confirmation message and the deleted product. Missing or invalid IDs return HTTP `400`, an unknown ID returns HTTP `404`, and database errors return HTTP `500`.

## State Management with Zustand

The shared Zustand store keeps:

- Search text.
- Selected product category.
- Selected price sort order.

The page combines search and category filters, then sorts the displayed results. Sorting does not modify database records.

## AI Tools Disclosure

AI-assisted tools were used during development to help understand requirements, explain concepts, debug issues, and improve productivity.

| Tool | Usage |
| --- | --- |
| ChatGPT | Requirement planning, code explanations, debugging, and development guidance |
| GitHub Copilot | Code suggestions and implementation assistance |
| Visual Studio Code | Main code editor |

AI-generated suggestions were reviewed, tested, and adapted to the project. I have worked through the implementation and can explain the application's functionality and code.

## Future Improvements

- Add product editing.
- Add pagination for larger product lists.
- Improve validation and user feedback.

## Author

**Dhrumil Suthar**<br>
B.Tech – Computer Science Engineering (AI & ML)
