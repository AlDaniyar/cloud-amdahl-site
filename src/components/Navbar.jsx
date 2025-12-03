import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-800 to-purple-800 text-white p-4 shadow-xl">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-blue-300 transition-colors">
          CloudParallel
        </Link>
        <div className="flex gap-4 md:gap-6">
          <Link to="/" className="hover:text-yellow-300 transition-colors font-semibold px-2 py-1 rounded hover:bg-white/10">
            Главная
          </Link>
          <Link to="/theory" className="hover:text-yellow-300 transition-colors font-semibold px-2 py-1 rounded hover:bg-white/10">
            Теория
          </Link>
          <Link to="/cloud" className="hover:text-yellow-300 transition-colors font-semibold px-2 py-1 rounded hover:bg-white/10">
            Облака
          </Link>
          <Link to="/parallel" className="hover:text-yellow-300 transition-colors font-semibold px-2 py-1 rounded hover:bg-white/10">
            Параллелизм
          </Link>
          <Link to="/amdahl" className="hover:text-yellow-300 transition-colors font-semibold px-2 py-1 rounded hover:bg-white/10">
            Закон Амдаля
          </Link>
          <Link to="/playground" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold px-3 py-1 rounded transition-colors">
            🚀 Playground
          </Link>
        </div>
      </div>
    </nav>
  );
}