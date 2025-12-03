export default function ParallelPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto animate-fadeIn">
        <h1 className="text-4xl font-bold text-green-800 mb-6">Параллельные вычисления</h1>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Что такое параллельные вычисления?</h2>
          <p className="text-gray-700 mb-6 text-lg">
            Параллельные вычисления — это выполнение множества вычислений одновременно.
            В облачных средах это позволяет обрабатывать большие объемы данных и выполнять сложные задачи быстрее.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-green-700 mb-3">Зачем нужен параллелизм в облаках?</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Обработка больших данных (Big Data)</li>
                <li>• Машинное обучение и AI</li>
                <li>• Научные вычисления</li>
                <li>• Веб-сервисы с высокой нагрузкой</li>
              </ul>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-700 mb-3">Типы параллелизма</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Параллелизм по данным</li>
                <li>• Параллелизм по задачам</li>
                <li>• Конвейерный параллелизм</li>
                <li>• Распределенные вычисления</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Scaling Up vs Scaling Out</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-r from-green-100 to-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-green-800 mb-4">Vertical Scaling (Scaling Up)</h3>
              <p className="text-gray-700 mb-4">
                Увеличение мощности одного сервера:
              </p>
              <ul className="text-gray-700 space-y-2">
                <li>• Больше CPU ядер</li>
                <li>• Больше RAM</li>
                <li>• Быстрее диски</li>
                <li className="font-semibold">Преимущество: простота</li>
                <li className="font-semibold">Ограничение: физические пределы</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-800 mb-4">Horizontal Scaling (Scaling Out)</h3>
              <p className="text-gray-700 mb-4">
                Добавление большего количества серверов:
              </p>
              <ul className="text-gray-700 space-y-2">
                <li>• Больше виртуальных машин</li>
                <li>• Кластеры Kubernetes</li>
                <li>• Распределенные системы</li>
                <li className="font-semibold">Преимущество: практически неограниченное масштабирование</li>
                <li className="font-semibold">Сложность: координация между узлами</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Связь с облачными вычислениями</h2>
          <p className="text-gray-700 mb-6">
            Облачные платформы идеально подходят для параллельных вычислений, потому что они позволяют:
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-blue-600 mb-3">1.</div>
              <h3 className="font-bold text-gray-900 mb-2">Быстрое выделение ресурсов</h3>
              <p className="text-gray-700">Создание сотен VM за минуты</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-green-600 mb-3">2.</div>
              <h3 className="font-bold text-gray-900 mb-2">Автоматическое масштабирование</h3>
              <p className="text-gray-700">Auto-scaling группы в зависимости от нагрузки</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-purple-600 mb-3">3.</div>
              <h3 className="font-bold text-gray-900 mb-2">Эластичность</h3>
              <p className="text-gray-700">Платите только за используемые ресурсы</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}