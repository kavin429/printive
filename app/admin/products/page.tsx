import { Suspense } from "react";
import { deleteProductAction } from "@/app/actions/admin";
import { DeleteForm, ProductForm, ProductVisibilityForm } from "@/components/admin/ContentForms";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { AddProductForm, StockForm } from "@/components/admin/Forms";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategories, getProducts, getTemplates } from "@/lib/data";
import { money } from "@/lib/format";
import type { Category, Product, Template } from "@/lib/types";

export const instant = false;

function columns(categories: Category[], templates: Template[]): DataTableColumn<Product>[] {
  const templateNames = new Map(templates.map((template) => [template.id, template.name]));

  return [
    {
      header: "Product",
      cell: (product) => (
        <div className="min-w-[160px]">
          <p className="font-bold">{product.name}</p>
          {product.description && <p className="mt-0.5 text-xs text-[var(--muted)]">{product.description}</p>}
        </div>
      ),
    },
    { header: "Category", cell: (product) => product.category },
    {
      header: "Template",
      cell: (product) => (product.template_id ? templateNames.get(product.template_id) ?? "—" : "—"),
    },
    {
      header: "Fixed price",
      cell: (product) => <span className="font-black text-[var(--accent)]">{money(product.price)}</span>,
    },
    {
      header: "Stock",
      className: "min-w-[180px]",
      cell: (product) => (
        <div className="space-y-2">
          <Badge variant={product.stock === 0 ? "danger" : product.stock <= 10 ? "warning" : "success"}>
            {product.stock} units
          </Badge>
          <StockForm product={product} />
        </div>
      ),
    },
    {
      header: "Status",
      cell: (product) => (
        <Badge variant={product.active === 1 ? "success" : "muted"}>
          {product.active === 1 ? "Visible" : "Hidden"}
        </Badge>
      ),
    },
    {
      header: "Actions",
      className: "min-w-[290px]",
      cell: (product) => (
        <div className="flex flex-wrap items-center gap-2">
          <ProductVisibilityForm product={product} />
          <details className="relative">
            <summary className="cursor-pointer rounded-lg border border-[var(--border-strong)] px-3 py-1 text-xs font-bold hover:bg-[var(--hover-bg)]">
              Edit
            </summary>
            <div className="absolute left-0 top-full z-20 mt-2 w-[440px] rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4 shadow-lg">
              <ProductForm categories={categories} templates={templates} product={product} />
            </div>
          </details>
          <DeleteForm id={product.id} action={deleteProductAction} noun="product" />
        </div>
      ),
    },
  ];
}

async function ProductsContent() {
  let products: Product[];
  let categories: Category[];
  let templates: Template[];
  try {
    [products, categories, templates] = await Promise.all([getProducts(true), getCategories(true), getTemplates(true)]);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load products.</p>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add a product</CardTitle>
          <CardDescription>Products use fixed prices and are available for cash-on-delivery orders.</CardDescription>
        </CardHeader>
        <CardContent>
          <AddProductForm categories={categories} templates={templates} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All products</CardTitle>
          <CardDescription>Edit prices, stock, visibility and delete products from the table.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns(categories, templates)}
            data={products}
            getRowKey={(product) => product.id}
            empty="No products yet. Add one above after creating a category."
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Products</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">Create products with fixed prices and update available quantities.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading products...</p>}>
        <ProductsContent />
      </Suspense>
    </div>
  );
}
