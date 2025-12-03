import { Link } from "react-router-dom";

export default function Card({ title, description, link, color }) {
  const colorClasses = {
    blue: "border-blue-500 hover:bg-blue-50",
    green: "border-green-500 hover:bg-green-50",
    purple: "border-purple-500 hover:bg-purple-50"
  };

  const buttonColors = {
    blue: "bg-blue-600 hover:bg-blue-700",
    green: "bg-green-600 hover:bg-green-700",
    purple: "bg-purple-600 hover:bg-purple-700"
  };

  return (
    <div className={`border-l-4 ${colorClasses[color]} bg-white rounded-r-lg shadow-lg p-6 transition-all duration-300 hover:shadow-xl`}>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-700 mb-6">{description}</p>
      <Link
        to={link}
        className={`inline-block ${buttonColors[color]} text-white px-5 py-2 rounded-lg font-medium transition-colors`}
      >
        Подробнее →
      </Link>
    </div>
  );
}