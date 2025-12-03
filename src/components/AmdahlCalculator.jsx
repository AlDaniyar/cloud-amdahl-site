import { useState, useEffect } from 'react';

export default function AmdahlCalculator() {
  const [parallelPart, setParallelPart] = useState(0.8); // 80%
  const [processors, setProcessors] = useState(4);
  const [speedup, setSpeedup] = useState(0);

  // Рассчитываем ускорение по формуле Амдаля
  useEffect(() => {
    const calculateSpeedup = () => {
      const p = parallelPart; // Доля параллельной части
      const n = processors; // Количество процессоров

      if (p === 1) return n; // Если вся программа параллельна
      if (p === 0) return 1; // Если вся программа последовательна

      return 1 / ((1 - p) + p / n);
    };

    setSpeedup(calculateSpeedup());
  }, [parallelPart, processors]);

  // Генерируем данные для графика
  const generateChartData = () => {
    const data = [];
    for (let i = 1; i <= 64; i++) {
      const p = parallelPart;
      const speedupValue = p === 1 ? i : 1 / ((1 - p) + p / i);
      data.push({
        processors: i,
        speedup: parseFloat(speedupValue.toFixed(2)),
        isCurrent: i === processors
      });
    }
    return data;
  };

  const chartData = generateChartData();
  const maxSpeedup = 1 / (1 - parallelPart);

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="grid md:grid-cols-2 gap-8">

        {/* Левая часть - управление */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6">Настройте параметры</h3>

          {/* Ползунок для параллельной части */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              <label className="font-medium text-gray-700">
                Параллельная часть программы
              </label>
              <span className="font-bold text-purple-600">
                {(parallelPart * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={parallelPart}
              onChange={(e) => setParallelPart(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-600"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Ползунок для количества процессоров */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              <label className="font-medium text-gray-700">
                Количество процессоров/ядер
              </label>
              <span className="font-bold text-blue-600">{processors}</span>
            </div>
            <input
              type="range"
              min="1"
              max="64"
              value={processors}
              onChange={(e) => setProcessors(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-600"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>1</span>
              <span>32</span>
              <span>64</span>
            </div>
          </div>

          {/* Результаты */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="text-center mb-4">
              <div className="text-sm text-gray-600 mb-1">Общее ускорение</div>
              <div className="text-4xl font-bold text-green-600">
                {speedup.toFixed(2)}x
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Параллельная часть:</span>
                <span className="font-bold">{(parallelPart * 100).toFixed(0)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Последовательная часть:</span>
                <span className="font-bold">{((1 - parallelPart) * 100).toFixed(0)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Процессоров:</span>
                <span className="font-bold">{processors}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Максимальное ускорение:</span>
                <span className="font-bold">{maxSpeedup.toFixed(2)}x</span>
              </div>
            </div>
          </div>
        </div>

        {/* Правая часть - график */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6">График ускорения</h3>

          <div className="bg-gray-50 p-4 rounded-lg h-80">
            <div className="relative h-full">
              {/* Ось Y */}
              <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between">
                {[1, 5, 10, 15, 20].map((num) => (
                  <div key={num} className="text-xs text-gray-500">
                    {num}x
                  </div>
                ))}
              </div>

              {/* График */}
              <div className="absolute left-12 right-0 top-0 bottom-0">
                <div className="relative h-full">
                  {/* Горизонтальные линии */}
                  {[1, 5, 10, 15, 20].map((num) => (
                    <div
                      key={num}
                      className="absolute w-full border-t border-gray-300"
                      style={{ bottom: `${(num / 20) * 100}%` }}
                    />
                  ))}

                  {/* Кривая графика */}
                  <div className="absolute inset-0">
                    {chartData.map((point, index) => {
                      if (index === 0) return null;
                      const prevPoint = chartData[index - 1];
                      const x1 = (prevPoint.processors / 64) * 100;
                      const y1 = Math.min((prevPoint.speedup / 20) * 100, 100);
                      const x2 = (point.processors / 64) * 100;
                      const y2 = Math.min((point.speedup / 20) * 100, 100);

                      return (
                        <svg key={index} className="absolute inset-0 w-full h-full">
                          <line
                            x1={`${x1}%`}
                            y1={`${100 - y1}%`}
                            x2={`${x2}%`}
                            y2={`${100 - y2}%`}
                            stroke={point.isCurrent ? "#8B5CF6" : "#4F46E5"}
                            strokeWidth="2"
                          />
                          {point.isCurrent && (
                            <circle
                              cx={`${x2}%`}
                              cy={`${100 - y2}%`}
                              r="4"
                              fill="#8B5CF6"
                            />
                          )}
                        </svg>
                      );
                    })}
                  </div>

                  {/* Текущая точка */}
                  <div
                    className="absolute w-3 h-3 bg-purple-600 rounded-full border-2 border-white shadow-lg"
                    style={{
                      left: `${(processors / 64) * 100}%`,
                      bottom: `${Math.min((speedup / 20) * 100, 100)}%`,
                      transform: 'translate(-50%, 50%)'
                    }}
                  />
                </div>
              </div>

              {/* Ось X */}
              <div className="absolute left-12 right-0 bottom-0 h-6 flex justify-between px-2">
                {[1, 16, 32, 48, 64].map((num) => (
                  <div key={num} className="text-xs text-gray-500">
                    {num}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-4 text-sm text-gray-600">
              Количество процессоров →
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center space-x-4">
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-purple-600 mr-2"></div>
              <span className="text-sm">Кривая ускорения</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-600 rounded-full mr-2"></div>
              <span className="text-sm">Текущая точка</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}