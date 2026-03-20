import {
  Clock,
  BookOpen,
  Bell,
  TrendingUp,
  Trophy,
  Zap,
  CheckCircle2,
  FileText,
  Calendar,
  MapPin,
  Book,
} from "lucide-react";
import pomodoroImage from "figma:asset/637ab3d26ed02d777fa417fa752cfbb634f9f819.png";

export function Dashboard() {
  const upcomingTasks = [
    {
      id: 1,
      title: "Entrega proyecto final",
      course: "Desarrollo Web",
      time: "Hoy, 11:59 PM",
      icon: FileText,
      color: "bg-blue-100",
      iconColor: "text-blue-600",
      borderColor: "border-blue-200",
    },
    {
      id: 2,
      title: "Leer capítulo 5",
      course: "Base de Datos",
      time: "Mañana, 8:00 AM",
      icon: Book,
      color: "bg-green-100",
      iconColor: "text-green-600",
      borderColor: "border-green-200",
    },
    {
      id: 3,
      title: "Resolver ejercicios",
      course: "Matemáticas",
      time: "Lun, 10:00 AM",
      icon: BookOpen,
      color: "bg-yellow-100",
      iconColor: "text-yellow-600",
      borderColor: "border-yellow-200",
    },
  ];

  const todaySchedule = [
    {
      time: "08:00",
      course: "Matemáticas Discretas",
      room: "Aula 201",
      icon: BookOpen,
      color: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      time: "10:00",
      course: "Programación Web",
      room: "Aula 3",
      icon: FileText,
      color: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      time: "14:00",
      course: "Base de Datos",
      room: "Aula 105",
      icon: Book,
      color: "bg-yellow-100",
      iconColor: "text-yellow-600",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white drop-shadow-lg mb-1">
          Hola, María 👋
        </h1>
        <p className="text-white drop-shadow-md">
          Viernes, 20 de Marzo, 2026
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-md border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-pink-50 rounded-full flex items-center justify-center border-2 border-pink-200">
              <CheckCircle2 className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">12</p>
              <p className="text-xs text-gray-600">Completadas</p>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-md border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center border-2 border-yellow-200">
              <Trophy className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">850</p>
              <p className="text-xs text-gray-600">Puntos</p>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-md border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center border-2 border-orange-200">
              <Zap className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">7</p>
              <p className="text-xs text-gray-600">Racha</p>
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-md border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="#fee2e2"
                  strokeWidth="4"
                  fill="none"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="#8A0C20"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 20 * 0.92} ${
                    2 * Math.PI * 20
                  }`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-[#8A0C20]">
                92%
              </div>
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
        <div className="md:col-span-1">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-md border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#8A0C20] flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Próximas tareas
              </h2>
              <button className="text-xs px-3 py-1 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors">
                Ver todas
              </button>
            </div>

            <div className="space-y-3">
              {upcomingTasks.map((task) => {
                const Icon = task.icon;
                return (
                  <div
                    key={task.id}
                    className={`flex items-start gap-3 p-3 ${task.color} border ${task.borderColor} rounded-xl hover:shadow-md transition-all cursor-pointer`}
                  >
                    <div
                      className={`w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}
                    >
                      <Icon className={`w-5 h-5 ${task.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 text-sm">
                        {task.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {task.course}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {task.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="md:col-span-1">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-md border border-gray-200 p-5">
            <h2 className="text-lg font-bold text-[#8A0C20] mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Horario de hoy
            </h2>
            <div className="space-y-3">
              {todaySchedule.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className={`flex gap-3 p-3 ${item.color} rounded-xl border border-gray-200`}
                  >
                    <div className="text-sm font-bold text-[#8A0C20] min-w-[45px]">
                      {item.time}
                    </div>
                    <div
                      className={`w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}
                    >
                      <Icon className={`w-5 h-5 ${item.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-800">
                        {item.course}
                      </p>
                      <p className="text-xs text-gray-600">{item.room}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Reminders */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-md border border-gray-200 p-5">
            <h2 className="text-lg font-bold text-[#8A0C20] mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Recordatorios
            </h2>
            <div className="space-y-3">
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-xl flex items-start gap-3">
                <Calendar className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Inscripción de cursos
                  </p>
                  <p className="text-xs text-gray-600 mt-1">Cierra en 3 días</p>
                  <span className="inline-block mt-2 text-xs bg-[#C8102E] text-white px-2 py-1 rounded-full">
                    attention
                  </span>
                </div>
              </div>

              <div className="p-3 bg-orange-50 border border-orange-200 rounded-xl flex items-start gap-3">
                <Calendar className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Hackathon UNI
                  </p>
                  <p className="text-xs text-gray-600 mt-1">25 de Marzo</p>
                  <span className="inline-block mt-2 text-xs bg-orange-500 text-white px-2 py-1 rounded-full">
                    event
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendation Card */}
          <div className="bg-gradient-to-br from-red-50 to-white border-2 border-[#8A0C20] rounded-2xl p-5 shadow-md">
            <div className="flex items-start gap-3 mb-3">
              <MapPin className="w-5 h-5 text-[#8A0C20] flex-shrink-0" />
              <p className="text-sm font-semibold text-[#8A0C20]">
                Recomendación del día
              </p>
            </div>
            <h3 className="text-base font-bold text-gray-800 mb-2">
              Técnica Pomodoro para estudiar
            </h3>
            <p className="text-xs text-gray-600 mb-3">Pomodoro.</p>
            <div className="flex items-center justify-between">
              <button className="bg-[#C8102E] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#8A0C20] transition-colors">
                Aprender más
              </button>
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md">
                <img
                  src={pomodoroImage}
                  alt="Pomodoro"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
