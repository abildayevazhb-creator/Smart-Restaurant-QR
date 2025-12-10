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
    <section className="py-24 bg-[#FBF6EF] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-[#502314] mb-6 font-['Plus_Jakarta_Sans'] uppercase">
            Все просто,<br/>как раз-два-три
          </h2>
          <p className="text-xl text-[#502314]/70 font-medium">Путь гостя к сытому счастью</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-16 left-0 w-full h-4 bg-[#EADBC8] -z-10 rounded-full"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-32 h-32 rounded-full bg-white border-8 border-[#FBF6EF] flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <step.icon className="w-12 h-12 text-[#D62300]" />
                </div>
                <h3 className="text-2xl font-black text-[#502314] mb-3 uppercase">{step.title}</h3>
                <p className="text-[#502314]/70 font-medium max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 p-10 rounded-[2rem] bg-[#502314] text-[#FBF6EF] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div>
            <h4 className="text-2xl font-black uppercase mb-2 text-[#F58025]">Для владельца</h4>
            <p className="text-[#FBF6EF]/80 font-medium text-lg">Меньше персонала, меньше ошибок, полный контроль.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-bold text-[#502314]">
            <span className="flex items-center gap-2 bg-[#F58025] px-6 py-3 rounded-full">
              <CheckCircle2 className="w-5 h-5" /> Аналитика
            </span>
            <span className="flex items-center gap-2 bg-[#F58025] px-6 py-3 rounded-full">
              <CheckCircle2 className="w-5 h-5" /> CRM
            </span>
            <span className="flex items-center gap-2 bg-[#F58025] px-6 py-3 rounded-full">
              <CheckCircle2 className="w-5 h-5" /> Маркетинг
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
