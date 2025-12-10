import { QrCode, Smartphone, Utensils, BarChart2, Megaphone, Users } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: QrCode,
      title: "QR-меню",
      desc: "Генерируйте красивые QR-коды для столов, наклеек или визиток."
    },
    {
      icon: Smartphone,
      title: "Заказ и оплата",
      desc: "Прием заказов и моментальная оплата без терминала официанта."
    },
    {
      icon: Utensils,
      title: "Управление меню",
      desc: "Удобный конструктор меню. Добавляйте фото, модификаторы и теги."
    },
    {
      icon: BarChart2,
      title: "Аналитика",
      desc: "Дашборд с ключевыми метриками: выручка, средний чек, топ блюд."
    },
    {
      icon: Megaphone,
      title: "Маркетинг",
      desc: "Запускайте акции, промокоды и upsell-предложения в меню."
    },
    {
      icon: Users,
      title: "CRM / Лояльность",
      desc: "База гостей, история заказов и инструменты возврата клиентов."
    }
  ];

  return (
    <section className="py-24 bg-[#F5F7FA]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-4 font-['Plus_Jakarta_Sans']">
            Все инструменты в одной системе
          </h2>
          <p className="text-lg text-gray-600">
            Smart Restaurant заменяет 5 разных сервисов
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-[#0057FF]" />
              </div>
              <h3 className="text-xl font-bold text-[#101828] mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
