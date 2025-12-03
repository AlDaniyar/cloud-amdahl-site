import { useState, useEffect } from 'react';

export default function CloudScalingSimulator() {
  const [vms, setVms] = useState(1);
  const [parallelEfficiency, setParallelEfficiency] = useState(0.9);
  const [baseRequests, setBaseRequests] = useState(100);
  const [totalRequests, setTotalRequests] = useState(100);

  useEffect(() => {
    // Рассчитываем общее количество запросов с учетом закона Амдаля
    const calculateTotalRequests = () => {
      // Применяем закон Амдаля: S = 1 / ((1 - p) + p/n)
      const p = parallelEfficiency;
      const n = vms;

      let speedup;
      if (p === 1) {
        speedup = n; // Идеальный случай
      } else if (p === 0) {
        speedup = 1; // Нет параллелизма
      } else {
        speedup = 1 / ((1 - p) + p / n);
      }

      // Ограничиваем максимальное ускорение
      const maxSpeedup = 1 / (1 - p);
      const effectiveSpeedup = Math.min(speedup, maxSpeedup);

      return Math.floor(baseRequests * effectiveSpeedup);
    };

    setTotalRequests(calculateTotalRequests());
  }, [vms, parallelEfficiency, baseRequests]);

  const efficiencyColor = parallelEfficiency >= 0.8 ? 'text-green-600' :
                        parallelEfficiency >= 0.6 ? 'text-yellow-600' :
                        'text-red-600';

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="grid md:grid-cols-3 gap-8">

        {/* Левая колонка - настройки */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6">Настройки симуляции</h3>

          <div className="space-y-8">
            {/* Количество VM */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="font-medium text-gray-700">
                  Количество виртуальных машин
                </label>
                <span className="font-bold text-blue-600">{vms} VM</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={vms}
                onChange={(e) => setVms(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-600"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>1</span>
                <span>5</span>
                <span>10</span>
              </div>
            </div>

            {/* Эффективность параллелизма */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="font-medium text-gray-700">
                  Эффективность параллелизма
                </label>
                <span className={`font-bold ${efficiencyColor}`}>
                  {(parallelEfficiency * 100).toFixed(0)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={parallelEfficiency}
                onChange={(e) => setParallelEfficiency(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-600"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Насколько хорошо задача распараллеливается.
                Зависит от архитектуры приложения.
              </p>
            </div>

            {/* Базовые запросы */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="font-medium text-gray-700">
                  Базовые запросы в секунду (1 VM)
                </label>
                <span className="font-bold text-green-600">{baseRequests}</span>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                step="10"
                value={baseRequests}
                onChange={(e) => setBaseRequests(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-green-600"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>10</span>
                <span>250</span>
                <span>500</span>
              </div>
            </div>
          </div>
        </div>

        {/* Центральная колонка - визуализация */}
        <div className="flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Визуализация кластера</h3>

          <div className="relative w-64 h-64">
            {/* VM ноды */}
            {Array.from({ length: vms }).map((_, index) => {
              const angle = (index / vms) * 2 * Math.PI;
              const radius = 80;
              const x = radius * Math.cos(angle);
              const y = radius * Math.sin(angle);

              return (
                <div
                  key={index}
                  className="absolute w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg shadow-lg flex items-center justify-center text-white font-bold"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  VM{index + 1}
                </div>
              );
            })}

            {/* Центральный балансировщик */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full shadow-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">LB</span>
              </div>
            </div>

            {/* Соединительные линии */}
            <svg className="absolute inset-0 w-full h-full">
              {Array.from({ length: vms }).map((_, index) => {
                const angle = (index / vms) * 2 * Math.PI;
                const radius = 80;
                const x = radius * Math.cos(angle);
                const y = radius * Math.sin(angle);

                return (
                  <line
                    key={index}
                    x1="50%"
                    y1="50%"
                    x2={`${50 + (x / 128) * 100}%`}
                    y2={`${50 + (y / 128) * 100}%`}
                    stroke="#9CA3AF"
                    strokeWidth="1"
                    strokeDasharray="4"
                  />
                );
              })}
            </svg>
          </div>

          <div className="mt-4 text-center">
            <div className="text-sm text-gray-600">Load Balancer</div>
            <div className="text-sm text-gray-600">→ распределяет запросы →</div>
          </div>
        </div>

        {/* Правая колонка - результаты */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6">Результаты масштабирования</h3>

          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg">
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-1">Общая производительность</div>
                <div className="text-4xl font-bold text-blue-600">
                  {totalRequests} req/sec
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  При {vms} виртуальных машинах
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">Линейное ускорение (идеальное):</span>
                    <span className="font-bold">{baseRequests * vms} req/sec</span>
                  </div>
                  <div className="w-full bg-gray-300 h-2 rounded">
                    <div
                      className="bg-blue-500 h-2 rounded"
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">Реальное ускорение:</span>
                    <span className="font-bold">{totalRequests} req/sec</span>
                  </div>
                  <div className="w-full bg-gray-300 h-2 rounded">
                    <div
                      className="bg-green-500 h-2 rounded"
                      style={{ width: `${(totalRequests / (baseRequests * vms)) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">Потери из-за закона Амдаля:</span>
                    <span className="font-bold text-red-600">
                      {baseRequests * vms - totalRequests} req/sec
                    </span>
                  </div>
                  <div className="w-full bg-gray-300 h-2 rounded">
                    <div
                      className="bg-red-500 h-2 rounded"
                      style={{ width: `${100 - (totalRequests / (baseRequests * vms)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="font-bold text-purple-700 mb-2">Эффективность кластера:</div>
              <div className="text-2xl font-bold text-center">
                {((totalRequests / (baseRequests * vms)) * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600 text-center mt-1">
                от идеального линейного масштабирования
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Выводы */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h4 className="text-lg font-bold text-gray-900 mb-4">Что это показывает?</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="font-bold text-blue-600 mb-2">Для разработчиков:</div>
            <p className="text-gray-700">
              Оптимизируйте последовательные части кода. Даже небольшие улучшения
              могут значительно повысить эффективность масштабирования.
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="font-bold text-purple-600 mb-2">Для архитекторов:</div>
            <p className="text-gray-700">
              Выбирайте архитектурные решения, которые минимизируют
              последовательные операции (например, асинхронная обработка,
              очереди сообщений).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}