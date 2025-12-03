export default function CloudPage() {
  const cloudServices = [
    {
      title: "IaaS (Infrastructure as a Service)",
      description: "Виртуальные машины, сети, хранилища. Примеры: AWS EC2, Azure Virtual Machines"
    },
    {
      title: "PaaS (Platform as a Service)",
      description: "Готовые платформы для разработки. Примеры: Google App Engine, Heroku"
    },
    {
      title: "SaaS (Software as a Service)",
      description: "Готовые приложения. Примеры: Google Workspace, Microsoft 365"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto animate-fadeIn">
        <h1 className="text-4xl font-bold text-blue-800 mb-6">Облачные вычисления</h1>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Что такое облачные вычисления?</h2>
          <p className="text-gray-700 mb-6 text-lg">
            Облачные вычисления — это модель предоставления IT-ресурсов по требованию через интернет.
            Вместо покупки и обслуживания физических серверов, вы арендуете вычислительные мощности у облачного провайдера.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-700 mb-3">Преимущества</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Масштабируемость</li>
                <li>• Оплата по факту использования</li>
                <li>• Глобальная доступность</li>
                <li>• Автоматическое обновление</li>
              </ul>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-purple-700 mb-3">Основные модели</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Public Cloud (публичное облако)</li>
                <li>• Private Cloud (частное облако)</li>
                <li>• Hybrid Cloud (гибридное облако)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Модели обслуживания</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {cloudServices.map((service, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-blue-600 mb-3">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Популярные платформы</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-r from-blue-100 to-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-blue-800 mb-4">Microsoft Azure</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Виртуальные машины</li>
                <li>• Kubernetes Service (AKS)</li>
                <li>• AI и Machine Learning сервисы</li>
                <li>• Cosmos DB (распределенная база данных)</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-purple-800 mb-4">IBM Cloud</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Квантовые вычисления (IBM Quantum)</li>
                <li>• Watson AI</li>
                <li>• Red Hat OpenShift</li>
                <li>• Blockchain платформа</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}