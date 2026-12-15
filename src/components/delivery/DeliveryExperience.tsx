"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import { Search, ChevronDown, X, Check, ArrowRight } from "lucide-react";
import { menuSectionsData, menuCategories } from "@/data/menuData";
import { SkeletonOverlay, useImageLoaded } from "@/components/ui/ImageSkeleton";
import { DISHES_BY_CARD, euro } from "./bagDishes";
import { useDeliveryBag } from "./useDeliveryBag";
import { DishBagControl } from "./BagControls";
import DeliveryBag, { openDeliveryBag } from "./DeliveryBag";

// ─── Visual Dish Thumbnail Component ─────────────────────────────────────────
function DeliveryDishVisual({ src, alt }: { src?: string; alt: string }) {
  const { loaded, onLoad, onError, setNode } = useImageLoaded();
  const isPng = src?.endsWith(".png");

  if (!src) return null;

  return (
    <div
      className="relative w-full aspect-[4/3] rounded-[1.3rem] overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #F8F3EC 0%, #EDE6DC 100%)",
        border: "1px solid rgba(198, 139, 89, 0.25)",
      }}
    >
      <SkeletonOverlay loaded={loaded} className="rounded-[1.3rem]" />
      <Image
        ref={setNode}
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className={`transition-all duration-700 ease-out group-hover:scale-105 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${isPng ? "object-contain p-3" : "object-cover"}`}
        onLoad={onLoad}
        onError={onError}
      />
    </div>
  );
}

// ─── CATEGORY ACCENT COLOR MAP ──────────────────────────────────────────────
const catAccent: Record<string, string> = {
  all: "#C68B59",
  "starters-bowls": "#E08050",
  "sushi-classics": "#C05A7A",
  "rolls-combos": "#0084D1",
  "mains-desserts": "#5A9E6E",
  "beverages-wine": "#C68B59",
  "cocktails-shoots": "#8B5E9C",
};

export default function DeliveryExperience() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);


  // Delivery bag: dishes are kept by id, so dishes with the same name never mix.
  const { quantityOf, count: bagCount, subtotal: bagSubtotal } = useDeliveryBag();

  // Close the category dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);


  // Group displayed sections by activeCategory and search query
  const displayedSections = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return menuSectionsData
      .filter((sec) => activeCategory === "all" || sec.categoryId === activeCategory)
      .map((sec) => {
        // The card key is taken before filtering, so it stays the same while searching.
        const matchingItems = sec.items
          .map((item, index) => ({ ...item, cardKey: `${sec.id}:${index}` }))
          .filter((item) => {
            if (!q) return true;
            return (
              item.name.toLowerCase().includes(q) ||
              (item.desc && item.desc.toLowerCase().includes(q)) ||
              sec.title.toLowerCase().includes(q)
            );
          });

        return { ...sec, items: matchingItems };
      })
      .filter((sec) => sec.items.length > 0);
  }, [activeCategory, searchQuery]);

  const totalFilteredCount = useMemo(() => {
    return displayedSections.reduce((sum, sec) => sum + sec.items.length, 0);
  }, [displayedSections]);


  return (
    <div
      id="delivery-menu"
      className="relative overflow-hidden font-sans"
      style={{ background: "#F5EFE7" }}
    >
      {/* Subtle organic radial blooms */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "5%",
          left: "-120px",
          width: "600px",
          height: "600px",
          background: "radial-gradient(ellipse, rgba(198,139,89,0.16) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: "45%",
          right: "-100px",
          width: "550px",
          height: "550px",
          background: "radial-gradient(ellipse, rgba(0,132,209,0.12) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 sm:py-16 space-y-12">
        {/* ================================================================= */}
        {/* 1. FILTER CONTROLS — CATEGORIES + SEARCH                          */}
        {/* ================================================================= */}
        <div className="space-y-4">
          <div
            className="p-2 sm:p-2.5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-3"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(198,139,89,0.25)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 4px 20px rgba(139,80,40,0.05)",
            }}
          >
            {/* Left: Category Dropdown */}
            <div className="relative w-full md:w-auto" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className="w-full md:w-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl cursor-pointer transition-all duration-300"
                style={{
                  background: isDropdownOpen ? "#FFFFFF" : "rgba(255,255,255,0.9)",
                  border: isDropdownOpen ? "1px solid #C68B59" : "1px solid rgba(198,139,89,0.3)",
                  boxShadow: isDropdownOpen ? "0 4px 18px rgba(198,139,89,0.25)" : "none",
                }}
              >
                <span className="text-sm sm:text-base font-semibold text-[#4c6f92]">
                  {activeCategory === "all"
                    ? "All Dishes & Platters"
                    : menuCategories.find((c) => c.id === activeCategory)?.name || "Category"}
                </span>
                <ChevronDown
                  className="w-4 h-4 text-[#4c6f92] transition-transform duration-300 shrink-0"
                  style={{ transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  className="absolute left-0 top-[calc(100%+8px)] w-full md:w-80 rounded-2xl p-2 z-50 transition-all duration-200"
                  style={{
                    background: "#FFFDF9",
                    border: "1px solid rgba(198,139,89,0.35)",
                    boxShadow: "0 18px 45px rgba(11,32,59,0.2), 0 4px 14px rgba(139,80,40,0.1)",
                  }}
                >
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory("all");
                        setIsDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer"
                      style={{
                        background: activeCategory === "all" ? "#FAF5ED" : "transparent",
                        color: activeCategory === "all" ? "#C68B59" : "#4c6f92",
                        fontWeight: activeCategory === "all" ? 600 : 400,
                      }}
                    >
                      <span>All Dishes & Platters</span>
                      {activeCategory === "all" && <Check className="w-4 h-4 text-[#C68B59]" />}
                    </button>

                    {menuCategories.map((cat) => {
                      const isActive = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setActiveCategory(cat.id);
                            setIsDropdownOpen(false);
                          }}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer"
                          style={{
                            background: isActive ? "#FAF5ED" : "transparent",
                            color: isActive ? "#C68B59" : "#4c6f92",
                            fontWeight: isActive ? 600 : 400,
                          }}
                        >
                          <span>{cat.name}</span>
                          {isActive && <Check className="w-4 h-4 text-[#C68B59]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Live Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#4c6f92]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                maxLength={80}
                placeholder="Enter dish name or ingredients here..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm text-[#0B203B] placeholder-[#4c6f92]/50 focus:outline-none transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(198,139,89,0.3)",
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4c6f92]/60 hover:text-[#0B203B]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Active filter indication */}
          <div className="flex items-center justify-between text-xs text-[#4c6f92]/80 px-2">
            <span>
              Showing <strong>{totalFilteredCount}</strong> available delivery dishes
            </span>
            {bagCount > 0 && (
              <button
                type="button"
                onClick={openDeliveryBag}
                className="font-montserrat font-semibold text-[14px] text-[#0B203B] hover:underline underline-offset-4 decoration-[#C68B59] flex items-center gap-1 cursor-pointer"
              >
                <span>
                  {bagCount} item{bagCount > 1 ? "s" : ""} in bag · {euro(bagSubtotal)}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* ================================================================= */}
        {/* 2. MENU DISHES DISPLAY — Grouped by Category & Section           */}
        {/* ================================================================= */}
        {totalFilteredCount === 0 ? (
          <div
            className="text-center py-16 rounded-3xl space-y-4"
            style={{
              background: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(198,139,89,0.2)",
            }}
          >
            <p className="text-xl sm:text-2xl text-[#4c6f92]">No dishes matched your search.</p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="px-6 py-2.5 rounded-full text-white text-sm transition-all duration-300 cursor-pointer"
              style={{ background: "#4c6f92" }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {displayedSections.map((section) => (
              <div key={section.id} className="space-y-8">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#C68B59]/25 pb-4">
                  <div>
                    <h3
                      className="text-2xl sm:text-3xl lg:text-4xl tracking-wide text-[#4c6f92]"
                      style={{ fontFamily: "var(--font-arapey), Georgia, serif" }}
                    >
                      {section.title}
                    </h3>
                    {section.subtitle && (
                      <p
                        className="text-sm italic mt-1 text-[#4c6f92]/80"
                        style={{ fontFamily: "var(--font-arapey), Georgia, serif" }}
                      >
                        {section.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#C68B59]">
                    {section.items.length} {section.items.length === 1 ? "dish" : "dishes"}
                  </span>
                </div>

                {/* Dishes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {section.items.map((item) => {
                    const variants = DISHES_BY_CARD.get(item.cardKey) ?? [];
                    const inCart = variants.some((v) => quantityOf(v.id) > 0);

                    return (
                      <div
                        key={item.cardKey}
                        data-dish-id={item.cardKey}
                        className="group relative flex flex-col justify-between transition-all duration-500 rounded-[2rem] overflow-hidden"
                        style={{
                          background: inCart
                            ? "linear-gradient(165deg, #FFFFFF 0%, #FBF6EE 100%)"
                            : "linear-gradient(165deg, #FFFFFF 0%, #FDFBF7 60%, #FAF5ED 100%)",
                          border: inCart
                            ? "1.5px solid rgba(198,139,89,0.6)"
                            : "1px solid rgba(198,139,89,0.22)",
                          boxShadow: inCart
                            ? "0 14px 35px -10px rgba(198,139,89,0.18)"
                            : "0 10px 30px -10px rgba(11,32,59,0.07)",
                          padding: item.image ? "0.875rem" : "1.75rem 1.5rem",
                        }}
                      >
                        {/* Top visual image */}
                        {item.image && <DeliveryDishVisual src={item.image} alt={item.name} />}

                        {/* Dish Details */}
                        <div
                          className={`flex flex-col justify-between flex-1 ${
                            item.image ? "p-3 sm:p-4 pt-3" : "p-0"
                          }`}
                        >
                          <div>
                            {/* Name & Price */}
                            <div className="flex items-start justify-between gap-3">
                              <h4
                                className="text-xl sm:text-2xl font-normal tracking-wide text-[#4c6f92] group-hover:text-[#C68B59] transition-colors leading-snug"
                                style={{ fontFamily: "var(--font-arapey), Georgia, serif" }}
                              >
                                {item.name}
                              </h4>
                              <span
                                className="shrink-0 font-medium text-lg sm:text-xl text-[#4c6f92] tracking-tight"
                                style={{ fontFamily: "var(--font-arapey), Georgia, serif" }}
                              >
                                {item.price}
                              </span>
                            </div>

                            {/* Golden accent bar */}
                            <div
                              className="w-7 h-[1.5px] rounded-full my-2.5 transition-all duration-500 group-hover:w-12"
                              style={{ background: "rgba(198,139,89,0.35)" }}
                            />

                            {/* Description */}
                            {item.desc && (
                              <p className="text-xs sm:text-sm font-light text-[#4c6f92]/80 leading-relaxed line-clamp-2 lowercase mb-3">
                                {item.desc}
                              </p>
                            )}
                          </div>

                          {/* Bottom action: add to the bag, or change the amount */}
                          {variants.length > 1 ? (
                            <div className="pt-3 border-t border-[#C68B59]/15 space-y-2.5">
                              {variants.map((v) => (
                                <div key={v.id} className="flex items-center justify-between gap-2">
                                  <span className="font-montserrat text-[15px] font-semibold text-[#0B203B]">
                                    {v.variant}{" "}
                                    <span className="font-normal text-[#4c6f92]">{euro(v.unitPrice)}</span>
                                  </span>
                                  <DishBagControl dish={v} quantity={quantityOf(v.id)} label="Add" />
                                </div>
                              ))}
                            </div>
                          ) : variants[0] ? (
                            <div className="pt-3 border-t border-[#C68B59]/15 flex items-center justify-between gap-2">
                              <span className="text-[11px] uppercase tracking-wider text-[#C68B59] font-medium">
                                {section.title}
                              </span>
                              <DishBagControl dish={variants[0]} quantity={quantityOf(variants[0].id)} />
                            </div>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <DeliveryBag />
    </div>
  );
}
