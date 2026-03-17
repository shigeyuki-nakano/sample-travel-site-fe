"use client";

import { useState } from "react";

const categories = [
  { id: "trending", label: "トレンド", icon: "🔥" },
  { id: "beach", label: "ビーチ", icon: "🏖️" },
  { id: "mountain", label: "山", icon: "⛰️" },
  { id: "city", label: "都市", icon: "🏙️" },
  { id: "cabin", label: "コテージ", icon: "🏡" },
  { id: "pool", label: "プール付き", icon: "🏊" },
  { id: "farm", label: "農場", icon: "🌾" },
  { id: "island", label: "離島", icon: "🏝️" },
  { id: "camping", label: "キャンプ", icon: "⛺" },
  { id: "castle", label: "城", icon: "🏰" },
  { id: "luxury", label: "高級", icon: "✨" },
  { id: "historical", label: "歴史的建造物", icon: "🏛️" },
];

export default function CategoryFilter() {
  const [active, setActive] = useState("trending");

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-4 flex items-center gap-6 overflow-x-auto scrollbar-hide border-b border-airbnb-border">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setActive(cat.id)}
          className={`flex flex-col items-center gap-1 min-w-fit pb-2 border-b-2 transition-colors ${
            active === cat.id
              ? "border-airbnb-dark text-airbnb-dark"
              : "border-transparent text-airbnb-gray hover:text-airbnb-dark"
          }`}
        >
          <span className="text-2xl">{cat.icon}</span>
          <span className="text-xs font-medium whitespace-nowrap">{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
