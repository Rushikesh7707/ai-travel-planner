
"use client";

import { useState } from "react";

type RecommendationsProps = {
  destination: string;
};

const categories = [
  "All",
  "Attractions",
  "Food",
  "Adventure",
  "Nature",
];

export default function Recommendations({
  destination,
}: RecommendationsProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const places = [
    {
      name: "Famous Tourist Attractions",
      category: "Attractions",
      description: `Explore popular attractions in ${destination}.`,
      icon: "🏛️",
    },
    {
      name: "Local Food Experiences",
      category: "Food",
      description: `Discover famous local dishes in ${destination}.`,
      icon: "🍽️",
    },
    {
      name: "Adventure Activities",
      category: "Adventure",
      description: `Find exciting activities around ${destination}.`,
      icon: "🏕️",
    },
    {
      name: "Beautiful Natural Places",
      category: "Nature",
      description: `Explore beautiful natural locations near ${destination}.`,
      icon: "🏞️",
    },
  ];

  const filteredPlaces =
    selectedCategory === "All"
      ? places
      : places.filter(
          (place) => place.category === selectedCategory
        );

  if (!destination.trim()) return null;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        ✨ Travel Recommendations
      </h2>

      <p className="text-gray-500 mb-5">
        Explore experiences in {destination}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredPlaces.map((place) => (
          <div
            key={place.category}
            className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition"
          >
            <div className="text-4xl mb-3">
              {place.icon}
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-2">
              {place.name}
            </h3>

            <p className="text-gray-600 text-sm">
              {place.description}
            </p>
            <a
  href={`https://www.google.com/maps/search/${encodeURIComponent(
    place.name + " in " + destination
  )}`}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
>
  Explore on Google Maps →
</a>

            <span className="inline-block mt-4 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {place.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
