import { useState } from "react";
import {
  Calendar,
  MapPin,
  Clock,
  Heart,
  Code,
  Mic,
  Music,
  GraduationCap,
  Users,
} from "lucide-react";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  type: "hackathon" | "workshop" | "talk" | "concert" | "fair";
  attendees: number;
  saved: boolean;
}

export function Events() {
  const [events, setEvents] = useState<Event[]>([
    {
      id: 1,
      title: "Hackathon UNI 2026",
      date: "2026-03-25",
      time: "09:00 AM",
      location: "Centro de Innovación",
      type: "hackathon",
      attendees: 250,
      saved: false,
    },
    {
      id: 2,
      title: "Workshop: React Avanzado",
      date: "2026-03-22",
      time: "03:00 PM",
      location: "Lab 301",
      type: "workshop",
      attendees: 45,
      saved: true,
    },
    {
      id: 3,
      title: "Charla: Inteligencia Artificial",
      date: "2026-03-28",
      time: "10:00 AM",
      location: "Auditorio Principal",
      type: "talk",
      attendees: 180,
      saved: false,
    },
    {
      id: 4,
      title: "Concierto de Primavera",
      date: "2026-03-30",
      time: "06:00 PM",
      location: "Plaza Central",
      type: "concert",
      attendees: 500,
      saved: false,
    },
    {
      id: 5,
      title: "Feria de Empleo Tech",
      date: "2026-04-05",
      time: "09:00 AM",
      location: "Pabellón A",
      type: "fair",
      attendees: 320,
      saved: true,
    },
    {
      id: 6,
      title: "Workshop: Diseño UX/UI",
      date: "2026-03-27",
      time: "02:00 PM",
      location: "Sala 205",
      type: "workshop",
      attendees: 50,
      saved: false,
    },
  ]);

  const [selectedType, setSelectedType] = useState<string>("all");

  const toggleSave = (id: number) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, saved: !event.saved } : event
      )
    );
  };

  const filteredEvents = events.filter(
    (event) => selectedType === "all" || event.type === selectedType
  );

  const getEventIcon = (type: string) => {
    switch (type) {
      case "hackathon":
        return <Code className="w-5 h-5" />;
      case "workshop":
        return <GraduationCap className="w-5 h-5" />;
      case "talk":
        return <Mic className="w-5 h-5" />;
      case "concert":
        return <Music className="w-5 h-5" />;
      case "fair":
        return <Users className="w-5 h-5" />;
      default:
        return <Calendar className="w-5 h-5" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case "hackathon":
        return "from-purple-500 to-pink-500";
      case "workshop":
        return "from-red-500 to-rose-500";
      case "talk":
        return "from-orange-500 to-red-500";
      case "concert":
        return "from-pink-500 to-rose-500";
      case "fair":
        return "from-red-600 to-red-800";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const getEventTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      hackathon: "Hackathon",
      workshop: "Taller",
      talk: "Charla",
      concert: "Concierto",
      fair: "Feria",
    };
    return labels[type] || type;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Eventos universitarios
        </h1>
        <p className="text-gray-600">
          Descubre y participa en eventos de tu universidad
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedType("all")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
            selectedType === "all"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setSelectedType("hackathon")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
            selectedType === "hackathon"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          <Code className="w-4 h-4" />
          Hackathons
        </button>
        <button
          onClick={() => setSelectedType("workshop")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
            selectedType === "workshop"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          Talleres
        </button>
        <button
          onClick={() => setSelectedType("talk")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
            selectedType === "talk"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          <Mic className="w-4 h-4" />
          Charlas
        </button>
        <button
          onClick={() => setSelectedType("concert")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
            selectedType === "concert"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          <Music className="w-4 h-4" />
          Conciertos
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all"
          >
            {/* Event Header */}
            <div
              className={`bg-gradient-to-r ${getEventColor(
                event.type
              )} p-4 text-white`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {getEventIcon(event.type)}
                  <span className="text-sm font-medium opacity-90">
                    {getEventTypeLabel(event.type)}
                  </span>
                </div>
                <button
                  onClick={() => toggleSave(event.id)}
                  className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      event.saved ? "fill-white" : ""
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Event Content */}
            <div className="p-5">
              <h3 className="font-bold text-gray-800 text-lg mb-3">
                {event.title}
              </h3>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{event.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">
                    {event.attendees} interesados
                  </span>
                </div>
              </div>

              <button
                className={`w-full mt-4 py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
                  event.saved
                    ? "bg-gray-100 text-gray-600 border border-gray-200"
                    : "bg-gradient-to-r from-[#C8102E] to-[#8A0C20] text-white shadow-md hover:shadow-lg"
                }`}
              >
                {event.saved ? "Guardado" : "Me interesa"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-400">No hay eventos disponibles</p>
        </div>
      )}
    </div>
  );
}
