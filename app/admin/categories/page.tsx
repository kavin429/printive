import { Suspense } from "react";
import { deleteCategoryAction } from "@/app/actions/admin";
import { CategoryForm, CategoryVisibilityForm, DeleteForm } from "@/components/admin/ContentForms";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategories } from "@/lib/data";
import type { Category } from "@/lib/types";

export const instant = false;

const columns: DataTableColumn<Category>[] = [
  {
    header: "Name",
    cell: (category) => (
      <div className="min-w-[160px]">
        <p className="font-bold">{category.name}</p>
        {category.description && <p className="mt-0.5 text-xs text-[var(--muted)]">{category.description}</p>}
      </div>
    ),
  },
  {
    header: "Slug",
    cell: (category) => <span className="text-xs text-[var(--muted)]">/categories/{category.slug}</span>,
  },
  {
    header: "Status",
    cell: (category) => (
      <Badge variant={category.active === 1 ? "success" : "muted"}>
        {category.active === 1 ? "Visible" : "Hidden"}
      </Badge>
    ),
  },
  {
    header: "Actions",
    className: "min-w-[290px]",
    cell: (category) => (
      <div className="flex flex-wrap items-center gap-2">
        <CategoryVisibilityForm category={category} />
        <details className="relative">
          <summary className="cursor-pointer rounded-lg border border-[var(--border-strong)] px-3 py-1 text-xs font-bold hover:bg-[var(--hover-bg)]">
            Edit
          </summary>
          <div className="absolute left-0 top-full z-20 mt-2 w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4 shadow-lg">
            <CategoryForm category={category} />
          </div>
        </details>
        <DeleteForm id={category.id} action={deleteCategoryAction} noun="category" />
      </div>
    ),
  },
];

async function CategoriesContent() {
  let categories: Category[];
  try {
    categories = await getCategories(true);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load categories.</p>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Add a category</CardTitle>
          <CardDescription>Categories appear on the store homepage and category page.</CardDescription>
        </CardHeader>
        <CardContent>
          <CategoryForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All categories</CardTitle>
          <CardDescription>Edit, hide or delete categories from the table.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={categories}
            getRowKey={(category) => category.id}
            empty="No categories yet. Add the first one on the left."
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Categories</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">Create and manage the categories used by products and templates.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading categories...</p>}>
        <CategoriesContent />
      </Suspense>
    </div>
  );
}
