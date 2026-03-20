import {
  User,
  Mail,
  GraduationCap,
  BookOpen,
  Trophy,
  Settings,
  CheckCircle2,
  Zap,
  Award,
  TrendingUp,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router";

export function Profile() {
  const navigate = useNavigate();

  const courses = [
    "Desarrollo Web",
    "Base de Datos",
    "Matemáticas Discretas",
    "Programación Web",
    "Física I",
    "Inglés Técnico",
  ];

  const achievements = [
    {
      id: 1,
      title: "Estudiante Productivo",
      description: "Completó 10 tareas esta semana",
      icon: "🏆",
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 2,
      title: "Racha de 7 días",
      description: "Usó la app 7 días seguidos",
      icon: "🔥",
      color: "from-red-400 to-pink-500",
    },
    {
      id: 3,
      title: "Explorador",
      description: "Visitó 5 lugares nuevos",
      icon: "🗺️",
      color: "from-red-400 to-rose-500",
    },
    {
      id: 4,
      title: "Social",
      description: "Asistió a 3 eventos",
      icon: "🎉",
      color: "from-purple-400 to-pink-500",
    },
    {
      id: 5,
      title: "Puntual",
      description: "Entregó 15 tareas a tiempo",
      icon: "⏰",
      color: "from-red-600 to-red-800",
    },
    {
      id: 6,
      title: "Dedicación",
      description: "100 horas de estudio",
      icon: "📚",
      color: "from-indigo-400 to-purple-500",
    },
  ];

  const stats = [
    {
      label: "Tareas completadas",
      value: "45",
      icon: CheckCircle2,
      color: "text-[#8A0C20]",
    },
    {
      label: "Puntos totales",
      value: "850",
      icon: Trophy,
      color: "text-yellow-500",
    },
    {
      label: "Racha actual",
      value: "7 días",
      icon: Zap,
      color: "text-orange-500",
    },
    {
      label: "Promedio",
      value: "92%",
      icon: TrendingUp,
      color: "text-[#C8102E]",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      {/* Profile Card */}
      <div className="bg-gradient-to-r from-[#C8102E] to-[#8A0C20] rounded-2xl p-6 md:p-8 text-white mb-6 shadow-lg">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Avatar */}
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
            <User className="w-12 h-12 text-[#C8102E]" />
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold mb-2">María González</h1>
            <div className="flex flex-col md:flex-row items-center gap-4 text-white/90">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">maria.gonzalez@uni.edu.pe</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span className="text-sm">Ingeniería de Sistemas</span>
              </div>
            </div>
          </div>

          {/* Settings Button */}
          <button className="p-3 bg-white/20 hover:bg-white/30 rounded-xl transition-colors">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <Icon className={`w-8 h-8 ${stat.color} mb-2`} />
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-xs text-gray-600 mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Courses */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#C8102E]" />
          Mis cursos
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {courses.map((course, index) => (
            <div
              key={index}
              className="p-3 border border-gray-200 rounded-lg hover:border-[#C8102E] hover:bg-red-50 transition-all cursor-pointer"
            >
              <p className="text-sm font-semibold text-gray-800">{course}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#C8102E]" />
          Insignias y logros
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all"
            >
              <div
                className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center text-3xl mb-3 mx-auto`}
              >
                {achievement.icon}
              </div>
              <h3 className="font-bold text-sm text-gray-800 text-center mb-1">
                {achievement.title}
              </h3>
              <p className="text-xs text-gray-600 text-center">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-gray-800">
            Progreso semanal
          </h2>
          <span className="text-2xl font-bold text-[#C8102E]">92%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-[#C8102E] to-[#8A0C20] h-full rounded-full transition-all"
            style={{ width: "92%" }}
          />
        </div>
        <p className="text-sm text-gray-600 mt-2">
          ¡Excelente trabajo! Sigue así para mantener tu racha.
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button className="w-full bg-white border border-gray-200 text-gray-700 py-3 px-4 rounded-xl font-semibold hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
          <Settings className="w-5 h-5" />
          Configuración
        </button>
        <button
          onClick={() => navigate("/")}
          className="w-full bg-white border border-red-200 text-red-600 py-3 px-4 rounded-xl font-semibold hover:bg-red-50 transition-all flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
