"use server";

import { findOrderForTracking, getTrackingEvents } from "@/lib/data";
import type { Order, TrackingEvent } from "@/lib/types";

export type TrackingState =
  | { error?: string; order?: Order; events?: TrackingEvent[] }
  | undefined;

export async function trackOrderAction(_state: TrackingState, formData: FormData): Promise<TrackingState> {
  const trackingNumber = String(formData.get("trackingNumber") ?? "").trim().toUpperCase();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!trackingNumber || !email) return { error: "Enter your tracking number and email." };

  try {
    const order = await findOrderForTracking(trackingNumber, email);
    if (!order) return { error: "No order found for that tracking number and email." };
    const events = await getTrackingEvents(order.id);
    return { order, events };
  } catch {
    return { error: "Cannot reach the tracking database right now." };
  }
}
