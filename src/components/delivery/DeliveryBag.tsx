"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Copy,
  Home,
  Hotel,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  Plus,
  Sailboat,
  Utensils,
  X,
  type LucideIcon,
} from "lucide-react";
import { DELIVERY_PHONE, DELIVERY_PHONE_INTL, DELIVERY_WHATSAPP_CLEAN } from "@/data/deliveryData";
import { euro } from "./bagDishes";
import { NOTE_MAX, clearBag, setDishNote, useDeliveryBag, type BagItem } from "./useDeliveryBag";
import { QuantityStepper } from "./BagControls";
import { EmptyCloth, FishSeal, FuroshikiIcon, PaperCrane, SentStamp, SheetScene } from "./BagArt";
import { KANJI_ROW } from "./kanji";
import { carryBagToNav } from "./craneCarry";
import {
  PAYMENTS,
  PLACES,
  buildOrderMessage,
  format12Hour,
  laterSlots,
  type OrderDetails,
  type PlaceId,
} from "./orderMessage";

const PLACE_ICONS: Record<PlaceId, LucideIcon> = {
  resort: Hotel,
  yacht: Sailboat,
  apartment: Building2,
  residence: Home,
  outside: MapPin,
  pickup: Utensils,
};

type Step = "dishes" | "details" | "sent";
type Errors = { fullName?: boolean; placeDetails?: boolean; time?: boolean };

function minutesNow() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers or pages without clipboard access.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

const OPEN_EVENT = "bluefish:open-delivery-bag";

/** Opens the bag from anywhere on the Delivery page. */
export function openDeliveryBag() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

// The empty spot in the top bar (Navbar.tsx) where the bag goes when the order bar is hidden.
// Read through useSyncExternalStore: nothing on the server, the element in the browser.
const noSubscribe = () => () => {};
const findNavSlot = () => document.getElementById("bag-nav-slot");
const noNavSlot = () => null;

function openWhatsApp(message: string) {
  window.open(`https://wa.me/${DELIVERY_WHATSAPP_CLEAN}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

const labelCls = "block text-[15px] font-semibold text-[#0B203B]";
const hintCls = "ml-1 text-[13px] font-normal text-[#5F7690]";
const errorCls = "mt-2 text-[14px] font-medium text-[#B42F17]";
const inputCls = (bad?: boolean) =>
  `mt-2 block w-full select-text rounded-2xl border bg-white px-4 text-[16px] text-[#0B203B] outline-none transition-shadow placeholder:text-[#8A9BB0] focus:border-[#0084D1] focus:ring-4 focus:ring-[#0084D1]/15 ${
    bad ? "border-[#C8371D] ring-4 ring-[#C8371D]/10" : "border-[#E1D3BF]"
  }`;
const chipCls = (on: boolean) =>
  `cursor-pointer rounded-2xl border transition-colors ${
    on
      ? "border-[#0B203B] bg-[#0B203B] text-white shadow-[0_8px_18px_-12px_rgba(11,32,59,.9)]"
      : "border-[#E1D3BF] bg-white text-[#0B203B] hover:border-[#0B203B]/40"
  }`;

export default function DeliveryBag() {
  const { items, count, subtotal } = useDeliveryBag();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("dishes");
  const [details, setDetails] = useState<OrderDetails>({
    fullName: "",
    phone: "",
    place: "resort",
    placeDetails: "",
    time: "asap",
    payment: "cash",
    requests: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  // Minutes since midnight, read when the bag opens: decides which later times are left today.
  const [clock, setClock] = useState(0);
  const [noteFor, setNoteFor] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  // The guest hid the order bar: the bag sits in the top bar instead. `flying` while the crane carries it up.
  const [docked, setDocked] = useState(false);
  const [flying, setFlying] = useState(false);

  const pillRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const pillBagRef = useRef<HTMLSpanElement>(null);
  const dockRef = useRef<HTMLButtonElement>(null);
  const dockBagRef = useRef<HTMLSpanElement>(null);
  const stopFlight = useRef<(() => void) | null>(null);
  const navSlot = useSyncExternalStore(noSubscribe, findNavSlot, noNavSlot);

  // Once the bag is empty, the next order starts with the bar at the bottom again.
  if (docked && count === 0) {
    setDocked(false);
    setFlying(false);
  }

  const view: Step | "empty" = step === "sent" ? "sent" : items.length === 0 ? "empty" : step;
  const slots = laterSlots(clock);
  const place = PLACES.find((p) => p.id === details.place) ?? PLACES[0];

  const openBag = () => {
    setClock(minutesNow());
    setStep((s) => (s === "sent" ? "dishes" : s));
    setOpen(true);
  };

  const closeBag = () => {
    setOpen(false);
    setConfirmClear(false);
    setNoteFor(null);
  };

  const goTo = (next: Step) => {
    setStep(next);
    scrollRef.current?.scrollTo({ top: 0 });
  };

  const update = <K extends keyof OrderDetails>(key: K, value: OrderDetails[K]) => {
    setDetails((d) => ({ ...d, [key]: value }));
    if (key === "fullName" && errors.fullName && String(value).trim()) setErrors((e) => ({ ...e, fullName: false }));
    if (key === "placeDetails" && errors.placeDetails && String(value).trim())
      setErrors((e) => ({ ...e, placeDetails: false }));
    if (key === "time") setErrors((e) => ({ ...e, time: false }));
  };

  const send = () => {
    if (!items.length) return;
    const now = minutesNow();
    const found: Errors = {};
    if (!details.fullName.trim()) found.fullName = true;
    if (!details.placeDetails.trim()) found.placeDetails = true;
    if (details.time !== "asap" && !laterSlots(now).includes(details.time)) found.time = true;
    if (found.fullName || found.placeDetails || found.time) {
      setErrors(found);
      setClock(now);
      setStep("details");
      const first = found.fullName ? "bag-name" : found.placeDetails ? "bag-place-details" : "bag-time";
      requestAnimationFrame(() => {
        const el = document.getElementById(first);
        el?.scrollIntoView({ block: "center", behavior: "smooth" });
        el?.focus({ preventScroll: true });
      });
      return;
    }
    setErrors({});
    const message = buildOrderMessage(items, details);
    setSentMessage(message);
    setStep("sent");
    scrollRef.current?.scrollTo({ top: 0 });
    clearBag();
    openWhatsApp(message);
  };

  const copyOrder = async () => {
    const text = sentMessage ?? (items.length ? buildOrderMessage(items, details) : "");
    if (!text) return;
    if (await copyToClipboard(text)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  // Hide the bar: a crane carries the bag up to the top bar (no flight for reduced motion).
  const hideBar = () => {
    const bag = pillBagRef.current;
    stopFlight.current?.();
    stopFlight.current = null;
    if (bag && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFlying(true);
      stopFlight.current = carryBagToNav({
        bag,
        getTarget: () => dockBagRef.current,
        onLand: () => setFlying(false),
      });
    }
    setDocked(true);
    requestAnimationFrame(() => dockRef.current?.focus({ preventScroll: true }));
  };

  // Leaving the page mid-flight: take the crane away.
  useEffect(() => {
    const flight = stopFlight;
    return () => flight.current?.();
  }, []);

  const startNote = (item: BagItem) => {
    setNoteFor(item.id);
    setNoteDraft(item.note ?? "");
  };
  const saveNote = () => {
    if (noteFor) setDishNote(noteFor, noteDraft);
    setNoteFor(null);
  };

  // Other buttons on the page can open the bag too.
  useEffect(() => {
    const onOpen = () => {
      setClock(minutesNow());
      setStep((s) => (s === "sent" ? "dishes" : s));
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // Lock the page behind the open bag.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Focus the close button on open, and go back to the bag button (bar or top bar) on close.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const frame = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
      return () => cancelAnimationFrame(frame);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      // The bag in the top bar exists only while the bar is hidden and the bag has dishes.
      (dockRef.current ?? pillRef.current)?.focus({ preventScroll: true });
    }
  }, [open]);

  // Esc closes (the clear question first, then a note, then the bag). Tab stays inside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (confirmClear) setConfirmClear(false);
        else if (noteFor) setNoteFor(null);
        else {
          setOpen(false);
          setNoteFor(null);
        }
        return;
      }
      if (e.key !== "Tab") return;
      const root = confirmClear ? document.getElementById("bag-clear-dialog") : sheetRef.current;
      if (!root) return;
      const focusable = [
        ...root.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input, textarea, [tabindex]:not([tabindex="-1"])'
        ),
      ].filter((el) => el.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!root.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, confirmClear, noteFor]);

  const showPill = count > 0 && !open && !docked;

  return (
    <>
      {/* ───────────── Bag button: a furoshiki bundle on a bar printed with Japanese letters ───────────── */}
      <aside
        aria-label="Delivery bag preview"
        inert={!showPill}
        className={`fixed inset-x-3 bottom-[max(0.875rem,env(safe-area-inset-bottom))] z-40 transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:inset-x-auto sm:right-6 sm:w-[25rem] ${
          showPill ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0"
        }`}
      >
        <button
          ref={pillRef}
          type="button"
          onClick={openBag}
          style={{ backgroundImage: KANJI_ROW }}
          className="bag-kanji font-montserrat group flex w-full cursor-pointer items-center gap-3 rounded-full py-2 pl-2 pr-2 text-left shadow-[0_18px_40px_-14px_rgba(11,32,59,.75),0_0_0_1px_rgba(255,255,255,.08)_inset] outline-none focus-visible:ring-4 focus-visible:ring-[#0084D1]/50"
        >
          <span
            data-bag-target={docked ? undefined : ""}
            className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#F5EFE7]"
          >
            <span ref={pillBagRef} className={`block h-10 w-10 ${flying ? "opacity-0" : ""}`}>
              <FuroshikiIcon className="h-10 w-10" />
            </span>
            <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 -rotate-[8deg] place-items-center rounded-[7px] bg-[#C8371D] px-1 text-[13px] font-bold text-white ring-2 ring-[#0B203B]">
              {count}
            </span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-medium tracking-wide text-[#E7D9C4]">
              Your order · {plural(count, "item")}
            </span>
            <span className="font-arapey block text-[23px] leading-tight text-white">{euro(subtotal)}</span>
          </span>
          <span className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#F5EFE7] px-4 text-[15px] font-semibold text-[#0B203B] transition-transform duration-200 group-hover:translate-x-0.5">
            View bag
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
        {navSlot && (
          <button
            type="button"
            onClick={hideBar}
            aria-label="Hide order bar"
            className="group/hide font-montserrat absolute bottom-full left-1/2 -mb-px flex h-11 -translate-x-1/2 cursor-pointer items-end outline-none"
          >
            <span className="bag-hide-tab relative inline-flex h-[30px] items-center gap-1 rounded-t-[14px] bg-[#0B203B] px-3.5 text-[12.5px] font-semibold tracking-wide text-[#E7D9C4] transition-colors group-hover/hide:text-white group-focus-visible/hide:ring-4 group-focus-visible/hide:ring-[#0084D1]/50">
              Hide
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        )}
      </aside>

      {/* ───────────── The bag in the top bar, next to the menu button, once the bar is hidden ───────────── */}
      {navSlot &&
        docked &&
        count > 0 &&
        createPortal(
          <button
            ref={dockRef}
            type="button"
            onClick={openBag}
            data-bag-target={flying ? undefined : ""}
            aria-label={`Open your order: ${plural(count, "item")}, ${euro(subtotal)}`}
            className="group relative grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-4 focus-visible:ring-[#0084D1]/40"
          >
            <span
              aria-hidden="true"
              data-arriving={flying ? "" : undefined}
              className="bag-dock-ring absolute inset-0 rounded-full bg-[#F5EFE7] shadow-[0_6px_14px_-6px_rgba(11,32,59,.55)] ring-1 ring-[#0B203B]/15 transition-[scale] duration-200 group-hover:scale-105"
            />
            <span ref={dockBagRef} className={`relative block h-8 w-8 ${flying ? "opacity-0" : ""}`}>
              <FuroshikiIcon className="h-8 w-8" />
            </span>
            {!flying && (
              <span
                aria-hidden="true"
                className="bag-dock-badge font-montserrat absolute -right-1.5 -top-1.5 grid h-5 min-w-5 -rotate-[8deg] place-items-center rounded-[6px] bg-[#C8371D] px-1 text-[11px] font-bold leading-none text-white ring-2 ring-white"
              >
                {count}
              </span>
            )}
          </button>,
          navSlot
        )}

      {/* ───────────── The open bag: bottom sheet on phones, side panel on bigger screens ───────────── */}
      <div
        className={`bag-layer fixed inset-0 z-[70] ${
          open ? "visible" : "invisible transition-[visibility] duration-500"
        }`}
        inert={!open}
        data-open={open ? "" : undefined}
      >
        <div
          className={`absolute inset-0 bg-[#0B203B]/55 transition-opacity duration-500 md:backdrop-blur-[2px] ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeBag}
          aria-hidden="true"
        />
        <section
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bag-title"
          className={`bag-sheet font-montserrat absolute inset-x-0 bottom-0 flex flex-col overflow-hidden rounded-t-[28px] bg-[#FBF7F0] shadow-[0_-20px_60px_-20px_rgba(11,32,59,.6)] transition-[translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:inset-x-auto md:right-0 md:top-0 md:h-full md:w-[30rem] md:rounded-l-[28px] md:rounded-tr-none ${
            open ? "translate-y-0 md:translate-x-0" : "max-md:translate-y-full md:translate-x-full"
          }`}
        >
          {/* Header picture */}
          <header className="bag-head relative h-[150px] shrink-0 overflow-hidden text-white">
            <SheetScene className="absolute inset-0 h-full w-full" />
            <div className="bag-head-row relative flex items-start justify-between gap-3 px-5 pt-5">
              <div className="min-w-0">
                <p className="bag-head-extra text-[12px] font-semibold uppercase tracking-[0.22em] text-[#E7D9C4]">
                  Blue Fish · Delivery
                </p>
                <h2 id="bag-title" className="bag-head-title font-arapey mt-1 text-[32px] leading-none">
                  {view === "sent" ? "Order sent" : "Your order"}
                </h2>
                <p className="bag-head-extra mt-2 text-[14px] text-white/85">
                  {view === "sent"
                    ? "Thank you!"
                    : view === "empty"
                    ? "Nothing in the bag yet"
                    : `${plural(count, "item")} · ${euro(subtotal)}`}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeBag}
                aria-label="Close your order"
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/15 text-white outline-none backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:ring-4 focus-visible:ring-white/40"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Steps */}
          {(view === "dishes" || view === "details") && (
            <nav aria-label="Order steps" className="grid shrink-0 grid-cols-2 gap-2 px-5 pb-2">
              {(
                [
                  ["dishes", "Your dishes"],
                  ["details", "Delivery details"],
                ] as const
              ).map(([key, label], i) => {
                const active = view === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => goTo(key)}
                    aria-current={active ? "step" : undefined}
                    className={`relative flex h-11 cursor-pointer items-center gap-2 rounded-xl px-1 text-left text-[14px] font-semibold transition-colors ${
                      active ? "text-[#0B203B]" : "text-[#5F7690] hover:text-[#0B203B]"
                    }`}
                  >
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-[7px] text-[13px] font-bold ${
                        active ? "bg-[#C8371D] text-white" : "bg-[#EDE3D4] text-[#5F7690]"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="truncate">{label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-1 bottom-0 h-[3px] rounded-full transition-colors ${
                        active ? "bg-[#C8371D]" : "bg-[#E7D9C4]"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          )}

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 pt-4">
            {view === "empty" && (
              <div className="py-8 text-center">
                <EmptyCloth className="mx-auto w-44" />
                <h3 className="font-arapey mt-4 text-[27px] text-[#0B203B]">Your bag is empty</h3>
                <p className="mx-auto mt-2 max-w-[18rem] text-[16px] leading-relaxed text-[#4c6f92]">
                  Add sushi, rolls or seafood from the menu. They will wait for you here.
                </p>
                <button
                  type="button"
                  onClick={closeBag}
                  className="mt-6 inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#0B203B] px-6 text-[16px] font-semibold text-white"
                >
                  Browse the menu
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {view === "dishes" && (
              <>
                {/* Order slip */}
                <div className="rounded-[22px] border border-[#E7D9C4] bg-white shadow-[0_14px_30px_-22px_rgba(11,32,59,.45)]">
                  <div className="flex items-center justify-between px-4 pb-1 pt-3">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#A86F3E]">Order slip</span>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      className="-mr-2 h-10 cursor-pointer rounded-xl px-2 text-[14px] font-semibold text-[#B42F17] hover:bg-[#C8371D]/[0.07]"
                    >
                      Clear bag
                    </button>
                  </div>
                  <ul className="divide-y divide-dashed divide-[#E3D3BC]">
                    {items.map((item) => (
                      <li key={item.id} className="px-4 py-4">
                        <div className="flex gap-3.5">
                          <div className="min-w-0 flex-1">
                            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#A86F3E]">
                              {item.dish.section}
                            </p>
                            <h3 className="font-arapey text-[20px] leading-snug text-[#0B203B]">{item.dish.title}</h3>
                            <p className="text-[14px] text-[#5F7690]">{euro(item.dish.unitPrice)} each</p>
                          </div>
                          <p className="font-arapey shrink-0 text-[20px] leading-snug text-[#0B203B]">
                            {euro(item.dish.unitPrice * item.quantity)}
                          </p>
                        </div>

                        {item.note && noteFor !== item.id && (
                          <p className="mt-3 rounded-r-xl border-l-[3px] border-[#C68B59] bg-[#FBF3E6] px-3 py-2 text-[14px] text-[#0B203B]">
                            <span className="font-semibold">Note:</span> {item.note}
                          </p>
                        )}

                        {noteFor === item.id ? (
                          <div className="mt-3">
                            <label htmlFor={`note-${item.id}`} className="sr-only">
                              Note for {item.dish.orderName}
                            </label>
                            <div className="flex gap-2">
                              <input
                                id={`note-${item.id}`}
                                autoFocus
                                value={noteDraft}
                                maxLength={NOTE_MAX}
                                onChange={(e) => setNoteDraft(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    saveNote();
                                  }
                                }}
                                placeholder="e.g. no wasabi, sauce on the side"
                                className={`${inputCls()} mt-0 h-11 min-w-0 flex-1`}
                              />
                              <button
                                type="button"
                                onClick={saveNote}
                                className="h-11 shrink-0 cursor-pointer rounded-2xl bg-[#0B203B] px-4 text-[15px] font-semibold text-white"
                              >
                                Save
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => setNoteFor(null)}
                              className="mt-1 h-9 cursor-pointer text-[14px] font-medium text-[#5F7690] hover:text-[#0B203B]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="mt-3 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => startNote(item)}
                              className="-ml-2 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl px-2 text-[14px] font-medium text-[#4c6f92] hover:text-[#0B203B]"
                            >
                              <Pencil className="h-4 w-4" />
                              {item.note ? "Edit note" : "Add a note"}
                            </button>
                            <QuantityStepper dish={item.dish} quantity={item.quantity} />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={closeBag}
                  className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-dashed border-[#0B203B]/30 text-[15px] font-semibold text-[#0B203B] transition-colors hover:bg-white"
                >
                  <Plus className="h-4 w-4" />
                  Add more dishes
                </button>

                {/* Bill */}
                <div className="mt-6 drop-shadow-[0_10px_14px_rgba(11,32,59,.08)]">
                  <div className="rounded-t-[22px] bg-white px-5 pb-4 pt-5">
                    <div className="flex items-center justify-between text-[15px] text-[#4c6f92]">
                      <span>Dishes ({count})</span>
                      <span className="tabular-nums">{euro(subtotal)}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[15px] text-[#4c6f92]">
                      <span>Delivery in Port Ghalib</span>
                      <span className="font-semibold text-[#0E7A4F]">Complimentary</span>
                    </div>
                    <div className="my-4 border-t-[1.5px] border-dashed border-[#E3D3BC]" />
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#A86F3E]">
                          Estimated total
                        </p>
                        <p className="font-arapey text-[34px] leading-none text-[#0B203B]">{euro(subtotal)}</p>
                      </div>
                      <FishSeal className="h-14 w-14 shrink-0 -rotate-[10deg]" />
                    </div>
                    <p className="mt-4 text-[13px] leading-relaxed text-[#5F7690]">
                      Prices include all taxes. No service charge on delivery. You pay when your order arrives.
                    </p>
                  </div>
                  <div className="bag-scallop h-3" aria-hidden="true" />
                </div>
              </>
            )}

            {view === "details" && (
              <div className="space-y-7">
                <div>
                  <label htmlFor="bag-name" className={labelCls}>
                    Your name <span className="text-[#B42F17]">*</span>
                  </label>
                  <input
                    id="bag-name"
                    type="text"
                    autoComplete="name"
                    value={details.fullName}
                    maxLength={60}
                    onChange={(e) => update("fullName", e.target.value)}
                    placeholder="Full name"
                    aria-invalid={errors.fullName || undefined}
                    aria-describedby={errors.fullName ? "bag-name-error" : undefined}
                    className={`${inputCls(errors.fullName)} h-12`}
                  />
                  {errors.fullName && (
                    <p id="bag-name-error" className={errorCls}>
                      Please write your name.
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="bag-phone" className={labelCls}>
                    Phone or WhatsApp <span className={hintCls}>(optional)</span>
                  </label>
                  <input
                    id="bag-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={details.phone}
                    maxLength={25}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+20 ..."
                    className={`${inputCls()} h-12`}
                  />
                </div>

                <fieldset>
                  <legend className={labelCls}>Where are you?</legend>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {PLACES.map((p) => {
                      const Icon = PLACE_ICONS[p.id];
                      const on = details.place === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => update("place", p.id)}
                          className={`${chipCls(on)} relative flex min-h-[78px] flex-col items-center justify-center gap-1.5 px-1 py-2 text-center text-[13px] font-semibold leading-tight`}
                        >
                          <Icon className={`h-5 w-5 ${on ? "text-[#F2A65A]" : "text-[#4c6f92]"}`} />
                          {p.label}
                          {on && (
                            <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-[3px] bg-[#C8371D]" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="bag-place-details" className={labelCls}>
                    {place.detailsLabel} <span className="text-[#B42F17]">*</span>
                  </label>
                  <input
                    id="bag-place-details"
                    type="text"
                    value={details.placeDetails}
                    maxLength={150}
                    onChange={(e) => update("placeDetails", e.target.value)}
                    placeholder={place.placeholder}
                    aria-invalid={errors.placeDetails || undefined}
                    aria-describedby={errors.placeDetails ? "bag-place-error" : undefined}
                    className={`${inputCls(errors.placeDetails)} h-12`}
                  />
                  {errors.placeDetails && (
                    <p id="bag-place-error" className={errorCls}>
                      Please tell us where to bring your order.
                    </p>
                  )}
                </div>

                <fieldset>
                  <legend className={labelCls}>When</legend>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      aria-pressed={details.time === "asap"}
                      onClick={() => update("time", "asap")}
                      className={`${chipCls(details.time === "asap")} min-h-12 px-2 py-1.5 text-[14px] font-semibold leading-tight`}
                    >
                      As soon as possible
                    </button>
                    <button
                      type="button"
                      aria-pressed={details.time !== "asap"}
                      disabled={!slots.length}
                      onClick={() =>
                        update("time", details.time !== "asap" && slots.includes(details.time) ? details.time : slots[0])
                      }
                      className={`${chipCls(details.time !== "asap")} min-h-12 px-2 py-1.5 text-[14px] font-semibold leading-tight disabled:cursor-not-allowed disabled:opacity-50`}
                    >
                      Later today
                    </button>
                  </div>
                  {!slots.length && <p className="mt-2 text-[14px] text-[#5F7690]">No later times are left today.</p>}
                  {details.time !== "asap" && slots.length > 0 && (
                    <div
                      id="bag-time"
                      tabIndex={-1}
                      role="group"
                      aria-label="Delivery time"
                      className="mt-3 grid grid-cols-3 gap-2 outline-none min-[380px]:grid-cols-4"
                    >
                      {slots.map((s) => (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={details.time === s}
                          onClick={() => update("time", s)}
                          className={`${chipCls(details.time === s)} h-11 rounded-xl text-[14px] font-semibold tabular-nums`}
                        >
                          {format12Hour(s)}
                        </button>
                      ))}
                    </div>
                  )}
                  {errors.time && <p className={errorCls}>That time has passed. Please pick another one.</p>}
                </fieldset>

                <fieldset>
                  <legend className={labelCls}>Payment when it arrives</legend>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {PAYMENTS.map((p) => {
                      const on = details.payment === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => update("payment", p.id)}
                          className={`${chipCls(on)} px-4 py-2.5 text-left`}
                        >
                          <span className="block text-[15px] font-semibold">{p.label}</span>
                          <span className={`block text-[13px] ${on ? "text-white/75" : "text-[#5F7690]"}`}>{p.hint}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="bag-requests" className={labelCls}>
                    Requests, allergies or cutlery <span className={hintCls}>(optional)</span>
                  </label>
                  <textarea
                    id="bag-requests"
                    rows={3}
                    value={details.requests}
                    maxLength={250}
                    onChange={(e) => update("requests", e.target.value)}
                    placeholder="e.g. 2 pairs of chopsticks, no sesame"
                    className={`${inputCls()} resize-none py-3 leading-snug`}
                  />
                </div>
              </div>
            )}

            {view === "sent" && (
              <div className="text-center">
                <div className="relative mx-auto h-[200px] w-full max-w-[340px] overflow-hidden" aria-hidden="true">
                  <div className="absolute left-1/2 top-[48px] w-[190px] -translate-x-1/2 -rotate-3 rounded-[18px] border border-[#E7D9C4] bg-white px-4 pb-5 pt-4 text-left shadow-[0_16px_30px_-18px_rgba(11,32,59,.5)]">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A86F3E]">
                      Order slip
                    </span>
                    <span className="mt-3 block h-2 w-32 rounded-full bg-[#EDE3D4]" />
                    <span className="mt-2 block h-2 w-24 rounded-full bg-[#EDE3D4]" />
                    <span className="mt-2 block h-2 w-28 rounded-full bg-[#EDE3D4]" />
                    <span className="mt-4 block h-2.5 w-16 rounded-full bg-[#0B203B]/70" />
                  </div>
                  <SentStamp className="bag-stamp absolute left-[calc(50%-14px)] top-[104px] w-[118px]" />
                  <PaperCrane className="bag-crane absolute left-[calc(50%-134px)] top-[10px] w-[112px]" />
                </div>
                <h3 className="font-arapey mt-2 text-[30px] text-[#0B203B]">Almost there!</h3>
                <p className="mx-auto mt-2 max-w-[20rem] text-[16px] leading-relaxed text-[#4c6f92]">
                  WhatsApp is open with your order. Press <strong className="text-[#0B203B]">send</strong> there so
                  our team gets it.
                </p>
                <div className="mx-auto mt-6 flex max-w-[20rem] flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => sentMessage && openWhatsApp(sentMessage)}
                    className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#13894A] text-[16px] font-semibold text-white"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Open WhatsApp again
                  </button>
                  <button
                    type="button"
                    onClick={copyOrder}
                    className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0B203B]/25 bg-white text-[16px] font-semibold text-[#0B203B]"
                  >
                    {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                    {copied ? "Copied" : "Copy order text"}
                  </button>
                  <button
                    type="button"
                    onClick={closeBag}
                    className="h-11 cursor-pointer text-[16px] font-semibold text-[#4c6f92] hover:text-[#0B203B]"
                  >
                    Done
                  </button>
                </div>
                <p className="mt-4 text-[14px] text-[#5F7690]">
                  No WhatsApp? Call us on{" "}
                  <a
                    href={`tel:${DELIVERY_PHONE_INTL.replace(/\s+/g, "")}`}
                    className="font-semibold text-[#0B203B] underline decoration-[#C68B59] underline-offset-4"
                  >
                    {DELIVERY_PHONE}
                  </a>
                </p>
              </div>
            )}
          </div>

          {/* Footer actions */}
          {view === "dishes" && (
            <footer className="shrink-0 border-t border-[#E7D9C4] bg-white px-5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3">
              <div className="flex items-center gap-3">
                <div className="min-w-0">
                  <p className="text-[13px] text-[#5F7690]">Estimated total</p>
                  <p className="font-arapey text-[27px] leading-none text-[#0B203B]">{euro(subtotal)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => goTo("details")}
                  className="ml-auto inline-flex h-[52px] cursor-pointer items-center gap-2 rounded-full bg-[#0B203B] px-6 text-[16px] font-semibold text-white shadow-[0_10px_22px_-12px_rgba(11,32,59,.9)]"
                >
                  Next: delivery
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </footer>
          )}
          {view === "details" && (
            <footer className="shrink-0 border-t border-[#E7D9C4] bg-white px-5 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => goTo("dishes")}
                  aria-label="Back to your dishes"
                  className="grid h-[52px] w-[52px] shrink-0 cursor-pointer place-items-center rounded-full border-[1.5px] border-[#0B203B]/20 text-[#0B203B] hover:bg-[#FBF7F0]"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={send}
                  className="inline-flex h-[52px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#13894A] px-4 text-[16px] font-semibold text-white shadow-[0_10px_22px_-12px_rgba(19,137,74,.9)]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" />
                  <span className="truncate">Send on WhatsApp</span>
                </button>
              </div>
              <div className="bag-short-hide mt-1 flex items-center justify-between text-[14px]">
                <button
                  type="button"
                  onClick={copyOrder}
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 font-medium text-[#4c6f92] hover:text-[#0B203B]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied" : "Copy order text"}
                </button>
                <a
                  href={`tel:${DELIVERY_PHONE_INTL.replace(/\s+/g, "")}`}
                  className="inline-flex h-10 items-center gap-1.5 font-medium text-[#4c6f92] hover:text-[#0B203B]"
                >
                  <Phone className="h-4 w-4" />
                  {DELIVERY_PHONE}
                </a>
              </div>
            </footer>
          )}
        </section>

        {/* Clear bag? */}
        {confirmClear && (
          <div
            className="absolute inset-0 z-10 grid place-items-center bg-[#0B203B]/45 p-5"
            onClick={() => setConfirmClear(false)}
          >
            <div
              id="bag-clear-dialog"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="bag-clear-title"
              aria-describedby="bag-clear-text"
              onClick={(e) => e.stopPropagation()}
              className="font-montserrat w-full max-w-sm rounded-[26px] bg-[#FBF7F0] p-6 text-center shadow-2xl"
            >
              <EmptyCloth className="mx-auto w-28" />
              <h3 id="bag-clear-title" className="font-arapey mt-3 text-[27px] text-[#0B203B]">
                Clear your bag?
              </h3>
              <p id="bag-clear-text" className="mt-1 text-[16px] text-[#4c6f92]">
                This takes out all {plural(count, "item")}.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setConfirmClear(false)}
                  className="h-12 cursor-pointer rounded-full border-[1.5px] border-[#0B203B]/25 bg-white text-[15px] font-semibold text-[#0B203B]"
                >
                  Keep them
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearBag();
                    setConfirmClear(false);
                  }}
                  className="h-12 cursor-pointer rounded-full bg-[#C8371D] text-[15px] font-semibold text-white"
                >
                  Clear bag
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
