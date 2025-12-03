import { useState } from 'react';
import { CloudIcon, CpuIcon, ChartIcon, BookIcon, CalculatorIcon, CodeIcon } from "../components/icons";

export default function TheoryPage() {
  const [activeSection, setActiveSection] = useState('overview');

  const sections = {
    overview: {
      title: "Обзор технологий",
      content: `
        ## Облачные вычисления + Параллелизм + Закон Амдаля

        ### Связь технологий:
        1. **Облачные вычисления** предоставляют инфраструктуру
        2. **Параллельные вычисления** используют эту инфраструктуру эффективно
        3. **Закон Амдаля** определяет пределы эффективности

        ### Ключевые концепции:
        - **Виртуализация**: создание виртуальных ресурсов из физических
        - **Масштабирование**: увеличение мощности системы
        - **Распределенные системы**: работа на нескольких узлах одновременно
        - **Управление состоянием**: синхронизация между параллельными процессами
      `
    },
    cloud: {
      title: "Облачные модели",
      content: `
        ## Модели облачных вычислений

        ### IaaS (Infrastructure as a Service)
        **Пример**: AWS EC2, Azure VMs
        - Виртуальные машины
        - Сети и хранилища
        - Полный контроль над ОС

        ### PaaS (Platform as a Service)
        **Пример**: Heroku, Google App Engine
        - Готовые среды выполнения
        - Управление инфраструктурой провайдером
        - Фокус на коде приложения

        ### SaaS (Software as a Service)
        **Пример**: Google Workspace, Microsoft 365
        - Готовые приложения
        - Доступ через браузер
        - Минимальное администрирование

        ### FaaS (Function as a Service)
        **Пример**: AWS Lambda, Azure Functions
        - Выполнение отдельных функций
        - Оплата по использованию
        - Автомасштабирование
      `
    },
    parallel: {
      title: "Параллельные вычисления",
      content: `
        ## Типы параллелизма

        ### 1. Параллелизм по данным (Data Parallelism)
        - Одинаковые операции над разными данными
        - **Пример**: обработка пикселей изображения

        ### 2. Параллелизм по задачам (Task Parallelism)
        - Разные операции выполняются одновременно
        - **Пример**: веб-сервер обрабатывает несколько запросов

        ### 3. Конвейерный параллелизм (Pipeline Parallelism)
        - Этапы обработки выполняются параллельно
        - **Пример**: компиляция кода

        ### 4. Распределенные вычисления
        - Вычисления на нескольких машинах
        - **Пример**: MapReduce, распределенные базы данных

        ### Метрики параллелизма:
        - **Speedup**: S = T₁ / Tₙ
        - **Efficiency**: E = S / N
        - **Throughput**: количество задач в единицу времени
        - **Latency**: время выполнения одной задачи
      `
    },
    amdahl: {
      title: "Закон Амдаля: теория",
      content: `
        ## Математическая основа

        ### Формула Амдаля:
        \\[
        S = \\frac{1}{(1 - p) + \\frac{p}{n}}
        \\]

        ### Где:
        - \\(S\\) - общее ускорение
        - \\(p\\) - доля параллельной части программы (0 ≤ p ≤ 1)
        - \\(n\\) - количество процессоров

        ### Ключевые выводы:

        1. **Предел ускорения**:
        \\[
        \\lim_{n \\to \\infty} S = \\frac{1}{1 - p}
        \\]

        2. **Пример**: если p = 0.9 (90% параллельно), максимальное ускорение = 10x

        3. **Важность последовательного кода**:
        - Улучшение последовательной части на 1% может дать больше эффекта, чем добавление процессоров

        ### Обобщенный закон Амдаля (Gustafson's Law):
        \\[
        S = n + (1 - n) \\cdot p
        \\]
        - Предполагает, что размер задачи растет с количеством процессоров
      `
    },
    applications: {
      title: "Практические применения",
      content: `
        ## Реальные сценарии

        ### 1. Веб-приложения
        - **Проблема**: обработка тысяч одновременных запросов
        - **Решение**: горизонтальное масштабирование + балансировщики нагрузки
        - **Ограничение**: синхронизация сессий, базы данных

        ### 2. Машинное обучение
        - **Проблема**: обучение на больших датасетах
        - **Решение**: распределенное обучение на нескольких GPU
        - **Ограничение**: обмен градиентами между узлами

        ### 3. Научные вычисления
        - **Проблема**: симуляции физических процессов
        - **Решение**: MPI (Message Passing Interface)
        - **Ограничение**: коммуникационные задержки

        ### 4. Базы данных
        - **Проблема**: обработка транзакций
        - **Решение**: шардинг, репликация
        - **Ограничение**: поддержка консистентности

        ### Оптимизационные стратегии:
        1. **Асинхронная обработка**
        2. **Кэширование результатов**
        3. **Пакетная обработка**
        4. **Ленивые вычисления**
      `
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">

        {/* Заголовок */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Образовательный центр
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Полная теоретическая база по облачным вычислениям, параллелизму и закону Амдаля
          </p>
        </div>

        {/* Навигация по разделам */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {Object.entries(sections).map(([key, section]) => (
              <button
                key={key}
                onClick={() => setActiveSection(key)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeSection === key
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
        </div>

        {/* Содержимое раздела */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {sections[activeSection].title}
          </h2>
          <div className="prose max-w-none">
            {sections[activeSection].content.split('\n').map((line, index) => {
              if (line.startsWith('## ')) {
                return <h2 key={index} className="text-xl font-bold text-gray-800 mt-6 mb-4">{line.substring(3)}</h2>;
              } else if (line.startsWith('### ')) {
                return <h3 key={index} className="text-lg font-bold text-gray-700 mt-4 mb-3">{line.substring(4)}</h3>;
              } else if (line.startsWith('- **')) {
                const text = line.substring(4);
                const parts = text.split('**: ');
                return (
                  <li key={index} className="mb-2">
                    <strong>{parts[0]}</strong>: {parts[1]}
                  </li>
                );
              } else if (line.startsWith('- ')) {
                return <li key={index} className="mb-1">{line.substring(2)}</li>;
              } else if (line.trim() === '') {
                return <div key={index} className="my-3" />;
              } else if (line.includes('\\[')) {
                // Математические формулы (простые)
                return <div key={index} className="my-4 p-4 bg-gray-50 rounded-lg font-mono">{line}</div>;
              } else {
                return <p key={index} className="mb-4 text-gray-700">{line}</p>;
              }
            })}
          </div>
        </div>

        {/* Ключевые термины */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-blue-800 mb-4">Ключевые термины</h3>
            <div className="space-y-3">
              {[
                { term: "Виртуализация", definition: "Создание виртуальных версий ресурсов" },
                { term: "Масштабируемость", definition: "Способность системы обрабатывать растущую нагрузку" },
                { term: "Эластичность", definition: "Автоматическое изменение ресурсов под нагрузку" },
                { term: "Контейнеризация", definition: "Изоляция приложений в легковесных контейнерах" },
                { term: "Микросервисы", definition: "Архитектура из небольших независимых сервисов" }
              ].map((item, index) => (
                <div key={index} className="border-l-4 border-blue-400 pl-4">
                  <div className="font-bold text-blue-700">{item.term}</div>
                  <div className="text-gray-700 text-sm">{item.definition}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-purple-800 mb-4">Рекомендуемые ресурсы</h3>
            <div className="space-y-4">
              <a href="https://aws.amazon.com/ru/what-is-cloud-computing/" className="block p-3 bg-white rounded-lg hover:shadow-md transition-shadow">
                <div className="font-bold text-gray-900">AWS: Что такое облачные вычисления</div>
                <div className="text-sm text-gray-600">Официальная документация Amazon</div>
              </a>
              <a href="https://learn.microsoft.com/azure/cloud-adoption-framework/" className="block p-3 bg-white rounded-lg hover:shadow-md transition-shadow">
                <div className="font-bold text-gray-900">Microsoft Azure Framework</div>
                <div className="text-sm text-gray-600">Руководство по облачной адаптации</div>
              </a>
              <a href="https://www.khanacademy.org/computing/computer-science" className="block p-3 bg-white rounded-lg hover:shadow-md transition-shadow">
                <div className="font-bold text-gray-900">Khan Academy: Computer Science</div>
                <div className="text-sm text-gray-600">Бесплатные курсы по CS</div>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}