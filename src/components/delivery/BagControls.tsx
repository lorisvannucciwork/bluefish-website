"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import type { BagDish } from "./bagDishes";
import { addDish, changeQuantity } from "./useDeliveryBag";
import { flyToBag } from "./flyToBag";

/** "Add to bag" while the dish is not in the bag, then − amount + (− becomes a bin at 1). */
export function DishBagControl({
  dish,
  quantity,
  label = "Add to bag",
  fly = true,
}: {
  dish: BagDish;
  quantity: number;
  label?: string;
  fly?: boolean;
}) {
  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={(e) => {
          addDish(dish.id);
          if (fly) flyToBag(e.currentTarget, dish.image);
        }}
        aria-label={`Add ${dish.orderName} to bag`}
        className="font-montserrat inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#0B203B] pl-3 pr-4 text-[14px] font-semibold text-white shadow-[0_6px_14px_-8px_rgba(11,32,59,.8)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
      >
        <Plus className="h-4 w-4" strokeWidth={2.4} />
        <span>{label}</span>
      </button>
    );
  }
  return <QuantityStepper dish={dish} quantity={quantity} />;
}

export function QuantityStepper({ dish, quantity }: { dish: BagDish; quantity: number }) {
  return (
    <div className="font-montserrat inline-flex shrink-0 items-center rounded-full bg-[#0B203B] p-1 text-white shadow-[0_6px_14px_-8px_rgba(11,32,59,.8)]">
      <button
        type="button"
        onClick={() => changeQuantity(dish.id, -1)}
        aria-label={quantity === 1 ? `Remove ${dish.orderName}` : `One less ${dish.orderName}`}
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/15"
      >
        {quantity === 1 ? <Trash2 className="h-4 w-4" /> : <Minus className="h-4 w-4" strokeWidth={2.4} />}
      </button>
      <span className="min-w-7 text-center text-[16px] font-semibold tabular-nums" aria-label={`${quantity} in bag`}>
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => changeQuantity(dish.id, 1)}
        disabled={quantity >= 99}
        aria-label={`One more ${dish.orderName}`}
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/15 disabled:opacity-40"
      >
        <Plus className="h-4 w-4" strokeWidth={2.4} />
      </button>
    </div>
  );
}
