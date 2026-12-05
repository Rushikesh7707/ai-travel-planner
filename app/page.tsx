
"use client";

import { useState, useEffect, type FormEvent } from "react";
import jsPDF from "jspdf";
import Weather from "./Weather";
import Recommendations from "./Recommendations";
import Hotels from "./Hotels";
import Restaurants from "./Restaurants";
import Checklist from "./Checklist";
import CurrencyConverter from "./CurrencyConverter";
type ItineraryDay = {
  day: number;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  restaurant: string;
};

type TripDetails = {
  destination: string;
  budget: number;
  startDate: string;
  endDate: string;
  travelers: number;
};

type SavedTrip = {
  id: number;
  trip: TripDetails;
  itinerary: ItineraryDay[];
};
function generateItinerary(
  destination: string,
  startDate: string,
  endDate: string
): ItineraryDay[] {

  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");

  const totalDays =
    Math.round((end.getTime() - start.getTime()) / 86400000) + 1;

  const destinationName = destination.toLowerCase().trim();

  let places: Omit<ItineraryDay, "day">[] = [];

  if (destinationName.includes("manali")) {

    places = [
      {
        title: "Explore Manali",
        morning: "Visit Hadimba Devi Temple.",
        afternoon: "Explore Mall Road and local markets.",
        evening: "Enjoy the beautiful views around Old Manali.",
        restaurant: "Try local Himachali food at a restaurant near Mall Road."
      },
      {
        title: "Nature and Mountain Exploration",
        morning: "Visit Solang Valley, subject to weather and road conditions.",
        afternoon: "Explore Vashisht village and its surroundings.",
        evening: "Enjoy mountain views and relax.",
        restaurant: "Try a local restaurant serving North Indian food."
      },
      {
        title: "Local Sightseeing",
        morning: "Explore Manu Temple.",
        afternoon: "Visit the nearby scenic areas.",
        evening: "Enjoy shopping and sightseeing.",
        restaurant: "Try local cafes and traditional food."
      }
    ];

  } else if (destinationName.includes("goa")) {

    places = [
      {
        title: "Explore North Goa",
        morning: "Visit Baga Beach.",
        afternoon: "Explore Fort Aguada.",
        evening: "Enjoy the sunset at Calangute Beach.",
        restaurant: "Try a local seafood restaurant."
      },
      {
        title: "Explore South Goa",
        morning: "Visit Colva Beach.",
        afternoon: "Explore Old Goa churches.",
        evening: "Enjoy a peaceful beach walk.",
        restaurant: "Try a local Goan restaurant."
      }
      ,
{
  title: "Goa Culture and Adventure",
  morning: "Visit Chapora Fort and enjoy the scenic views.",
  afternoon: "Explore Anjuna Beach and nearby markets.",
  evening: "Enjoy the sunset and relax by the beach.",
  restaurant: "Try traditional Goan cuisine at a local restaurant."
}
    ];

  } else if (destinationName.includes("jaipur")) {

    places = [
      {
        title: "Explore Jaipur Heritage",
        morning: "Visit Hawa Mahal.",
        afternoon: "Explore City Palace.",
        evening: "Visit local markets.",
        restaurant: "Try a traditional Rajasthani restaurant."
      },
      {
        title: "Forts and Culture",
        morning: "Visit Amer Fort.",
        afternoon: "Explore Jal Mahal.",
        evening: "Enjoy the local culture and shopping.",
        restaurant: "Try a local restaurant serving Dal Baati Churma."
      }
    ];

  } else {

    places = [
      {
        title: "Explore the Destination",
        morning: "Explore popular tourist attractions.",
        afternoon: "Visit famous local sightseeing places.",
        evening: "Enjoy the local surroundings.",
        restaurant: "Try a popular local restaurant."
      }
    ];

  }

  const itinerary: ItineraryDay[] = [];

  for (let i = 0; i < totalDays; i++) {

    const selectedPlace = places[i % places.length];

    itinerary.push({
      day: i + 1,
      ...selectedPlace
    });

  }

  return itinerary;
}

export default function Home() {

  const [trip, setTrip] = useState<TripDetails | null>(null);

  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);

  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);

  const [activeCategory, setActiveCategory] = useState("Itinerary");

// Load the previously saved trip when the page opens
useEffect(() => {
  const savedData = localStorage.getItem("savedTrips");

  if (savedData) {
    try {
      const parsedTrips: SavedTrip[] = JSON.parse(savedData);

      setSavedTrips(parsedTrips);

      if (parsedTrips.length > 0) {
        const latestTrip = parsedTrips[parsedTrips.length - 1];

        setTrip(latestTrip.trip);
        setItinerary(latestTrip.itinerary);
      }
    } catch {
      localStorage.removeItem("savedTrips");
    }
  } else {
    // Recover the previously saved single trip
    const oldData = localStorage.getItem("savedTrip");

    if (oldData) {
      try {
        const parsedData = JSON.parse(oldData);

        const firstTrip: SavedTrip = {
          id: Date.now(),
          trip: parsedData.trip,
          itinerary: parsedData.itinerary,
        };

        setSavedTrips([firstTrip]);

        localStorage.setItem(
          "savedTrips",
          JSON.stringify([firstTrip])
        );

        setTrip(firstTrip.trip);
        setItinerary(firstTrip.itinerary);
      } catch {
        localStorage.removeItem("savedTrip");
      }
    }
  }
}, []);
  


async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const destination = String(formData.get("destination") || "").trim();
  const budget = Number(formData.get("budget"));
  const startDate = String(formData.get("startDate") || "");
  const endDate = String(formData.get("endDate") || "");
  const travelers = Number(formData.get("travelers"));

  if (!destination || !startDate || !endDate) {
    alert("Please fill in all required fields!");
    return;
  }

  if (new Date(endDate) < new Date(startDate)) {
    alert("End date must be after start date!");
    return;
  }

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        destination,
        budget,
        startDate,
        endDate,
        travelers,
      }),
    });

    const data = await response.json();
    console.log("API Response:", data);

    if (!response.ok) {
      throw new Error(data.error || "Failed to generate itinerary");
    }

    const generatedPlan = data.itinerary;

    const newTrip: TripDetails = {
      destination,
      budget,
      startDate,
      endDate,
      travelers,
    };

    setTrip(newTrip);
    setItinerary(generatedPlan);

    const newSavedTrip: SavedTrip = {
      id: Date.now(),
      trip: newTrip,
      itinerary: generatedPlan,
    };

    const updatedTrips = [...savedTrips, newSavedTrip];

    setSavedTrips(updatedTrips);

    localStorage.setItem(
      "savedTrips",
      JSON.stringify(updatedTrips)
    );

  } catch (error) {
    console.error("Itinerary generation error:", error);
    alert(
      error instanceof Error
        ? error.message
        : "Something went wrong!"
    );
  }
}


// Open a previously saved trip
function openSavedTrip(savedTrip: SavedTrip) {
  setTrip(savedTrip.trip);
  setItinerary(savedTrip.itinerary);

  document.getElementById("trip-details")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

// Delete a saved trip
function deleteSavedTrip(id: number) {
  const updatedTrips = savedTrips.filter(
    (item) => item.id !== id
  );

  setSavedTrips(updatedTrips);

  localStorage.setItem(
    "savedTrips",
    JSON.stringify(updatedTrips)
  );
}

function downloadItineraryPDF() {
  if (!trip || itinerary.length === 0) {
    alert("Please generate a trip first!");
    return;
  }

  const doc = new jsPDF();

  let y = 20;

  doc.setFontSize(22);
  doc.text("TripPlanner - Travel Itinerary", 20, y);

  y += 15;

  doc.setFontSize(14);
  doc.text(`Destination: ${trip.destination}`, 20, y);

  y += 10;
  doc.text(`Budget: Rs. ${trip.budget}`, 20, y);

  y += 10;
  doc.text(`Start Date: ${trip.startDate}`, 20, y);

  y += 10;
  doc.text(`End Date: ${trip.endDate}`, 20, y);

  y += 10;
  doc.text(`Travellers: ${trip.travelers}`, 20, y);

  y += 15;

  doc.setFontSize(18);
  doc.text("Daily Travel Plan", 20, y);

  y += 12;

  doc.setFontSize(12);

  itinerary.forEach((day) => {
    const sections = [
      `DAY ${day.day}: ${day.title}`,
      `Morning: ${day.morning}`,
      `Afternoon: ${day.afternoon}`,
      `Evening: ${day.evening}`,
      `Restaurant: ${day.restaurant}`,
    ];

    sections.forEach((section) => {
      const lines = doc.splitTextToSize(section, 170);

      if (y + lines.length * 7 > 280) {
        doc.addPage();
        y = 20;
      }

      doc.text(lines, 20, y);
      y += lines.length * 7 + 3;
    });

    y += 5;
  });

  doc.save(`${trip.destination}-Travel-Itinerary.pdf`);
}

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Navigation Bar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">
          TripPlanner
        </h1>

        <div className="flex gap-6 items-center">
          <a href="/" className="text-gray-700 hover:text-blue-600">Home</a>
          <a href="#destinations" className="text-gray-700 hover:text-blue-600">Destinations</a>
          <a href="#how-it-works" className="text-gray-700 hover:text-blue-600">How It Works</a>
          <a href="#plan-trip" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            Plan a Trip
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-24 px-5 bg-blue-50">
        <p className="text-blue-600 font-semibold mb-4">
          YOUR PERSONAL AI TRAVEL ASSISTANT
        </p>

        <h2 className="text-5xl font-bold text-gray-800 mb-6">
          Explore the World <br />
          Without the Stress
        </h2>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
          Plan your perfect trip with the help of AI.
          Choose your destination, set your budget,
          and get a personalized travel itinerary.
        </p>

        <a href="#plan-trip" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
          Start Planning
        </a>
      </section>

      {/* Trip Planning Form */}
      <section id="plan-trip" className="py-16 px-6">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">
            Plan Your Trip
          </h2>

          <p className="text-center text-gray-500 mb-8">
            Enter your travel details to get started.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block font-medium mb-2 text-gray-700">
                  Destination
                </label>
                <input
                  type="text"
                  name="destination"
                  placeholder="e.g. Goa, Manali, Jaipur"
                  required
                  className="w-full border rounded-lg p-3 text-gray-800"
                />
              </div>

              <div>
                <label className="block font-medium mb-2 text-gray-700">
                  Total Budget (₹)
                </label>
                <input
                  type="number"
                  name="budget"
                  min="1"
                  placeholder="Enter your budget"
                  required
                  className="w-full border rounded-lg p-3 text-gray-800"
                />
              </div>

              <div>
                <label className="block font-medium mb-2 text-gray-700">
                  Start Date
                </label>
                <input
                  type="date"
                  name="startDate"
                  required
                  className="w-full border rounded-lg p-3 text-gray-800"
                />
              </div>

              <div>
                <label className="block font-medium mb-2 text-gray-700">
                  End Date
                </label>
                <input
                  type="date"
                  name="endDate"
                  required
                  className="w-full border rounded-lg p-3 text-gray-800"
                />
              </div>

            </div>

            <div className="mt-6">
              <label className="block font-medium mb-2 text-gray-700">
                Number of Travellers
              </label>

              <input
                type="number"
                name="travelers"
                min="1"
                max="20"
                placeholder="Enter number of travellers"
                required
                className="w-full border rounded-lg p-3 text-gray-800"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-8 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Generate Trip
            </button>

          </form>
        </div>
      </section>

      {/* Trip Details Result */}
      {trip && (
          <section id="trip-details" className="px-6 pb-16">
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md border border-blue-200">

            <h2 className="text-2xl font-bold text-blue-600 mb-6">
              Your Trip Details
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">Destination</p>
                <h3 className="font-bold text-xl text-gray-800">
                  {trip.destination}
                </h3>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">Total Budget</p>
                <h3 className="font-bold text-xl text-gray-800">
                  ₹{trip.budget.toLocaleString("en-IN")}
                </h3>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">Start Date</p>
                <h3 className="font-bold text-gray-800">
                  {trip.startDate}
                </h3>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">End Date</p>
                <h3 className="font-bold text-gray-800">
                  {trip.endDate}
                </h3>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-500 text-sm">Travellers</p>
                <h3 className="font-bold text-gray-800">
                  {trip.travelers} People
                </h3>
              </div>

            </div>

            <p className="mt-6 text-green-600 font-medium">
              Your trip details have been submitted successfully!
            </p>

            <p className="text-gray-500 text-sm mt-2">
              Your day-by-day itinerary has been generated below.
            </p>

          </div>
        </section>
      )}

      {/* Generated Travel Itinerary */}
      {trip && itinerary.length > 0 && (
        <section className="px-6 pb-16">
          <div className="max-w-4xl mx-auto">

            <h2 className="text-3xl font-bold text-gray-800 text-center mb-3">
              Your Travel Itinerary
            </h2>

            <p className="text-center text-gray-500 mb-8">
              Your personalized {trip.destination} travel plan
            </p>

<div className="flex justify-center mb-8">
  <a
    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trip.destination)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
  >
    📍 View Destination on Google Maps
  </a>
</div>


<div className="flex justify-center mb-8">
  <button
    onClick={downloadItineraryPDF}
    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
  >
    📄 Download Itinerary PDF
  </button>
</div>

{/* Category Navigation */}
{/* Category Navigation */}
<div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">

  <div className="mb-5">
    <h2 className="text-2xl font-bold text-gray-800">
      Your Travel Dashboard
    </h2>
    <p className="text-gray-500 mt-1">
      Explore everything you need for your trip in one place.
    </p>
  </div>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
    {[
      { name: "Weather", icon: "🌤️" },
      { name: "Explore", icon: "🧭" },
      { name: "Stay & Food", icon: "🏨" },
      { name: "Checklist", icon: "✅" },
      { name: "Currency", icon: "💱" },
      { name: "Itinerary", icon: "📅" },
    ].map((category) => (
      <button
        key={category.name}
        onClick={() => setActiveCategory(category.name)}
        className={`px-3 py-4 rounded-xl font-semibold transition-all duration-200 ${
          activeCategory === category.name
            ? "bg-blue-600 text-white shadow-lg scale-105"
            : "bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-700"
        }`}
      >
        <span className="block text-2xl mb-2">{category.icon}</span>
        {category.name}
      </button>
    ))}
  </div>
</div>

{/* Category Components */}

{activeCategory === "Weather" && (
  <Weather destination={trip.destination} />
)}

{activeCategory === "Explore" && (
  <Recommendations destination={trip.destination} />
)}

{activeCategory === "Stay & Food" && (
  <>
    <Hotels destination={trip.destination} />
    <Restaurants destination={trip.destination} />
  </>
)}

{activeCategory === "Checklist" && <Checklist />}

{activeCategory === "Currency" && <CurrencyConverter />}

{activeCategory === "Itinerary" && (
  <></>
)}
            {/* Budget Breakdown */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">

              <h3 className="text-xl font-bold text-gray-800 mb-5">
                Estimated Budget Breakdown
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-gray-500 text-sm">Food</p>
                  <h3 className="font-bold text-lg text-blue-600">
                    ₹{(trip.budget * 0.4).toLocaleString("en-IN")}
                  </h3>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-gray-500 text-sm">Transport</p>
                  <h3 className="font-bold text-lg text-green-600">
                    ₹{(trip.budget * 0.3).toLocaleString("en-IN")}
                  </h3>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-gray-500 text-sm">Activities</p>
                  <h3 className="font-bold text-lg text-yellow-600">
                    ₹{(trip.budget * 0.2).toLocaleString("en-IN")}
                  </h3>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-gray-500 text-sm">Other</p>
                  <h3 className="font-bold text-lg text-purple-600">
                    ₹{(trip.budget * 0.1).toLocaleString("en-IN")}
                  </h3>
                </div>

              </div>

              <div className="mt-5 border-t pt-4">
                <p className="text-gray-600">
                  Total Budget:
                  <span className="font-bold text-blue-600 ml-2">
                    ₹{trip.budget.toLocaleString("en-IN")}
                  </span>
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  Budget per person: ₹
                  {(trip.budget / trip.travelers).toLocaleString("en-IN", {
                    maximumFractionDigits: 0
                  })}
                </p>
              </div>

            </div>

            {/* Daily Itinerary */}
            {itinerary.map((day) => (

              <div
                key={day.day}
                className="bg-white rounded-xl shadow-md p-6 mb-6"
              >

                <div className="border-b pb-4 mb-5">
                  <p className="text-blue-600 font-semibold">
                    DAY {day.day}
                  </p>

                  <h3 className="text-2xl font-bold text-gray-800 mt-1">
                    {day.title}
                  </h3>
                </div>

                <div className="space-y-5">

                  
<div>
  <p className="font-semibold text-gray-800">
    🌅 Morning
  </p>

  <p className="text-gray-600 mt-1">
    {day.morning}
  </p>

  <a
    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(day.morning + " " + trip.destination)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block text-blue-600 text-sm font-semibold mt-2 hover:underline"
  >
    📍 Get Directions
  </a>
</div>


                  
<div>
  <p className="font-semibold text-gray-800">
    ☀️ Afternoon
  </p>

  <p className="text-gray-600 mt-1">
    {day.afternoon}
  </p>

  <a
    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(day.afternoon + " " + trip.destination)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block text-blue-600 text-sm font-semibold mt-2 hover:underline"
  >
    📍 Get Directions
  </a>
</div>


                  
<div>
  <p className="font-semibold text-gray-800">
    🌆 Evening
  </p>

  <p className="text-gray-600 mt-1">
    {day.evening}
  </p>

  <a
    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(day.evening + " " + trip.destination)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block text-blue-600 text-sm font-semibold mt-2 hover:underline"
  >
    📍 Get Directions
  </a>
</div>


<div className="mt-6">
  <a
    href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(day.morning + " " + trip.destination)}&destination=${encodeURIComponent(day.evening + " " + trip.destination)}&waypoints=${encodeURIComponent(day.afternoon + " " + trip.destination)}&travelmode=driving`}
    target="_blank"
    rel="noopener noreferrer"
    className="block text-center bg-purple-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-purple-700"
  >
    🗺️ View Complete Day {day.day} Route
  </a>
</div>


                  
<div className="bg-orange-50 p-4 rounded-lg">
  <p className="font-semibold text-orange-700">
    🍽️ Restaurant Recommendation
  </p>

  <p className="text-gray-600 mt-1">
    {day.restaurant}
  </p>

  <a
    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(day.restaurant + " " + trip.destination)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block text-blue-600 text-sm font-semibold mt-2 hover:underline"
  >
    🍴 Find Restaurants on Google Maps
  </a>
</div>


                </div>

              </div>

            ))}

            <p className="text-sm text-gray-500 text-center mt-6">
              Note: This is a sample itinerary. Budget allocations are
              estimates and do not represent verified local prices.
              Check local opening hours, weather and travel conditions
              before visiting.
            </p>

          </div>
        </section>
      )}

{/* Saved Trips Section */}
<section className="py-16 px-6 bg-blue-50">
  <div className="max-w-5xl mx-auto">

    <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">
      My Saved Trips
    </h2>

    <p className="text-center text-gray-500 mb-10">
      View and manage your previously saved trips.
    </p>

    {savedTrips.length === 0 ? (
      <p className="text-center text-gray-500">
        No saved trips available yet.
      </p>
    ) : (
      <div className="grid md:grid-cols-2 gap-6">

        {savedTrips.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-6"
          >

            <h3 className="text-xl font-bold text-gray-800 mb-3">
              📍 {item.trip.destination}
            </h3>

            <p className="text-gray-600 mb-2">
              Budget: ₹{item.trip.budget.toLocaleString("en-IN")}
            </p>

            <p className="text-gray-600 mb-2">
              Travellers: {item.trip.travelers}
            </p>

            <p className="text-gray-600 mb-5">
              {item.trip.startDate} to {item.trip.endDate}
            </p>

            <div className="flex gap-3">

              <button
                onClick={() => openSavedTrip(item)}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                View Trip
              </button>

              <button
                onClick={() => deleteSavedTrip(item.id)}
                className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>
    )}

  </div>
</section>
      {/* Popular Destinations */}
      <section id="destinations" className="py-16 px-8 bg-white">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">
          Popular Destinations
        </h2>

        <p className="text-gray-500 text-center mb-10">
          Get inspired for your next adventure.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-blue-50 p-8 rounded-xl text-center">
            <div className="text-6xl mb-4">🏖️</div>
            <h3 className="text-xl font-bold text-gray-800">Goa</h3>
            <p className="text-gray-600 mt-2">
              Beaches, nightlife and beautiful sunsets.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl text-center">
            <div className="text-6xl mb-4">🏔️</div>
            <h3 className="text-xl font-bold text-gray-800">Manali</h3>
            <p className="text-gray-600 mt-2">
              Mountains, snow and adventure.
            </p>
          </div>

          <div className="bg-blue-50 p-8 rounded-xl text-center">
            <div className="text-6xl mb-4">🏰</div>
            <h3 className="text-xl font-bold text-gray-800">Jaipur</h3>
            <p className="text-gray-600 mt-2">
              Historical forts and royal culture.
            </p>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-8 text-center">

        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          <div>
            <div className="text-5xl mb-4">📍</div>
            <h3 className="font-bold text-xl mb-2">Choose Destination</h3>
            <p className="text-gray-600">
              Select your favourite travel destination.
            </p>
          </div>

          <div>
            <div className="text-5xl mb-4">💰</div>
            <h3 className="font-bold text-xl mb-2">Set Your Budget</h3>
            <p className="text-gray-600">
              Enter your budget and travel dates.
            </p>
          </div>

          <div>
            <div className="text-5xl mb-4">🤖</div>
            <h3 className="font-bold text-xl mb-2">Get Your Itinerary</h3>
            <p className="text-gray-600">
              Receive a personalized travel plan.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6">
        <p>© 2026 TripPlanner | AI Travel Planner</p>
      </footer>

    </main>
  );
}
