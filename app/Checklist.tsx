
"use client";

import { useEffect, useState } from "react";
type ChecklistItem = {
  id: number;
  name: string;
  category: string;
};

const initialItems: ChecklistItem[] = [
  { id: 1, name: "T-shirts and shirts", category: "Clothing" },
  { id: 2, name: "Pants and jeans", category: "Clothing" },
  { id: 3, name: "Comfortable footwear", category: "Clothing" },
  { id: 4, name: "ID proof", category: "Documents" },
  { id: 5, name: "Hotel booking confirmation", category: "Documents" },
  { id: 6, name: "Tickets", category: "Documents" },
  { id: 7, name: "Mobile phone", category: "Electronics" },
  { id: 8, name: "Charger and power bank", category: "Electronics" },
  { id: 9, name: "Headphones", category: "Electronics" },
  { id: 10, name: "Toothbrush and toothpaste", category: "Personal Care" },
  { id: 11, name: "Medicines and first aid", category: "Personal Care" },
  { id: 12, name: "Water bottle", category: "Essentials" },
];

const categories = [
  "All",
  "Clothing",
  "Documents",
  "Electronics",
  "Personal Care",
  "Essentials",
];

export default function Checklist() {
  const [items, setItems] = useState(initialItems);
  const [completedItems, setCompletedItems] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isLoaded, setIsLoaded] = useState(false);
  // Load completed checklist items when the component opens
useEffect(() => {
  const savedItems = localStorage.getItem("travel-checklist");

  if (savedItems) {
    try {
      const parsedItems: unknown = JSON.parse(savedItems);

      if (
        Array.isArray(parsedItems) &&
        parsedItems.every(
          (item) => typeof item === "number"
        )
      ) {
        setCompletedItems(parsedItems);
      }
    } catch {
      console.error("Could not load saved checklist items.");
    }
  }

  setIsLoaded(true);
}, []);

// Save completed items whenever they change
useEffect(() => {
  if (isLoaded) {
    localStorage.setItem(
      "travel-checklist",
      JSON.stringify(completedItems)
    );
  }
}, [completedItems, isLoaded]);

  const toggleItem = (id: number) => {
    setCompletedItems((previous) =>
      previous.includes(id)
        ? previous.filter((itemId) => itemId !== id)
        : [...previous, id]
    );
  };

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const progress =
    items.length === 0
      ? 0
      : Math.round((completedItems.length / items.length) * 100);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        ✅ Travel Checklist
      </h2>

      <p className="text-gray-500 mb-5">
        Prepare everything you need before your trip.
      </p>

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-semibold text-gray-700">
            Packing Progress
          </span>
          <span className="font-bold text-blue-600">
            {progress}%
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-sm text-gray-500 mt-2">
          {completedItems.length} of {items.length} items completed
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              selectedCategory === category
                ? "bg-blue-600 text-white"
                : "bg-blue-50 text-blue-700 hover:bg-blue-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredItems.map((item) => (
          <label
            key={item.id}
            className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 cursor-pointer hover:bg-blue-50 transition"
          >
            <input
              type="checkbox"
              checked={completedItems.includes(item.id)}
              onChange={() => toggleItem(item.id)}
              className="w-5 h-5 accent-blue-600"
            />

            <span
              className={`flex-1 ${
                completedItems.includes(item.id)
                  ? "line-through text-gray-400"
                  : "text-gray-700"
              }`}
            >
              {item.name}
            </span>

            <span className="text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {item.category}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
