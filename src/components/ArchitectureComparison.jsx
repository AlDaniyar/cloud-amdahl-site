import { useState, useEffect } from 'react';

export default function ArchitectureComparison() {
  const [selectedArchitecture, setSelectedArchitecture] = useState('monolith');
  const [workload, setWorkload] = useState(1000);
  const [results, setResults] = useState({});

  const architectures = {
    monolith: {
      name: "Монолит",
      description: "Единое приложение на одном сервере",
      pros: ["Простота разработки", "Простота деплоя", "Локальные вызовы"],
      cons: ["Сложное масштабирование", "Единая точка отказа", "Сложное обновление"],
      parallelEfficiency: 0.3,
      scalingFactor: 1.5,
      costPerVM: 100
    },
    microservices: {
      name: "Микросервисы",
      description: "Независимые сервисы, общающиеся по сети",
      pros: ["Независимое масштабирование", "Гибкость технологий", "Устойчивость к отказам"],
      cons: ["Сложность оркестрации", "Задержки сети", "Сложность отладки"],
      parallelEfficiency: 0.7,
      scalingFactor: 3.0,
      costPerVM: 120
    },
    serverless: {
      name: "Serverless/FaaS",
      description: "Функции как сервис, оплата по использованию",
      pros: ["Автомасштабирование", "Нет управления серверами", "Оплата по использованию"],
      cons: ["Холодный старт", "Ограничения времени выполнения", "Вендор-лок"],
      parallelEfficiency: 0.9,
      scalingFactor: 4.5,
      costPerVM: 50  // Ниже, так как оплата по использованию
    },
    eventDriven: {
      name: "Event-Driven",
      description: "Асинхронная обработка через события",
      pros: ["Высокая масштабируемость", "Слабая связанность", "Устойчивость к пикам"],
      cons: ["Сложность гарантий доставки", "Сложность отладки", "Eventual consistency"],
      parallelEfficiency: 0.85,
      scalingFactor: 4.0,
      costPerVM: 110
    }
  };

  useEffect(() => {
    const calculateResults = () => {
      const arch = architectures[selectedArchitecture];

      // Базовые метрики
      const basePerformance = 100; // условных операций в секунду на 1 VM
      const maxVMs = 10;

      // Рассчитываем для разного количества VM
      const scalingData = [];
      for (let vms = 1; vms <= maxVMs; vms++) {
        // Применяем закон Амдаля с учетом эффективности архитектуры
        const speedup = arch.parallelEfficiency === 1
          ? vms
          : 1 / ((1 - arch.parallelEfficiency) + arch.parallelEfficiency / vms);

        const performance = basePerformance * speedup * arch.scalingFactor;
        const cost = vms * arch.costPerVM;
        const efficiency = (speedup / vms) * 100;

        scalingData.push({
          vms,
          performance: Math.round(performance),
          cost,
          efficiency: Math.round(efficiency),
          speedup: parseFloat(speedup.toFixed(2))
        });
      }

      // Определяем рекомендуемое количество VM для заданной нагрузки
      let recommendedVMs = 1;
      for (let i = 0; i < scalingData.length; i++) {
        if (scalingData[i].performance >= workload) {
          recommendedVMs = scalingData[i].vms;
          break;
        }
      }

      // Если ни одна конфигурация не справляется, берем максимальную
      if (recommendedVMs === 1 && scalingData[scalingData.length - 1].performance < workload) {
        recommendedVMs = maxVMs;
      }

      const recommended = scalingData.find(data => data.vms === recommendedVMs) || scalingData[scalingData.length - 1];

      // Рассчитываем дополнительные метрики
      const actualPerformance = recommended.performance;
      const headroom = actualPerformance - workload;
      const headroomPercent = Math.round((headroom / workload) * 100);
      const isOverloaded = actualPerformance < workload;
      const performanceGap = isOverloaded ? workload - actualPerformance : 0;

      setResults({
        currentArch: arch,
        scalingData,
        recommendedVMs,
        recommendedPerformance: actualPerformance,
        recommendedCost: recommended.cost,
        recommendedEfficiency: recommended.efficiency,
        recommendedSpeedup: recommended.speedup,
        headroom,
        headroomPercent,
        isOverloaded,
        performanceGap,
        workload: workload
      });
    };

    calculateResults();
  }, [selectedArchitecture, workload]);

  const getWorkloadLevel = (load) => {
    if (load < 1000) return { text: "Низкая", color: "text-green-600", bg: "bg-green-100" };
    if (load < 3000) return { text: "Средняя", color: "text-yellow-600", bg: "bg-yellow-100" };
    return { text: "Высокая", color: "text-red-600", bg: "bg-red-100" };
  };

  const workloadLevel = getWorkloadLevel(workload);

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Сравнение облачных архитектур</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Левая часть - выбор архитектуры */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Выберите архитектуру</h3>

          <div className="space-y-4">
            {Object.entries(architectures).map(([key, arch]) => (
              <div
                key={key}
                onClick={() => setSelectedArchitecture(key)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all transform hover:scale-[1.02] ${
                  selectedArchitecture === key
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow'
                }`}
              >
                <div className="font-bold text-gray-900 mb-1">{arch.name}</div>
                <div className="text-sm text-gray-600 mb-3">{arch.description}</div>

                <div className="flex items-center mb-2">
                  <div className="text-xs font-medium text-gray-700 mr-2">Параллельная эффективность:</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                      style={{ width: `${arch.parallelEfficiency * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs font-bold text-green-600 ml-2">
                    {Math.round(arch.parallelEfficiency * 100)}%
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs font-medium text-gray-700">Масштабируемость:</div>
                  <div className="font-bold text-blue-600">{arch.scalingFactor.toFixed(1)}x</div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-xs font-medium text-gray-700">Стоимость/VM:</div>
                  <div className="font-bold text-purple-600">${arch.costPerVM}/мес</div>
                </div>
              </div>
            ))}
          </div>

          {/* Нагрузка */}
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <label className="font-medium text-gray-700">
                Ожидаемая нагрузка системы
              </label>
              <div className={`px-3 py-1 rounded-full font-bold ${workloadLevel.color} ${workloadLevel.bg}`}>
                {workloadLevel.text}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-700">Текущая нагрузка:</span>
                <span className="font-bold text-purple-600">{workload} опер/сек</span>
              </div>
              <input
                type="range"
                min="100"
                max="5000"
                step="100"
                value={workload}
                onChange={(e) => setWorkload(parseInt(e.target.value))}
                className="w-full h-3 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-purple-600 [&::-webkit-slider-thumb]:shadow-lg"
              />
            </div>

            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <div className="text-center">
                <div className="font-bold">100</div>
                <div>очень низкая</div>
              </div>
              <div className="text-center">
                <div className="font-bold">2500</div>
                <div>средняя</div>
              </div>
              <div className="text-center">
                <div className="font-bold">5000</div>
                <div>очень высокая</div>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <button
                onClick={() => setWorkload(1000)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors text-sm"
              >
                Сбросить до 1000 опер/сек
              </button>
            </div>
          </div>
        </div>

        {/* Центральная часть - характеристики */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Характеристики архитектуры</h3>

          {results.currentArch && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{results.currentArch.name}</div>
                  <div className="text-gray-700">{results.currentArch.description}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                    <div className="text-sm text-gray-600 mb-1">Эффективность</div>
                    <div className="text-2xl font-bold text-green-600">
                      {Math.round(results.currentArch.parallelEfficiency * 100)}%
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                    <div className="text-sm text-gray-600 mb-1">Масштабируемость</div>
                    <div className="text-2xl font-bold text-blue-600">
                      {results.currentArch.scalingFactor.toFixed(1)}x
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                    <div className="text-sm text-gray-600 mb-1">Стоимость VM</div>
                    <div className="text-xl font-bold text-purple-600">
                      ${results.currentArch.costPerVM}/мес
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg text-center shadow-sm">
                    <div className="text-sm text-gray-600 mb-1">Уровень сложности</div>
                    <div className="text-xl font-bold text-orange-600">
                      {selectedArchitecture === 'monolith' ? 'Низкий' :
                       selectedArchitecture === 'microservices' ? 'Высокий' :
                       selectedArchitecture === 'serverless' ? 'Средний' : 'Высокий'}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Преимущества
                </h4>
                <ul className="space-y-2">
                  {results.currentArch.pros.map((pro, index) => (
                    <li key={index} className="flex items-start bg-green-50 p-3 rounded-lg">
                      <span className="text-green-500 mr-2 mt-1">•</span>
                      <span className="text-gray-700">{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="text-red-500">✗</span>
                  Недостатки
                </h4>
                <ul className="space-y-2">
                  {results.currentArch.cons.map((con, index) => (
                    <li key={index} className="flex items-start bg-red-50 p-3 rounded-lg">
                      <span className="text-red-500 mr-2 mt-1">•</span>
                      <span className="text-gray-700">{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Правая часть - рекомендации */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Рекомендации по масштабированию</h3>

          {results.recommendedPerformance && (
            <div className="space-y-6">
              <div className={`p-6 rounded-xl ${
                results.isOverloaded
                  ? 'bg-gradient-to-r from-red-50 to-red-100 border border-red-200'
                  : results.headroomPercent > 50
                    ? 'bg-gradient-to-r from-green-50 to-green-100 border border-green-200'
                    : 'bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200'
              }`}>
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-1">
                    {results.isOverloaded ? '⚠️ ТРЕБУЕТСЯ УВЕЛИЧЕНИЕ' : '✅ ОПТИМАЛЬНАЯ КОНФИГУРАЦИЯ'}
                  </div>
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {results.recommendedVMs} VM
                  </div>
                  <div className="text-gray-700 font-medium">
                    Рекомендуемое количество виртуальных машин
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    для нагрузки <span className="font-bold">{workload} опер/сек</span>
                  </div>
                </div>
              </div>

              {/* Индикатор производительности */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Производительность системы:</span>
                    <span className={`font-bold ${
                      results.isOverloaded ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {results.recommendedPerformance} опер/сек
                    </span>
                  </div>
                  <div className="w-full bg-gray-300 h-3 rounded-full">
                    <div
                      className={`h-3 rounded-full ${
                        results.isOverloaded ? 'bg-red-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(results.recommendedPerformance / 5000 * 100, 100)}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1 flex justify-between">
                    <span>0</span>
                    <span>2500</span>
                    <span>5000</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Эффективность масштабирования:</span>
                    <span className={`font-bold ${
                      results.recommendedEfficiency > 80 ? 'text-green-600' :
                      results.recommendedEfficiency > 60 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {results.recommendedEfficiency}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-300 h-3 rounded-full">
                    <div
                      className={`h-3 rounded-full ${
                        results.recommendedEfficiency > 80 ? 'bg-green-500' :
                        results.recommendedEfficiency > 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${results.recommendedEfficiency}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Ориентировочная стоимость:</span>
                    <span className="font-bold text-purple-600">${results.recommendedCost}/мес</span>
                  </div>
                  <div className="w-full bg-gray-300 h-3 rounded-full">
                    <div
                      className="bg-purple-500 h-3 rounded-full"
                      style={{ width: `${Math.min(results.recommendedCost / 1000 * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Состояние системы */}
              <div className={`p-4 rounded-lg ${
                results.isOverloaded
                  ? 'bg-red-50 border border-red-200'
                  : results.headroomPercent > 50
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-yellow-50 border border-yellow-200'
              }`}>
                <div className="flex items-start">
                  <div className={`w-6 h-6 rounded-full mr-3 flex items-center justify-center ${
                    results.isOverloaded
                      ? 'bg-red-500 text-white'
                      : results.headroomPercent > 50
                        ? 'bg-green-500 text-white'
                        : 'bg-yellow-500 text-white'
                  }`}>
                    {results.isOverloaded ? '⚠' : results.headroomPercent > 50 ? '✓' : '!'}
                  </div>
                  <div>
                    <div className="font-bold mb-1">
                      {results.isOverloaded
                        ? 'Система перегружена'
                        : results.headroomPercent > 50
                          ? 'Оптимальная конфигурация'
                          : 'Пограничная нагрузка'}
                    </div>
                    <div className="text-sm text-gray-700">
                      {results.isOverloaded
                        ? `Не хватает ${results.performanceGap} опер/сек. Рекомендуется увеличить количество VM.`
                        : `Запас производительности: ${results.headroom} опер/сек (${results.headroomPercent}%)`
                      }
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-bold text-blue-800 mb-2">🎯 Когда выбирать эту архитектуру?</h4>
                <p className="text-gray-700 text-sm">
                  {selectedArchitecture === 'monolith' && 'Для небольших проектов, MVP, команд до 5 разработчиков. Идеально для стартапов и прототипов.'}
                  {selectedArchitecture === 'microservices' && 'Для крупных проектов, распределенных команд, высоконагруженных систем. Подходит для enterprise-решений.'}
                  {selectedArchitecture === 'serverless' && 'Для событийных задач, обработки файлов, API с переменной нагрузкой. Отлично для event-driven архитектур.'}
                  {selectedArchitecture === 'eventDriven' && 'Для систем реального времени, IoT, чатов, уведомлений. Идеально для асинхронной обработки.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* График сравнения */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Сравнение производительности архитектур</h3>

        <div className="h-64 bg-gradient-to-b from-gray-50 to-white rounded-xl p-4 border border-gray-200">
          <div className="relative h-full">
            {/* Ось Y */}
            <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-gray-500">
              <div>5000</div>
              <div>3750</div>
              <div>2500</div>
              <div>1250</div>
              <div>0</div>
            </div>

            {/* Графики */}
            <div className="absolute left-12 right-0 top-0 bottom-0">
              <div className="relative h-full">
                {/* Горизонтальные линии */}
                {[0, 1250, 2500, 3750, 5000].map((value, index) => (
                  <div
                    key={index}
                    className="absolute w-full border-t border-gray-300"
                    style={{ bottom: `${(value / 5000) * 100}%` }}
                  />
                ))}

                {/* Линии архитектур */}
                {Object.entries(architectures).map(([key, arch], archIndex) => {
                  const points = [];
                  for (let vms = 1; vms <= 10; vms++) {
                    const speedup = arch.parallelEfficiency === 1
                      ? vms
                      : 1 / ((1 - arch.parallelEfficiency) + arch.parallelEfficiency / vms);
                    const performance = 100 * speedup * arch.scalingFactor;
                    points.push({
                      x: (vms - 1) * 10,
                      y: Math.min((performance / 5000) * 100, 100)
                    });
                  }

                  const colors = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B'];
                  const isSelected = key === selectedArchitecture;

                  return (
                    <svg key={key} className="absolute inset-0 w-full h-full">
                      {points.map((point, index) => {
                        if (index === 0) return null;
                        const prevPoint = points[index - 1];
                        return (
                          <line
                            key={index}
                            x1={`${prevPoint.x}%`}
                            y1={`${100 - prevPoint.y}%`}
                            x2={`${point.x}%`}
                            y2={`${100 - point.y}%`}
                            stroke={colors[archIndex]}
                            strokeWidth={isSelected ? 3 : 2}
                            strokeDasharray={isSelected ? "none" : "4"}
                            opacity={isSelected ? 1 : 0.5}
                          />
                        );
                      })}
                    </svg>
                  );
                })}

                {/* Ось X */}
                <div className="absolute left-0 right-0 bottom-0 h-6 flex justify-between px-2">
                  {[1, 3, 5, 7, 9, 10].map((num) => (
                    <div key={num} className="text-xs text-gray-500">
                      {num} VM
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {Object.entries(architectures).map(([key, arch], index) => {
              const colors = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B'];
              const isSelected = key === selectedArchitecture;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedArchitecture(key)}
                  className={`flex items-center px-3 py-1.5 rounded-lg transition-all ${
                    isSelected
                      ? 'bg-blue-50 border border-blue-200 shadow-sm'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div
                    className="w-4 h-0.5 mr-2"
                    style={{
                      backgroundColor: colors[index],
                      opacity: isSelected ? 1 : 0.7
                    }}
                  ></div>
                  <span className={`text-sm font-medium ${
                    isSelected ? 'text-blue-700' : 'text-gray-700'
                  }`}>
                    {arch.name}
                  </span>
                  {isSelected && (
                    <span className="ml-2 text-blue-500">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 text-center text-sm text-gray-600">
          График показывает, как производительность разных архитектур растет с увеличением количества виртуальных машин
        </div>
      </div>
    </div>
  );
}