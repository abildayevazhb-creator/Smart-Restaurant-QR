import { TrendingUp, Clock, CreditCard, Users, RefreshCw, BarChart3 } from "lucide-react";

export function Benefits() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "+30% к продажам",
      description: "Гости заказывают больше благодаря аппетитному меню и подсказкам."
    },
    {
      icon: Clock,
      title: "Молниеносный сервис",
      description: "Никакого ожидания. Заказ улетает на кухню быстрее, чем вы скажете «Ого»."
    },
    {
      icon: CreditCard,
      title: "Оплата без суеты",
      description: "Гости оплачивают сами. Никаких ошибок со сдачей и терминалами."
    },
    {
      icon: Users,
      title: "Команда на расслабоне",
      description: "Официанты не бегают с блокнотами, а заботятся о гостях."
    },
    {
      icon: RefreshCw,
      title: "Живое меню",
      description: "Меняйте цены и стоп-лист за секунду. Бумага — это прошлый век."
    },
    {
      icon: BarChart3,
      title: "Полный контроль",
      description: "Видно каждый рубль. Аналитика, которая понятна с первого взгляда."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white rounded-t-[3rem] -mt-10 relative z-10 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#502314] mb-6 font-['Plus_Jakarta_Sans'] uppercase">
            Вкусные результаты<br/>
            <span className="text-[#F58025]">в первый месяц</span>
          </h2>
          <p className="text-xl text-[#502314]/70 font-medium">
            Система окупается за пару дней и начинает жарить прибыль
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-3xl border-2 border-[#FBF6EF] bg-[#FBF6EF] hover:border-[#F58025] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#D62300] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg rotate-3 group-hover:rotate-0">
                <benefit.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#502314] mb-3 uppercase tracking-tight">{benefit.title}</h3>
              <p className="text-[#502314]/70 leading-relaxed font-medium">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
