
"use client";

type RestaurantsProps = {
  destination: string;
};

export default function Restaurants({ destination }: RestaurantsProps) {
  if (!destination.trim()) return null;

  const restaurantTypes = [
    {
      name: "Indian Restaurants",
      description: "Discover popular Indian food and local cuisines.",
      icon: "🍛",
    },
    {
      name: "Chinese Restaurants",
      description: "Explore delicious Chinese food options.",
      icon: "🥡",
    },
    {
      name: "Fast Food",
      description: "Find quick and tasty food options.",
      icon: "🍔",
    },
    {
      name: "Cafes",
      description: "Find relaxing cafes for coffee and snacks.",
      icon: "☕",
    },
    {
      name: "Family Restaurants",
      description: "Discover restaurants suitable for family dining.",
      icon: "👨‍👩‍👧‍👦",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        🍽️ Restaurant Recommendations
      </h2>

      <p className="text-gray-500 mb-5">
        Discover places to eat in {destination}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {restaurantTypes.map((restaurant) => (
          <div
            key={restaurant.name}
            className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition"
          >
            <div className="text-4xl mb-3">
              {restaurant.icon}
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-2">
              {restaurant.name}
            </h3>

            <p className="text-gray-600 text-sm">
              {restaurant.description}
            </p>

            <a
              href={`https://www.google.com/maps/search/${encodeURIComponent(
                restaurant.name + " in " + destination
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Explore Restaurants →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
