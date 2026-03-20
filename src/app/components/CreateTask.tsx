import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, BookOpen, AlertCircle } from "lucide-react";

export function CreateTask() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    course: "",
    date: "",
    priority: "medium",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se guardaría la tarea
    navigate("/app/tasks");
  };

  const courses = [
    "Desarrollo Web",
    "Base de Datos",
    "Matemáticas",
    "Física",
    "Inglés",
    "Programación",
  ];

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/app/tasks")}
          className="flex items-center gap-2 text-gray-600 hover:text-[#C8102E] mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver</span>
        </button>
        <h1 className="text-3xl font-bold text-gray-800">Nueva tarea</h1>
        <p className="text-gray-600 mt-1">
          Agrega una nueva tarea a tu lista
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        {/* Title */}
        <div className="mb-6">
          <label
            htmlFor="title"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Nombre de la tarea
          </label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            placeholder="Ej: Entrega de proyecto final"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#C8102E] focus:border-transparent outline-none transition-all"
            required
          />
        </div>

        {/* Course */}
        <div className="mb-6">
          <label
            htmlFor="course"
            className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            Curso
          </label>
          <select
            id="course"
            value={formData.course}
            onChange={(e) =>
              setFormData({ ...formData, course: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#C8102E] focus:border-transparent outline-none transition-all appearance-none bg-white"
            required
          >
            <option value="">Selecciona un curso</option>
            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="mb-6">
          <label
            htmlFor="date"
            className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            Fecha de entrega
          </label>
          <input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) =>
              setFormData({ ...formData, date: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#C8102E] focus:border-transparent outline-none transition-all"
            required
          />
        </div>

        {/* Priority */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Prioridad
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { value: "low", label: "Baja", color: "green" },
              { value: "medium", label: "Media", color: "yellow" },
              { value: "high", label: "Alta", color: "red" },
            ].map((priority) => (
              <button
                key={priority.value}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, priority: priority.value })
                }
                className={`py-3 px-4 rounded-xl font-semibold text-sm transition-all border-2 ${
                  formData.priority === priority.value
                    ? `border-${priority.color}-500 bg-${priority.color}-50 text-${priority.color}-700`
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {priority.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={() => navigate("/app/tasks")}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-all"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 py-3 px-4 bg-gradient-to-r from-[#C8102E] to-[#8A0C20] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Guardar tarea
          </button>
        </div>
      </form>
    </div>
  );
}
