import { Suspense } from "react";
import { deleteTemplateAction } from "@/app/actions/admin";
import { DeleteForm, TemplateForm, TemplateVisibilityForm } from "@/components/admin/ContentForms";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategories, getTemplates } from "@/lib/data";
import { money } from "@/lib/format";
import type { Category, Template } from "@/lib/types";

export const instant = false;

function columns(categories: Category[]): DataTableColumn<Template>[] {
  return [
    {
      header: "Name",
      cell: (template) => (
        <div className="min-w-[150px]">
          <p className="font-bold">{template.name}</p>
          {template.description && <p className="mt-0.5 text-xs text-[var(--muted)]">{template.description}</p>}
        </div>
      ),
    },
    {
      header: "Category",
      cell: (template) => template.category_name ?? "Uncategorised",
    },
    {
      header: "Fixed price",
      cell: (template) => <span className="font-black text-[var(--accent)]">{money(template.price)}</span>,
    },
    {
      header: "Status",
      cell: (template) => (
        <Badge variant={template.active === 1 ? "success" : "muted"}>
          {template.active === 1 ? "Visible" : "Hidden"}
        </Badge>
      ),
    },
    {
      header: "Actions",
      className: "min-w-[290px]",
      cell: (template) => (
        <div className="flex flex-wrap items-center gap-2">
          <TemplateVisibilityForm template={template} />
          <details className="relative">
            <summary className="cursor-pointer rounded-lg border border-[var(--border-strong)] px-3 py-1 text-xs font-bold hover:bg-[var(--hover-bg)]">
              Edit
            </summary>
            <div className="absolute left-0 top-full z-20 mt-2 w-[400px] rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4 shadow-lg">
              <TemplateForm categories={categories} template={template} />
            </div>
          </details>
          <DeleteForm id={template.id} action={deleteTemplateAction} noun="template" />
        </div>
      ),
    },
  ];
}

async function TemplatesContent() {
  let categories: Category[];
  let templates: Template[];
  try {
    [categories, templates] = await Promise.all([getCategories(true), getTemplates(true)]);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load templates.</p>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[400px_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Add a template</CardTitle>
          <CardDescription>Templates have a fixed price used in quote requests.</CardDescription>
        </CardHeader>
        <CardContent>
          {categories.length === 0 ? (
            <p className="rounded-xl bg-[var(--danger-bg)] px-3 py-2 text-sm font-semibold text-[var(--danger-ink)]">
              Add a category first in Admin → Categories.
            </p>
          ) : (
            <TemplateForm categories={categories} />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All templates</CardTitle>
          <CardDescription>Edit, hide or delete templates from the table.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns(categories)}
            data={templates}
            getRowKey={(template) => template.id}
            empty="No templates yet. Add the first one on the left."
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminTemplatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Templates</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">Create digital templates with fixed prices for quote requests.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading templates...</p>}>
        <TemplatesContent />
      </Suspense>
    </div>
  );
}
