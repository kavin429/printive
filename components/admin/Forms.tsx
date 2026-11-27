"use client";

import { useActionState } from "react";
import {
  addProductAction,
  addTrackingEventAction,
  updateOrderStatusAction,
  updateStockAction,
  type AdminState,
} from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ORDER_STATUSES, type Category, type OrderStatus, type Product, type Template } from "@/lib/types";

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

export function AddProductForm({ categories, templates }: { categories: Category[]; templates: Template[] }) {
  const [state, action, pending] = useActionState(addProductAction, undefined);

  return (
    <form action={action} className="space-y-4">
      {categories.length === 0 && (
        <p className="rounded-xl bg-[var(--danger-bg)] px-3 py-2 text-sm font-semibold text-[var(--danger-ink)]">
          Add a category first in Admin → Categories.
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-sm font-bold" htmlFor="product-name">Name</label>
          <Input id="product-name" name="name" required className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor="product-category-id">Category</label>
          <Select
            id="product-category-id"
            name="categoryId"
            required
            defaultValue=""
            className="mt-1"
            disabled={categories.length === 0}
          >
            <option value="" disabled>Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </Select>
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor="product-template-id">Template (optional)</label>
          <Select id="product-template-id" name="templateId" defaultValue="" className="mt-1">
            <option value="">No template</option>
            {templates.map((template) => (
              <option key={template.id} value={template.id}>{template.name}</option>
            ))}
          </Select>
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor="product-price">Fixed price (Rs.)</label>
          <Input id="product-price" name="price" type="number" min="0" step="0.01" required className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor="product-stock">Stock</label>
          <Input id="product-stock" name="stock" type="number" min="0" step="1" required className="mt-1" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-bold" htmlFor="product-image">Image path (optional)</label>
          <Input id="product-image" name="image" placeholder="/your-image.jpg" className="mt-1" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-bold" htmlFor="product-description">Description</label>
          <Textarea id="product-description" name="description" rows={2} className="mt-1" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending || categories.length === 0}>
          {pending ? "Adding..." : "Add product"}
        </Button>
        <Feedback state={state} />
      </div>
    </form>
  );
}

export function StockForm({ product }: { product: Product }) {
  const [state, action, pending] = useActionState(updateStockAction, undefined);

  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={product.id} />
      <label className="sr-only" htmlFor={`stock-${product.id}`}>New stock for {product.name}</label>
      <Input
        id={`stock-${product.id}`}
        name="stock"
        type="number"
        min="0"
        defaultValue={product.stock}
        className="h-8 w-20 px-2 text-xs"
      />
      <Button type="submit" size="sm" variant="secondary" disabled={pending}>
        {pending ? "Saving..." : "Save"}
      </Button>
      <Feedback state={state} />
    </form>
  );
}

export function OrderStatusForm({ orderId, currentStatus }: { orderId: number; currentStatus: OrderStatus }) {
  const [state, action, pending] = useActionState(updateOrderStatusAction, undefined);

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="id" value={orderId} />
      <div>
        <label className="text-sm font-bold" htmlFor="order-status">Order status</label>
        <Select id="order-status" name="status" defaultValue={currentStatus} className="mt-1">
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </Select>
      </div>
      <div>
        <label className="text-sm font-bold" htmlFor="status-location">Location (optional)</label>
        <Input id="status-location" name="location" placeholder="e.g. Colombo Hub" className="mt-1" />
      </div>
      <div>
        <label className="text-sm font-bold" htmlFor="status-note">Note (optional)</label>
        <Input id="status-note" name="note" className="mt-1" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>{pending ? "Saving..." : "Update status"}</Button>
        <Feedback state={state} />
      </div>
    </form>
  );
}

export function TrackingEventForm({ orderId }: { orderId: number }) {
  const [state, action, pending] = useActionState(addTrackingEventAction, undefined);

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="id" value={orderId} />
      <div>
        <label className="text-sm font-bold" htmlFor="event-status">Update title</label>
        <Input id="event-status" name="status" required placeholder="e.g. Out for delivery" className="mt-1" />
      </div>
      <div>
        <label className="text-sm font-bold" htmlFor="event-location">Location</label>
        <Input id="event-location" name="location" className="mt-1" />
      </div>
      <div>
        <label className="text-sm font-bold" htmlFor="event-note">Note</label>
        <Input id="event-note" name="note" className="mt-1" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>{pending ? "Adding..." : "Add update"}</Button>
        <Feedback state={state} />
      </div>
    </form>
  );
}
