export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-2xl font-bold text-blue-400">CloudParallel</h3>
            <p className="text-gray-400 mt-2">
              Исследование облачных технологий и параллельных вычислений
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Образовательный проект
            </p>
            <p className="text-gray-500 text-sm mt-1">
              Для изучения облачных вычислений, параллелизма и закона Амдаля
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}