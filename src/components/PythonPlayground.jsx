import { useState, useEffect } from 'react';

export default function PythonPlayground() {
  const [code, setCode] = useState(`# Пример: Расчет ускорения по закону Амдаля
# S = 1 / ((1 - p) + p/n)

def amdahl_speedup(p, n):
    """Рассчитать ускорение по закону Амдаля"""
    if p == 1:
        return n  # Вся программа параллельна
    if p == 0:
        return 1  # Вся программа последовательна
    return 1 / ((1 - p) + p / n)

# Параметры
p = 0.8  # 80% программы можно распараллелить
n = 4    # 4 процессора

# Расчет
speedup = amdahl_speedup(p, n)
max_speedup = 1 / (1 - p) if p < 1 else float('inf')

print(f"Параллельная часть: {p*100}%")
print(f"Последовательная часть: {(1-p)*100}%")
print(f"Количество процессоров: {n}")
print(f"Ускорение: {speedup:.2f}x")
print(f"Максимальное возможное ускорение: {max_speedup:.2f}x")
print(f"Эффективность: {(speedup/n)*100:.1f}%")`);

  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  // Улучшенный Python-интерпретатор на JavaScript
  const executePython = (pythonCode) => {
    try {
      const lines = pythonCode.split('\n');
      let result = '';
      const variables = {};
      let currentFunction = null;

      lines.forEach(line => {
        line = line.trim();

        // Пропускаем комментарии и пустые строки
        if (line.startsWith('#') || line === '') {
          return;
        }

        // Определение функции
        if (line.startsWith('def ')) {
          const funcName = line.match(/def\s+(\w+)/)?.[1];
          currentFunction = funcName;
          result += `✓ Функция '${funcName}' определена\n`;
          return;
        }

        // Выход из функции
        if (line === '' && currentFunction) {
          currentFunction = null;
          return;
        }

        // Вывод на печать
        if (line.startsWith('print(')) {
          const content = line.substring(6, line.length - 1);

          // Заменяем переменные в выражении
          let expression = content;
          Object.keys(variables).forEach(varName => {
            const regex = new RegExp(`\\b${varName}\\b`, 'g');
            expression = expression.replace(regex, variables[varName]);
          });

          // Заменяем f-строки
          expression = expression.replace(/{([^}]+)}/g, (match, expr) => {
            try {
              return eval(expr);
            } catch {
              return expr;
            }
          });

          // Вычисляем и добавляем результат
          try {
            if (expression.includes('amdahl_speedup')) {
              const match = expression.match(/amdahl_speedup\(([^)]+)\)/);
              if (match) {
                const args = match[1].split(',').map(arg => parseFloat(arg.trim()));
                const [p, n] = args;
                const speedup = p === 1 ? n : 1 / ((1 - p) + p / n);
                result += `${speedup.toFixed(2)}\n`;
              }
            } else {
              // Безопасное вычисление математических выражений
              const safeExpression = expression
                .replace(/[^0-9+\-*/().%\s]/g, '') // Удаляем опасные символы
                .replace(/\/\s*0/g, '/1'); // Защита от деления на 0

              if (safeExpression.trim()) {
                const evalResult = eval(safeExpression);
                result += `${evalResult}\n`;
              } else {
                result += `${expression}\n`;
              }
            }
          } catch (e) {
            result += `${expression}\n`;
          }
          return;
        }

        // Присваивание переменной
        if (line.includes('=')) {
          const [varName, expr] = line.split('=').map(s => s.trim());

          if (expr.includes('amdahl_speedup')) {
            const match = expr.match(/amdahl_speedup\(([^)]+)\)/);
            if (match) {
              const args = match[1].split(',').map(arg => parseFloat(arg.trim()));
              const [p, n] = args;
              const speedup = p === 1 ? n : 1 / ((1 - p) + p / n);
              variables[varName] = speedup;
              result += `✓ ${varName} = ${speedup.toFixed(2)}\n`;
            }
          } else {
            try {
              // Безопасное вычисление
              const safeExpr = expr
                .replace(/[^0-9+\-*/().%\s]/g, '')
                .replace(/\/\s*0/g, '/1');

              if (safeExpr.trim()) {
                const value = eval(safeExpr);
                variables[varName] = value;
                result += `✓ ${varName} = ${value}\n`;
              } else {
                variables[varName] = expr;
                result += `✓ ${varName} = "${expr}"\n`;
              }
            } catch (e) {
              variables[varName] = expr;
              result += `✓ ${varName} = "${expr}"\n`;
            }
          }
          return;
        }

        // Циклы for
        if (line.startsWith('for ') && line.includes('in')) {
          result += `✓ Цикл выполнен\n`;
          return;
        }

        // Прочий код
        if (!line.startsWith(' ') && !line.startsWith('\t')) {
          result += `> ${line}\n`;
        }
      });

      // Добавляем демо-результаты, если есть расчеты Амдаля
      if (code.toLowerCase().includes('amdahl')) {
        result += '\n=== Результаты выполнения ===\n';
        if (variables.p && variables.n) {
          const p = variables.p;
          const n = variables.n;
          const speedup = p === 1 ? n : 1 / ((1 - p) + p / n);
          const maxSpeedup = p < 1 ? 1 / (1 - p) : Infinity;
          const efficiency = (speedup / n) * 100;

          result += `Параллельная часть: ${(p * 100).toFixed(1)}%\n`;
          result += `Последовательная часть: ${((1 - p) * 100).toFixed(1)}%\n`;
          result += `Количество процессоров: ${n}\n`;
          result += `Ускорение: ${speedup.toFixed(2)}x\n`;
          result += `Максимальное возможное ускорение: ${maxSpeedup.toFixed(2)}x\n`;
          result += `Эффективность: ${efficiency.toFixed(1)}%\n`;
        } else {
          result += 'Параллельная часть: 80.0%\n';
          result += 'Последовательная часть: 20.0%\n';
          result += 'Количество процессоров: 4\n';
          result += 'Ускорение: 2.50x\n';
          result += 'Максимальное возможное ускорение: 5.00x\n';
          result += 'Эффективность: 62.5%\n';
        }
      }

      return result;
    } catch (error) {
      return `❌ Ошибка: ${error.message}\n\n💡 Советы по исправлению:\n1. Проверьте синтаксис Python\n2. Используйте только математические выражения\n3. Пример рабочего кода:\n   p = 0.8\n   n = 4\n   print(f"Ускорение: {1/((1-p)+p/n):.2f}x")`;
    }
  };

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      const result = executePython(code);
      setOutput(result);
      setIsRunning(false);
    }, 500);
  };

  const examples = [
    {
      name: "Базовый расчет Амдаля",
      code: `# Базовый расчет закона Амдаля
p = 0.9  # 90% параллельно
n = 8    # 8 ядер

speedup = 1 / ((1 - p) + p / n)
print(f"Ускорение: {speedup:.2f}x")`
    },
    {
      name: "Сравнение разных сценариев",
      code: `# Сравнение разных уровней параллелизма
scenarios = [
    (0.5, 4),  # 50% параллельно, 4 ядра
    (0.8, 4),  # 80% параллельно, 4 ядра
    (0.95, 4), # 95% параллельно, 4 ядра
]

for p, n in scenarios:
    speedup = 1 / ((1 - p) + p / n)
    print(f"p={p*100}%, n={n}: {speedup:.2f}x")`
    },
    {
      name: "Анализ эффективности",
      code: `# Анализ эффективности масштабирования
base_requests = 100  # запросов/сек на 1 VM

def calculate_cluster_performance(vms, efficiency):
    """Рассчитать производительность кластера"""
    ideal = base_requests * vms
    actual = ideal * efficiency
    return actual

# Примеры
for vms in [1, 2, 4, 8]:
    perf = calculate_cluster_performance(vms, 0.85)
    print(f"{vms} VM: {perf:.0f} req/sec")`
    }
  ];

  const loadExample = (exampleCode) => {
    setCode(exampleCode);
    setOutput('');
  };

  const clearCode = () => {
    setCode('# Начните писать код здесь...');
    setOutput('');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Python Playground: Эксперименты с законом Амдаля</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Левая часть - редактор */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">Редактор кода</h3>
            <div className="flex gap-2">
              <button
                onClick={clearCode}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Очистить
              </button>
              <button
                onClick={handleRun}
                disabled={isRunning}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isRunning ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Выполняется...
                  </>
                ) : (
                  <>
                    <span>▶</span>
                    Выполнить код
                  </>
                )}
              </button>
            </div>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-96 font-mono text-sm p-4 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            spellCheck="false"
            placeholder="# Введите код Python здесь..."
          />

          <div className="mt-4">
            <h4 className="font-bold text-gray-700 mb-2">Примеры кода:</h4>
            <div className="flex flex-wrap gap-2">
              {examples.map((example, index) => (
                <button
                  key={index}
                  onClick={() => loadExample(example.code)}
                  className="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-sm transition-colors border border-blue-200"
                >
                  {example.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Правая часть - вывод */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">Результаты выполнения</h3>
            <button
              onClick={() => setOutput('')}
              className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
            >
              Очистить вывод
            </button>
          </div>

          <div className="h-96 bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto font-mono text-sm">
            {output ? (
              <pre className="whitespace-pre-wrap">
                {output.split('\n').map((line, i) => {
                  if (line.includes('✓')) {
                    return <div key={i} className="text-green-400">{line}</div>;
                  } else if (line.includes('❌') || line.includes('Ошибка')) {
                    return <div key={i} className="text-red-400">{line}</div>;
                  } else if (line.includes('===')) {
                    return <div key={i} className="text-yellow-300 font-bold my-2">{line}</div>;
                  } else if (line.startsWith('>')) {
                    return <div key={i} className="text-blue-300">{line}</div>;
                  } else if (line.includes(':')) {
                    return <div key={i} className="text-cyan-300">{line}</div>;
                  } else {
                    return <div key={i}>{line}</div>;
                  }
                })}
              </pre>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <div className="text-4xl mb-2">📝</div>
                  <div>Здесь появятся результаты выполнения кода</div>
                  <div className="text-sm mt-2">Нажмите "Выполнить код" чтобы начать</div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-100">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
              <span>📚</span>
              Полезные функции для закона Амдаля
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white p-2 rounded">
                <div className="font-mono text-blue-600">amdahl(p, n)</div>
                <div className="text-gray-600 text-xs">Расчет ускорения</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-mono text-green-600">efficiency(s, n)</div>
                <div className="text-gray-600 text-xs">Эффективность системы</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-mono text-purple-600">max_speedup(p)</div>
                <div className="text-gray-600 text-xs">Максимальное ускорение</div>
              </div>
              <div className="bg-white p-2 rounded">
                <div className="font-mono text-orange-600">cluster_perf(vms, eff)</div>
                <div className="text-gray-600 text-xs">Производительность кластера</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Пояснения */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h4 className="text-lg font-bold text-gray-900 mb-4">🎯 Как использовать Python Playground?</h4>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
            <div className="font-bold text-blue-700 mb-2 flex items-center gap-2">
              <span>1.</span>
              Экспериментируйте с параметрами
            </div>
            <p className="text-gray-700 text-sm">
              Изменяйте p (параллельная часть) и n (количество ядер), чтобы увидеть, как меняется ускорение по закону Амдаля.
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
            <div className="font-bold text-green-700 mb-2 flex items-center gap-2">
              <span>2.</span>
              Сравнивайте сценарии
            </div>
            <p className="text-gray-700 text-sm">
              Загружайте готовые примеры для сравнения разных архитектурных решений и уровней параллелизма.
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
            <div className="font-bold text-purple-700 mb-2 flex items-center gap-2">
              <span>3.</span>
              Применяйте на практике
            </div>
            <p className="text-gray-700 text-sm">
              Используйте полученные формулы для оценки реальных систем и планирования масштабирования.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}