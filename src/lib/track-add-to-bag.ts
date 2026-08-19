import { capture } from "@/lib/analytics";

export interface AddToBagEvent {
  sku: string;
  productName: string;
  brand?: string;
  category: string;
  price: number;
  sizeSelected?: string | null;
  color?: string | null;
  quantity?: number;
}

/** Single entry point for the "add_to_bag" PostHog event across all PDPs. */
export function trackAddToBag(event: AddToBagEvent): void {
  const properties: Record<string, unknown> = {
    sku: event.sku,
    product_name: event.productName,
    category: event.category,
    price: event.price,
    quantity: event.quantity ?? 1,
  };

  if (event.brand) properties["brand"] = event.brand;
  if (event.sizeSelected) properties["size_selected"] = event.sizeSelected;
  if (event.color) properties["color"] = event.color;

  capture("add_to_bag", properties);
}
