import { euro } from "./bagDishes";
import type { BagItem } from "./useDeliveryBag";

export type PlaceId = "resort" | "yacht" | "apartment" | "residence" | "outside" | "pickup";
export type PaymentId = "cash" | "card";

export interface OrderDetails {
  fullName: string;
  phone: string;
  place: PlaceId;
  placeDetails: string;
  /** "asap" or a time like "19:30". */
  time: string;
  payment: PaymentId;
  requests: string;
}

export const PLACES: {
  id: PlaceId;
  label: string;
  orderLabel: string;
  detailsLabel: string;
  placeholder: string;
}[] = [
  {
    id: "resort",
    label: "Hotel / Resort",
    orderLabel: "Hotel / Resort",
    detailsLabel: "Hotel name and room number",
    placeholder: "e.g. hotel name, room 214",
  },
  {
    id: "yacht",
    label: "Yacht / Boat",
    orderLabel: "Marina Yacht / Mooring Berth",
    detailsLabel: "Boat name and berth number",
    placeholder: "e.g. boat name, berth 12",
  },
  {
    id: "apartment",
    label: "Apartment",
    orderLabel: "Studio / Apartment (Port Ghalib)",
    detailsLabel: "Building and apartment number",
    placeholder: "e.g. building B3, apartment 12",
  },
  {
    id: "residence",
    label: "Private villa",
    orderLabel: "Private Villa (Port Ghalib)",
    detailsLabel: "Villa number or street",
    placeholder: "e.g. villa 27",
  },
  {
    id: "outside",
    label: "Outside Port Ghalib",
    orderLabel: "Outside Port Ghalib Area",
    detailsLabel: "Your address outside Port Ghalib",
    placeholder: "e.g. hotel name or address",
  },
  {
    id: "pickup",
    label: "Marina pickup",
    orderLabel: "Marina Takeaway Pickup",
    detailsLabel: "Your spot in the marina",
    placeholder: "e.g. next to the marina gate",
  },
];

export const PAYMENTS: { id: PaymentId; label: string; hint: string; orderLabel: string }[] = [
  { id: "cash", label: "Cash", hint: "EGP, EUR or USD", orderLabel: "Cash on Delivery" },
  { id: "card", label: "Card machine", hint: "Visa or Mastercard", orderLabel: "Card Machine on Delivery" },
];

export function sanitizeText(value: string, maxLen: number): string {
  if (!value) return "";
  return value.replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g, "").trim().slice(0, maxLen);
}

export function format12Hour(time: string): string {
  const [h, m = "00"] = time.split(":");
  const hour = parseInt(h, 10);
  if (Number.isNaN(hour)) return time;
  const period = hour >= 12 ? "PM" : "AM";
  const shown = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${shown}:${m} ${period}`;
}

// Delivery runs from 5:00 PM to 1:00 AM. Later-today times are every 30 minutes,
// at least 30 minutes from now. `nowMinutes` is minutes since midnight.
const OPEN_AT = 17 * 60;
const SERVICE_LENGTH = 8 * 60;
const LEAD = 30;

export function laterSlots(nowMinutes: number): string[] {
  const sinceOpen = (nowMinutes - OPEN_AT + 1440) % 1440;
  const openNow = sinceOpen <= SERVICE_LENGTH;
  const slots: string[] = [];
  for (let s = 0; s <= SERVICE_LENGTH; s += 30) {
    if (openNow && s < sinceOpen + LEAD) continue;
    const total = (OPEN_AT + s) % 1440;
    slots.push(`${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`);
  }
  return slots;
}

const LINE = "═════════════════════════════";

export function buildOrderMessage(items: BagItem[], d: OrderDetails): string {
  const place = PLACES.find((p) => p.id === d.place) ?? PLACES[0];
  const payment = PAYMENTS.find((p) => p.id === d.payment) ?? PAYMENTS[0];
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.dish.unitPrice * i.quantity, 0);
  const requests = sanitizeText(d.requests, 250);

  let msg = `🌊 *BLUE FISH PORT GHALIB - DELIVERY ORDER* 🌊\n`;
  msg += `${LINE}\n`;
  msg += `👤 *Customer Name:* ${sanitizeText(d.fullName, 60) || "Guest"}\n`;
  msg += `📞 *WhatsApp / Phone:* ${sanitizeText(d.phone, 25) || "Not specified"}\n`;
  msg += `📍 *Delivery Zone:* ${place.orderLabel}\n`;
  msg += `🏨 *Destination Details:* ${sanitizeText(d.placeDetails, 150) || "Please ask guest"}\n`;
  msg += `⏰ *Delivery Timing:* ${
    d.time === "asap" ? "As fast as possible" : `Scheduled for: ${format12Hour(d.time)} (${d.time})`
  }\n`;
  msg += `💳 *Payment Method:* ${payment.orderLabel}\n`;
  msg += `${LINE}\n`;
  msg += `📋 *ORDER ITEMS:*\n`;
  items.forEach((item, idx) => {
    const name = sanitizeText(item.dish.orderName, 100);
    msg += `${idx + 1}. *${item.quantity}x ${name}* (${euro(item.dish.unitPrice)}) = ${euro(
      item.dish.unitPrice * item.quantity
    )}\n`;
    if (item.note) msg += `   ↳ _Note: ${sanitizeText(item.note, 120)}_\n`;
  });
  msg += `${LINE}\n`;
  msg += `🍱 *Total Dishes:* ${count}\n`;
  msg += `💰 *Subtotal:* ${euro(subtotal)}\n`;
  msg += `🚚 *Delivery in Port Ghalib:* Complimentary\n`;
  msg += `🧾 *Estimated Total:* ${euro(subtotal)}\n`;
  msg += `${LINE}\n`;
  if (requests) {
    msg += `📝 *Special Requests / Cutlery:*\n${requests}\n`;
    msg += `${LINE}\n`;
  }
  msg += `_Sent via Blue Fish Online Delivery Portal_`;
  return msg;
}
