import { useState } from "react";
import { Plus, Filter, CheckCircle2, Circle, Clock } from "lucide-react";
import { Link } from "react-router";

interface Task {
  id: number;
  title: string;
  course: string;
  date: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

export function Tasks() {
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Entrega proyecto final",
      course: "Desarrollo Web",
      date: "2026-03-20",
      priority: "high",
      completed: false,
    },
    {
      id: 2,
      title: "Leer capítulo 5",
      course: "Base de Datos",
      date: "2026-03-21",
      priority: "medium",
      completed: false,
    },
    {
      id: 3,
      title: "Resolver ejercicios 1-10",
      course: "Matemáticas",
      date: "2026-03-24",
      priority: "low",
      completed: true,
    },
    {
      id: 4,
      title: "Preparar presentación",
      course: "Inglés",
      date: "2026-03-22",
      priority: "medium",
      completed: false,
    },
    {
      id: 5,
      title: "Informe de laboratorio",
      course: "Física",
      date: "2026-03-25",
      priority: "high",
      completed: false,
    },
  ]);

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const priorityColors = {
    high: "border-l-red-500 bg-red-50",
    medium: "border-l-yellow-500 bg-yellow-50",
    low: "border-l-green-500 bg-green-50",
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return "Hoy";
    if (date.toDateString() === tomorrow.toDateString()) return "Mañana";

    return date.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">Mis Tareas</h1>
        <p className="text-gray-600">
          {tasks.filter((t) => !t.completed).length} tareas pendientes
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
            filter === "all"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          Todas ({tasks.length})
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
            filter === "pending"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          Pendientes ({tasks.filter((t) => !t.completed).length})
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
            filter === "completed"
              ? "bg-[#C8102E] text-white shadow-md"
              : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E]"
          }`}
        >
          Completadas ({tasks.filter((t) => t.completed).length})
        </button>
        <button className="px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap bg-white text-gray-600 border border-gray-200 hover:border-[#C8102E] transition-all flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Filtrar
        </button>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <p className="text-gray-400">No hay tareas en esta categoría</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${
                priorityColors[task.priority]
              } border-r border-t border-b border-gray-100 hover:shadow-md transition-all`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleTask(task.id)}
                  className="mt-1 flex-shrink-0"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-[#8A0C20]" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-300 hover:text-[#C8102E] transition-colors" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <h3
                    className={`font-semibold text-gray-800 ${
                      task.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {task.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">{task.course}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(task.date)}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        task.priority === "high"
                          ? "bg-red-100 text-red-700"
                          : task.priority === "medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {task.priority === "high"
                        ? "Alta"
                        : task.priority === "medium"
                        ? "Media"
                        : "Baja"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <Link
        to="/app/tasks/new"
        className="fixed bottom-20 right-4 md:bottom-8 md:right-8 w-14 h-14 bg-gradient-to-r from-[#C8102E] to-[#8A0C20] rounded-full shadow-lg flex items-center justify-center text-white hover:shadow-xl transition-all transform hover:scale-110 active:scale-95 z-40"
      >
        <Plus className="w-6 h-6" />
      </Link>
    </div>
  );
}
