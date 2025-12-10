import { QrCode, Smartphone, ShoppingBag, CreditCard, CheckCircle2 } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: QrCode,
      title: "Сканирует QR",
      desc: "Гость садится за стол и сканирует код камерой телефона"
    },
    {
      icon: Smartphone,
      title: "Открывает меню",
      desc: "Красочное меню с фото и описанием открывается мгновенно"
    },
    {
      icon: CreditCard,
      title: "Оплачивает",
      desc: "Выбирает блюда и оплачивает заказ картой или Pay-сервисами"
    },
    {
      icon: CheckCircle2,
      title: "Получает заказ",
      desc: "Заказ сразу на кухне. Гость просто наслаждается едой"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-4 font-['Plus_Jakarta_Sans']">
            Как это работает
          </h2>
          <p className="text-lg text-gray-600">Простой путь гостя от входа до заказа</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-100 -z-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-blue-50 flex items-center justify-center mb-6 shadow-sm group-hover:border-[#0057FF] group-hover:scale-110 transition-all duration-300">
                  <step.icon className="w-10 h-10 text-[#0057FF]" />
                </div>
                <h3 className="text-xl font-bold text-[#101828] mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-blue-50 border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-[#101828] mb-1">Для владельца</h4>
            <p className="text-gray-600">Меньше персонала, меньше ошибок, полный контроль продаж в реальном времени.</p>
          </div>
          <div className="flex gap-4 text-sm font-medium text-[#0057FF]">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Аналитика
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> CRM
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Маркетинг
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
