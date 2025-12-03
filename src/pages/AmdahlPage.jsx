import { useState, useEffect } from 'react';
import AmdahlCalculator from '../components/AmdahlCalculator';
import CloudScalingSimulator from '../components/CloudScalingSimulator';

export default function AmdahlPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Заголовок и описание */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-4xl font-bold text-purple-800 mb-4">Закон Амдаля</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Фундаментальный закон, определяющий теоретический предел ускорения параллельных вычислений
          </p>
        </div>

        {/* Формула и объяснение */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Что говорит закон Амдаля?</h2>
              <p className="text-gray-700 mb-4">
                Закон Амдаля показывает, какое максимальное ускорение можно получить, 
                распараллеливая вычисления. Он учитывает, что не все части программы можно распараллелить.
              </p>
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-lg font-bold text-purple-700 mb-2">Ключевая идея:</h3>
                <p className="text-gray-700">
                  Даже если 95% программы можно распараллелить, максимальное ускорение будет ограничено 
                  оставшимися 5% последовательного кода.
                </p>
              </div>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Формула Амдаля</h3>
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-purple-600">
                  S = 1 / [(1 - P) + P/N]
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium">S:</span>
                  <span className="text-gray-700">Общее ускорение</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">P:</span>
                  <span className="text-gray-700">Доля параллельной части программы (0-1)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">N:</span>
                  <span className="text-gray-700">Количество процессоров/ядер</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Интерактивный калькулятор */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Интерактивный калькулятор закона Амдаля
          </h2>
          <AmdahlCalculator />
        </div>

        {/* Симуляция облачного масштабирования */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Симуляция облачного масштабирования
          </h2>
          <p className="text-gray-700 text-center mb-8 max-w-2xl mx-auto">
            Увидьте на практике, как закон Амдаля влияет на производительность в облачных средах
          </p>
          <CloudScalingSimulator />
        </div>

        {/* Примеры из реальной жизни */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Практическое применение</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="text-2xl font-bold text-blue-600 mb-3">Веб-серверы</div>
              <p className="text-gray-700 mb-4">
                Распределение запросов между несколькими серверами. 
                Закон Амдаля показывает, почему добавление большего количества серверов 
                не дает линейного роста производительности.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="text-2xl font-bold text-green-600 mb-3">Машинное обучение</div>
              <p className="text-gray-700 mb-4">
                Обучение моделей на нескольких GPU. 
                Несмотря на множество параллельных операций, 
                обмен данными между GPU становится узким местом.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="text-2xl font-bold text-purple-600 mb-3">Базы данных</div>
              <p className="text-gray-700 mb-4">
                Параллельная обработка запросов. 
                Закон Амдаля объясняет, почему горизонтальное масштабирование 
                имеет свои пределы эффективности.
              </p>
            </div>
          </div>
        </div>

        {/* Выводы */}
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Выводы для облачных вычислений</h2>
          <ul className="text-gray-700 space-y-3">
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              Закон Амдаля показывает важность оптимизации последовательного кода
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              В облачных средах нужно учитывать не только количество VM, но и их эффективность
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              Автомасштабирование должно быть интеллектуальным, а не просто добавлять ресурсы
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              Гибридные подходы (вертикальное + горизонтальное масштабирование) часто эффективнее
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}