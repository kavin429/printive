export type Role = "admin" | "customer";

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  role: Role;
};

export type UserRow = SessionUser & {
  phone: string | null;
  address: string | null;
  password_hash?: string;
  created_at?: string;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  active: number;
};

export type Template = {
  id: number;
  name: string;
  category_id: number | null;
  category_name?: string | null;
  description: string | null;
  price: string;
  image: string | null;
  active: number;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  category_id: number | null;
  template_id: number | null;
  description: string | null;
  price: string;
  stock: number;
  image: string | null;
  active: number;
};

export type OrderStatus =
  | "Pending"
  | "Packed"
  | "Shipped"
  | "Out for delivery"
  | "Delivered"
  | "Cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Packed",
  "Shipped",
  "Out for delivery",
  "Delivered",
  "Cancelled",
];

export type Order = {
  id: number;
  customer_id: number;
  total: string;
  payment_method: string;
  status: OrderStatus;
  courier: string;
  tracking_number: string | null;
  recipient_name: string;
  phone: string;
  address: string;
  note: string | null;
  placed_at: string;
  customer_name?: string;
  customer_email?: string;
  item_count?: number;
};

export type OrderItem = {
  id: number;
  order_id: number;
  product_id: number;
  name: string;
  qty: number;
  price: string;
};

export type TrackingEvent = {
  id: number;
  order_id: number;
  status: string;
  location: string | null;
  note: string | null;
  created_at: string;
};

export type CartItem = {
  productId: number;
  name: string;
  price: number;
  image: string | null;
  qty: number;
};
