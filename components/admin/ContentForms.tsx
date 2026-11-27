"use client";

import { useActionState } from "react";
import {
  addCategoryAction,
  addTemplateAction,
  setCategoryActiveAction,
  setProductActiveAction,
  setTemplateActiveAction,
  updateCategoryAction,
  updateProductAction,
  updateTemplateAction,
  type AdminState,
} from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Category, Product, Template } from "@/lib/types";

function Feedback({ state }: { state: AdminState }) {
  if (!state?.error && !state?.message) return null;
  return (
    <p
      role={state?.error ? "alert" : "status"}
      className={`text-sm font-semibold ${state?.error ? "text-[var(--danger-ink)]" : "text-[var(--success-ink)]"}`}
    >
      {state?.error ?? state?.message}
    </p>
  );
}

type Action = (state: AdminState, formData: FormData) => Promise<AdminState>;

function VisibilityForm({ id, active, action, noun }: { id: number; active: number; action: Action; noun: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="active" value={active ? "0" : "1"} />
      <Button type="submit" size="sm" variant={active ? "secondary" : "success"} disabled={pending}>
        {pending ? "Saving..." : active ? `Hide ${noun}` : `Show ${noun}`}
      </Button>
      <Feedback state={state} />
    </form>
  );
}

export function DeleteForm({ id, action, noun }: { id: number; action: Action; noun: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(`Delete this ${noun}? This cannot be undone.`)) event.preventDefault();
      }}
      className="flex items-center gap-2"
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" size="sm" variant="danger" disabled={pending}>
        {pending ? "Deleting..." : `Delete`}
      </Button>
      <Feedback state={state} />
    </form>
  );
}

export function CategoryForm({ category }: { category?: Category }) {
  const action = category ? updateCategoryAction : addCategoryAction;
  const [state, formAction, pending] = useActionState(action, undefined);
  const prefix = category?.id ?? "new";

  return (
    <form action={formAction} className="space-y-3">
      {category && <input type="hidden" name="id" value={category.id} />}
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm font-bold" htmlFor={`category-name-${prefix}`}>Name</label>
          <Input id={`category-name-${prefix}`} name="name" required defaultValue={category?.name ?? ""} className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`category-slug-${prefix}`}>Link (optional)</label>
          <Input id={`category-slug-${prefix}`} name="slug" placeholder="planners" defaultValue={category?.slug ?? ""} className="mt-1" />
        </div>
      </div>
      <div>
        <label className="text-sm font-bold" htmlFor={`category-description-${prefix}`}>Description</label>
        <Textarea id={`category-description-${prefix}`} name="description" rows={2} defaultValue={category?.description ?? ""} className="mt-1" />
      </div>
      <div>
        <label className="text-sm font-bold" htmlFor={`category-image-${prefix}`}>Image path (optional)</label>
        <Input id={`category-image-${prefix}`} name="image" placeholder="/cat-planners.jpg" defaultValue={category?.image ?? ""} className="mt-1" />
      </div>
      {category && (
        <label className="flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" name="active" defaultChecked={category.active === 1} />
          Visible in the store
        </label>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : category ? "Save category" : "Add category"}
        </Button>
        <Feedback state={state} />
      </div>
    </form>
  );
}

export function CategoryVisibilityForm({ category }: { category: Category }) {
  return <VisibilityForm id={category.id} active={category.active} action={setCategoryActiveAction} noun="category" />;
}

export function TemplateForm({ categories, template }: { categories: Category[]; template?: Template }) {
  const action = template ? updateTemplateAction : addTemplateAction;
  const [state, formAction, pending] = useActionState(action, undefined);
  const prefix = template?.id ?? "new";

  return (
    <form action={formAction} className="space-y-3">
      {template && <input type="hidden" name="id" value={template.id} />}
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm font-bold" htmlFor={`template-name-${prefix}`}>Name</label>
          <Input id={`template-name-${prefix}`} name="name" required defaultValue={template?.name ?? ""} className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`template-category-${prefix}`}>Category</label>
          <Select id={`template-category-${prefix}`} name="categoryId" required defaultValue={template?.category_id ?? ""} className="mt-1">
            <option value="" disabled>Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </Select>
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`template-price-${prefix}`}>Fixed price (Rs.)</label>
          <Input
            id={`template-price-${prefix}`}
            name="price"
            type="number"
            min="0"
            step="0.01"
            required
            defaultValue={template?.price ?? ""}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`template-image-${prefix}`}>Image path (optional)</label>
          <Input id={`template-image-${prefix}`} name="image" placeholder="/cat-cards.jpg" defaultValue={template?.image ?? ""} className="mt-1" />
        </div>
      </div>
      <div>
        <label className="text-sm font-bold" htmlFor={`template-description-${prefix}`}>Description</label>
        <Textarea id={`template-description-${prefix}`} name="description" rows={2} defaultValue={template?.description ?? ""} className="mt-1" />
      </div>
      {template && (
        <label className="flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" name="active" defaultChecked={template.active === 1} />
          Visible in the store
        </label>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : template ? "Save template" : "Add template"}
        </Button>
        <Feedback state={state} />
      </div>
    </form>
  );
}

export function TemplateVisibilityForm({ template }: { template: Template }) {
  return <VisibilityForm id={template.id} active={template.active} action={setTemplateActiveAction} noun="template" />;
}

export function ProductForm({ categories, templates, product }: { categories: Category[]; templates: Template[]; product: Product }) {
  const [state, action, pending] = useActionState(updateProductAction, undefined);

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="id" value={product.id} />
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm font-bold" htmlFor={`edit-product-name-${product.id}`}>Name</label>
          <Input id={`edit-product-name-${product.id}`} name="name" required defaultValue={product.name} className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`edit-product-category-${product.id}`}>Category</label>
          <Select id={`edit-product-category-${product.id}`} name="categoryId" required defaultValue={product.category_id ?? ""} className="mt-1">
            <option value="" disabled>Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </Select>
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`edit-product-template-${product.id}`}>Template (optional)</label>
          <Select id={`edit-product-template-${product.id}`} name="templateId" defaultValue={product.template_id ?? ""} className="mt-1">
            <option value="">No template</option>
            {templates.map((template) => (
              <option key={template.id} value={template.id}>{template.name}</option>
            ))}
          </Select>
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`edit-product-price-${product.id}`}>Fixed price (Rs.)</label>
          <Input
            id={`edit-product-price-${product.id}`}
            name="price"
            type="number"
            min="0"
            step="0.01"
            required
            defaultValue={product.price}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`edit-product-stock-${product.id}`}>Stock</label>
          <Input
            id={`edit-product-stock-${product.id}`}
            name="stock"
            type="number"
            min="0"
            step="1"
            required
            defaultValue={product.stock}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor={`edit-product-image-${product.id}`}>Image path (optional)</label>
          <Input id={`edit-product-image-${product.id}`} name="image" placeholder="/your-image.jpg" defaultValue={product.image ?? ""} className="mt-1" />
        </div>
      </div>
      <div>
        <label className="text-sm font-bold" htmlFor={`edit-product-description-${product.id}`}>Description</label>
        <Textarea id={`edit-product-description-${product.id}`} name="description" rows={2} defaultValue={product.description ?? ""} className="mt-1" />
      </div>
      <label className="flex items-center gap-2 text-sm font-bold">
        <input type="checkbox" name="active" defaultChecked={product.active === 1} />
        Visible in the shop
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>{pending ? "Saving..." : "Save product"}</Button>
        <Feedback state={state} />
      </div>
    </form>
  );
}

export function ProductVisibilityForm({ product }: { product: Product }) {
  return <VisibilityForm id={product.id} active={product.active} action={setProductActiveAction} noun="product" />;
}
