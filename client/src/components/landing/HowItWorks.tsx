import { Scan, UtensilsCrossed, MessageSquareHeart, ArrowRight, User, Briefcase, ChevronDown } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Заказ",
      guest: {
        text: "Сканирует QR, выбирает блюда по фото и оплачивает в 1 клик. Без ожидания меню.",
        highlight: "Быстро и удобно"
      },
      owner: {
        text: "Получает оплаченный заказ на кухню. Официант не тратит время на прием заказа.",
        highlight: "Экономия времени"
      },
      icon: Scan
    },
    {
      step: "02",
      title: "Дозаказ",
      guest: {
        text: "Захотел десерт? Просто добавил в корзину и оплатил. Не нужно звать официанта.",
        highlight: "Свобода выбора"
      },
      owner: {
        text: "Система сама предложит напиток или соус. Средний чек растет без участия персонала.",
        highlight: "Рост чека +30%"
      },
      icon: UtensilsCrossed
    },
    {
      step: "03",
      title: "Лояльность",
      guest: {
        text: "Счастлив от быстрого сервиса. Оставляет отзыв и получает бонусы на следующий визит.",
        highlight: "Приятные эмоции"
      },
      owner: {
        text: "Собирает базу гостей, получает отличные отзывы и возвращает клиентов рассылками.",
        highlight: "База клиентов и рейтинг"
      },
      icon: MessageSquareHeart
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-[#101828] mb-6 font-['Golos_Text']">
            Все просто,<br/>как раз-два-три
          </h2>
          <div className="flex items-center justify-center gap-8 text-sm font-bold uppercase tracking-widest text-[#98A2B3]">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-[#0057FF]" />
              <span>Гость</span>
            </div>
            <div className="w-12 h-[1px] bg-gray-200"></div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#101828]" />
              <span>Владелец</span>
            </div>
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-100 -translate-x-1/2 hidden md:block"></div>

          <div className="flex flex-col gap-12 md:gap-24">
            {steps.map((step, i) => (
              <div key={i} className="relative grid md:grid-cols-2 gap-8 md:gap-24 items-center group">
                
                {/* Center Number Bubble */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white border-4 border-[#F3F4F6] flex items-center justify-center z-10 hidden md:flex shadow-lg group-hover:scale-110 group-hover:border-[#0057FF] transition-all duration-300">
                  <span className="font-black text-xl text-[#98A2B3] group-hover:text-[#0057FF]">{step.step}</span>
                </div>

                {/* Mobile Number Bubble */}
                <div className="md:hidden flex justify-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#0057FF] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                    {step.step}
                  </div>
                </div>

                {/* Left Side (Guest) */}
                <div className="text-center md:text-right p-8 rounded-3xl bg-[#F9FAFB] md:bg-transparent md:p-0 hover:bg-[#F9FAFB] transition-colors duration-300 md:border-0 border border-gray-100">
                  <div className="md:hidden flex items-center justify-center gap-2 mb-4 text-[#0057FF] font-bold uppercase text-xs tracking-wider">
                    <User className="w-4 h-4" /> Гость
                  </div>
                  <h3 className="text-2xl font-bold text-[#101828] mb-3 md:hidden">{step.title}</h3>
                  <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-[#0057FF] text-sm font-bold mb-4">
                    {step.guest.highlight}
                  </div>
                  <p className="text-[#475467] font-medium leading-relaxed">
                    {step.guest.text}
                  </p>
                </div>

                {/* Right Side (Owner) */}
                <div className="text-center md:text-left p-8 rounded-3xl bg-[#101828] text-white md:bg-transparent md:text-[#101828] md:p-0 hover:bg-[#101828] hover:text-white transition-colors duration-300 group md:border-0 border border-gray-800">
                  <div className="md:hidden flex items-center justify-center gap-2 mb-4 text-gray-400 font-bold uppercase text-xs tracking-wider">
                    <Briefcase className="w-4 h-4" /> Владелец
                  </div>
                  <div className="inline-block px-4 py-1.5 rounded-full bg-[#101828] text-white md:bg-gray-100 md:text-[#101828] md:group-hover:bg-white/20 md:group-hover:text-white text-sm font-bold mb-4 transition-colors">
                    {step.owner.highlight}
                  </div>
                  <p className="text-gray-300 md:text-[#475467] md:group-hover:text-gray-300 font-medium leading-relaxed transition-colors">
                    {step.owner.text}
                  </p>
                </div>

              </div>
            ))}
          </div>

          {/* Final Call to Action Arrow */}
          <div className="flex justify-center mt-20">
            <div className="flex flex-col items-center gap-4 animate-bounce">
              <span className="text-sm font-bold text-[#98A2B3] uppercase tracking-widest">Результат</span>
              <ChevronDown className="w-8 h-8 text-[#0057FF]" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
