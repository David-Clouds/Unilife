import {
  Clock,
  BookOpen,
  Bell,
  TrendingUp,
  Trophy,
  Zap,
  CheckCircle2,
} from "lucide-react";

export function Dashboard() {
  const upcomingTasks = [
    {
      id: 1,
      title: "Entrega proyecto final",
      course: "Desarrollo Web",
      time: "Hoy, 11:59 PM",
      priority: "high",
    },
    {
      id: 2,
      title: "Leer capítulo 5",
      course: "Base de Datos",
      time: "Mañana, 8:00 AM",
      priority: "medium",
    },
    {
      id: 3,
      title: "Resolver ejercicios",
      course: "Matemáticas",
      time: "Lun, 10:00 AM",
      priority: "low",
    },
  ];

  const todaySchedule = [
    { time: "08:00", course: "Matemáticas Discretas", room: "Aula 201" },
    { time: "10:00", course: "Programación Web", room: "Lab 3" },
    { time: "14:00", course: "Base de Datos", room: "Aula 105" },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          Hola, María 👋
        </h1>
        <p className="text-gray-600">
          Viernes, 20 de Marzo, 2026 • 3 tareas pendientes
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#C8102E]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">12</p>
              <p className="text-xs text-gray-600">Completadas</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Trophy className="w-5 h-5 text-[#8A0C20]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">850</p>
              <p className="text-xs text-gray-600">Puntos</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">7</p>
              <p className="text-xs text-gray-600">Racha días</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">92%</p>
              <p className="text-xs text-gray-600">Progreso</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Upcoming Tasks */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#C8102E]" />
                Próximas tareas
              </h2>
              <a
                href="/app/tasks"
                className="text-sm text-[#C8102E] hover:text-[#8A0C20] font-medium transition-colors"
              >
                Ver todas
              </a>
            </div>

            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-4 border border-gray-100 rounded-xl hover:shadow-md transition-all cursor-pointer"
                >
                  <div
                    className={`w-1 h-full rounded-full ${
                      task.priority === "high"
                        ? "bg-red-500"
                        : task.priority === "medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {task.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{task.course}</p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {task.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendation Card */}
          <div className="bg-gradient-to-r from-[#C8102E] to-[#8A0C20] rounded-xl p-6 mt-6 text-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm opacity-90 mb-1">💡 Recomendación del día</p>
                <h3 className="text-xl font-bold mb-2">
                  Técnica Pomodoro para estudiar
                </h3>
                <p className="text-sm opacity-90 mb-4">
                  Trabaja 25 minutos, descansa 5. Mejora tu concentración y
                  productividad.
                </p>
                <button className="bg-white text-[#C8102E] px-4 py-2 rounded-lg font-semibold text-sm hover:shadow-lg transition-all">
                  Aprender más
                </button>
              </div>
              <BookOpen className="w-12 h-12 opacity-20" />
            </div>
          </div>
        </div>

        {/* Today's Schedule & Reminders */}
        <div className="space-y-6">
          {/* Schedule */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#C8102E]" />
              Horario de hoy
            </h2>
            <div className="space-y-3">
              {todaySchedule.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-3 border border-gray-100 rounded-lg"
                >
                  <div className="text-sm font-semibold text-[#C8102E]">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-800">
                      {item.course}
                    </p>
                    <p className="text-xs text-gray-600">{item.room}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reminders */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#C8102E]" />
              Recordatorios
            </h2>
            <div className="space-y-3">
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm font-semibold text-gray-800">
                  📚 Inscripción de cursos
                </p>
                <p className="text-xs text-gray-600 mt-1">Cierra en 3 días</p>
              </div>
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-semibold text-gray-800">
                  🎓 Hackathon UNI
                </p>
                <p className="text-xs text-gray-600 mt-1">25 de Marzo</p>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#C8102E]" />
              Insignias
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {["🏆", "⭐", "🎯", "🔥", "💎", "🚀"].map((badge, i) => (
                <div
                  key={i}
                  className="aspect-square bg-gradient-to-br from-[#C8102E] to-[#8A0C20] rounded-xl flex items-center justify-center text-2xl"
                >
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
