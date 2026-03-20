import { useState } from "react";
import {
  Search,
  MapPin,
  Star,
  DollarSign,
  Coffee,
  UtensilsCrossed,
  BookOpen,
} from "lucide-react";

interface Place {
  id: number;
  name: string;
  type: "restaurant" | "cafe" | "library";
  price: "low" | "medium" | "high";
  distance: string;
  rating: number;
  description: string;
}

export function Places() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");

  const places: Place[] = [
    {
      id: 1,
      name: "Café Central",
      type: "cafe",
      price: "medium",
      distance: "200m",
      rating: 4.5,
      description: "Café acogedor con WiFi y enchufes",
    },
    {
      id: 2,
      name: "Biblioteca Municipal",
      type: "library",
      price: "low",
      distance: "500m",
      rating: 4.8,
      description: "Espacios de estudio amplios y silenciosos",
    },
    {
      id: 3,
      name: "El Buen Sabor",
      type: "restaurant",
      price: "low",
      distance: "150m",
      rating: 4.3,
      description: "Menú del día económico para estudiantes",
    },
    {
      id: 4,
      name: "Starbucks Universidad",
      type: "cafe",
      price: "high",
      distance: "300m",
      rating: 4.6,
      description: "Ideal para estudiar con buen ambiente",
    },
    {
      id: 5,
      name: "Pizza House",
      type: "restaurant",
      price: "medium",
      distance: "400m",
      rating: 4.4,
      description: "Pizzas artesanales con descuento estudiantil",
    },
    {
      id: 6,
      name: "Biblioteca Universitaria",
      type: "library",
      price: "low",
      distance: "100m",
      rating: 4.9,
      description: "Recursos académicos y salas de estudio",
    },
    {
      id: 7,
      name: "Café & Books",
      type: "cafe",
      price: "medium",
      distance: "350m",
      rating: 4.7,
      description: "Cafetería librería con ambiente tranquilo",
    },
    {
      id: 8,
      name: "Comedor Universitario",
      type: "restaurant",
      price: "low",
      distance: "50m",
      rating: 4.1,
      description: "Comida casera a precios accesibles",
    },
  ];

  const filteredPlaces = places.filter((place) => {
    const matchesSearch = place.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "all" || place.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "restaurant":
        return <UtensilsCrossed className="w-5 h-5" />;
      case "cafe":
        return <Coffee className="w-5 h-5" />;
      case "library":
        return <BookOpen className="w-5 h-5" />;
      default:
        return <MapPin className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "restaurant":
        return "bg-orange-100 text-orange-600";
      case "cafe":
        return "bg-amber-100 text-amber-600";
      case "library":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getPriceLabel = (price: string) => {
    switch (price) {
      case "low":
        return "$";
      case "medium":
        return "$$";
      case "high":
        return "$$$";
      default:
        return "$";
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Lugares cercanos
        </h1>
        <p className="text-gray-600">
          Descubre restaurantes, cafeterías y bibliotecas cerca de ti
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar lugares..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#C8102E] focus:border-transparent outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedType("all")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
            selectedType === "all"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setSelectedType("restaurant")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
            selectedType === "restaurant"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          <UtensilsCrossed className="w-4 h-4" />
          Restaurantes
        </button>
        <button
          onClick={() => setSelectedType("cafe")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
            selectedType === "cafe"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          <Coffee className="w-4 h-4" />
          Cafeterías
        </button>
        <button
          onClick={() => setSelectedType("library")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
            selectedType === "library"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Bibliotecas
        </button>
      </div>

      {/* Places Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPlaces.map((place) => (
          <div
            key={place.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-12 h-12 ${getTypeColor(
                  place.type
                )} rounded-xl flex items-center justify-center`}
              >
                {getTypeIcon(place.type)}
              </div>
              <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-semibold text-gray-700">
                  {place.rating}
                </span>
              </div>
            </div>

            <h3 className="font-bold text-gray-800 text-lg mb-1">
              {place.name}
            </h3>
            <p className="text-sm text-gray-600 mb-3">{place.description}</p>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-medium">{place.distance}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <DollarSign className="w-4 h-4" />
                <span className="text-sm font-semibold">
                  {getPriceLabel(place.price)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPlaces.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-400">No se encontraron lugares</p>
        </div>
      )}
    </div>
  );
}
