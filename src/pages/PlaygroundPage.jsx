import PythonPlayground from "../components/PythonPlayground";
import ArchitectureComparison from "../components/ArchitectureComparison";

export default function PlaygroundPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">

        {/* Заголовок */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🚀 Интерактивная лаборатория
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Экспериментируйте с кодом, сравнивайте архитектуры и визуализируйте результаты
          </p>
        </div>

        {/* Python Playground */}
        <div className="mb-12">
          <PythonPlayground />
        </div>

        {/* Architecture Comparison */}
        <div>
          <ArchitectureComparison />
        </div>

        {/* Дополнительные инструменты */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Другие инструменты для экспериментов</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="text-2xl font-bold text-blue-600 mb-3">📊 Cost Calculator</div>
              <p className="text-gray-700 mb-4">
                Рассчитайте стоимость облачной инфраструктуры в зависимости от архитектуры
              </p>
              <div className="text-blue-600 font-medium">В разработке...</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="text-2xl font-bold text-green-600 mb-3">⚡ Performance Simulator</div>
              <p className="text-gray-700 mb-4">
                Симулируйте нагрузку на разные архитектуры и сравните производительность
              </p>
              <div className="text-green-600 font-medium">В разработке...</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
              <div className="text-2xl font-bold text-purple-600 mb-3">🔄 Migration Planner</div>
              <p className="text-gray-700 mb-4">
                Планируйте миграцию с монолита на микросервисы с оценкой сложности
              </p>
              <div className="text-purple-600 font-medium">В разработке...</div>
            </div>
          </div>
        </div>

        {/* Инструкция */}
        <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6">Как использовать лабораторию?</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-yellow-300 mb-4">Для студентов:</h3>
              <ol className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                  <span>Изучите теорию на соответствующей странице</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-green-500 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                  <span>Поэкспериментируйте с параметрами в симуляторах</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-purple-500 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                  <span>Напишите свой код для решения задач</span>
                </li>
              </ol>
            </div>

            <div>
              <h3 className="text-xl font-bold text-yellow-300 mb-4">Для разработчиков:</h3>
              <ol className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                  <span>Сравните архитектуры для своего проекта</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-green-500 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                  <span>Рассчитайте ожидаемую производительность</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-purple-500 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                  <span>Оцените сложность миграции между архитектурами</span>
                </li>
              </ol>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}