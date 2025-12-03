import Hero from "../components/Hero";
import Card from "../components/Card";
import { CloudIcon, CpuIcon, ChartIcon } from "../components/icons";

export default function HomePage() {
  const features = [
    {
      title: "Облачные вычисления",
      description: "Изучите IaaS, PaaS, SaaS и современные облачные платформы Azure и IBM Cloud",
      link: "/cloud",
      color: "blue"
    },
    {
      title: "Параллельные вычисления",
      description: "Поймите основы параллелизма, scaling up/out и применение в облачных средах",
      link: "/parallel",
      color: "green"
    },
    {
      title: "Закон Амдаля",
      description: "Интерактивная симуляция пределов масштабирования и облачного scaling",
      link: "/amdahl",
      color: "purple"
    }
  ];

  const stats = [
    { label: "Облачных моделей", value: "3", icon: <CloudIcon className="w-8 h-8 text-blue-500" /> },
    { label: "Параллельных паттернов", value: "4", icon: <CpuIcon className="w-8 h-8 text-green-500" /> },
    { label: "Интерактивных симуляций", value: "8", icon: <ChartIcon className="w-8 h-8 text-purple-500" /> }
  ];

  return (
    <div>
      <Hero />

      {/* Статистика */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
            Что вы найдете на сайте
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="flex justify-center mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-700">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Основные карточки */}
      <div className="container mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Ключевые темы сайта
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} {...feature} />
          ))}
        </div>
      </div>

      {/* Призыв к действию */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Готовы исследовать законы масштабирования?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Используйте интерактивные симуляции, чтобы понять, как закон Амдаля влияет на производительность облачных систем
          </p>
          <a
            href="/amdahl"
            className="inline-block bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold text-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Начать интерактивную симуляцию →
          </a>
        </div>
      </div>
    </div>
  );
}