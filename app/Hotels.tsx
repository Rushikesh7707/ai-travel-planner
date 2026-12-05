
"use client";

type HotelsProps = {
  destination: string;
};

export default function Hotels({ destination }: HotelsProps) {
  if (!destination.trim()) return null;

  const hotelTypes = [
    {
      name: "Budget Hotels",
      description: "Find affordable hotels for your trip.",
      icon: "💰",
    },
    {
      name: "Luxury Hotels",
      description: "Explore premium hotels and resorts.",
      icon: "🏨",
    },
    {
      name: "Family Hotels",
      description: "Find comfortable stays for families.",
      icon: "👨‍👩‍👧‍👦",
    },
    {
      name: "Hotels Near City Center",
      description: "Stay close to popular city attractions.",
      icon: "📍",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        🏨 Hotel Recommendations
      </h2>

      <p className="text-gray-500 mb-5">
        Find the perfect stay in {destination}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {hotelTypes.map((hotel) => (
          <div
            key={hotel.name}
            className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition"
          >
            <div className="text-4xl mb-3">{hotel.icon}</div>

            <h3 className="text-lg font-bold text-gray-800 mb-2">
              {hotel.name}
            </h3>

            <p className="text-gray-600 text-sm">
              {hotel.description}
            </p>

            <a
              href={`https://www.google.com/maps/search/${encodeURIComponent(
                hotel.name + " in " + destination
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Explore Hotels →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
