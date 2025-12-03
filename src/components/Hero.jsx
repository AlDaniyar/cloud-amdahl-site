import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-16 px-4">
      <div className="container mx-auto text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Облачные вычисления и параллелизм
        </h1>
        <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
          Исследуйте мир облачных технологий, параллельных вычислений
          и фундаментальных законов производительности
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/cloud"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Облачные вычисления
          </Link>
          <Link
            to="/amdahl"
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Интерактивные симуляции
          </Link>
        </div>
      </div>
    </div>
  );
}