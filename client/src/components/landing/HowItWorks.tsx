import { QrCode, Smartphone, ShoppingBag, CreditCard, CheckCircle2 } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: QrCode,
      title: "Скан",
      desc: "Гость сканирует QR на столе"
    },
    {
      icon: Smartphone,
      title: "Выбор",
      desc: "Выбирает блюда в красивом меню"
    },
    {
      icon: CreditCard,
      title: "Оплата",
      desc: "Оплачивает картой или телефоном"
    },
    {
      icon: CheckCircle2,
      title: "Кайф",
      desc: "Получает заказ и наслаждается"
    }
  ];

  return (
    <section className="py-24 bg-[#F3F4F6] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-[#101828] mb-6 font-['Plus_Jakarta_Sans']">
            Все просто,<br/>как раз-два-три
          </h2>
          <p className="text-xl text-[#475467] font-medium">Путь гостя к сытому счастью</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-16 left-0 w-full h-4 bg-gray-200 -z-10 rounded-full"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-32 h-32 rounded-full bg-white border-8 border-[#F3F4F6] flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <step.icon className="w-12 h-12 text-[#0057FF]" />
                </div>
                <h3 className="text-2xl font-bold text-[#101828] mb-3">{step.title}</h3>
                <p className="text-[#475467] font-medium max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 p-10 rounded-[2rem] bg-[#101828] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div>
            <h4 className="text-2xl font-bold mb-2 text-[#60A5FA]">Для владельца</h4>
            <p className="text-gray-300 font-medium text-lg">Меньше персонала, меньше ошибок, полный контроль.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-bold text-[#101828]">
            <span className="flex items-center gap-2 bg-[#60A5FA] px-6 py-3 rounded-full">
              <CheckCircle2 className="w-5 h-5" /> Аналитика
            </span>
            <span className="flex items-center gap-2 bg-[#60A5FA] px-6 py-3 rounded-full">
              <CheckCircle2 className="w-5 h-5" /> CRM
            </span>
            <span className="flex items-center gap-2 bg-[#60A5FA] px-6 py-3 rounded-full">
              <CheckCircle2 className="w-5 h-5" /> Маркетинг
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
