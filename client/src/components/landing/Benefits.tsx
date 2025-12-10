import { TrendingUp, Zap, CreditCard, Users, Settings, BarChart3, ArrowUpRight } from "lucide-react";

export function Benefits() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Рост среднего чека",
      description: "Умные рекомендации и красивые фото блюд мотивируют гостей заказывать больше.",
      colSpan: "md:col-span-1"
    },
    {
      icon: Zap,
      title: "Ускорение обслуживания",
      description: "Гости не ждут меню и счет. Оборачиваемость столов вырастает в разы.",
      colSpan: "md:col-span-1"
    },
    {
      icon: CreditCard,
      title: "Оплата без задержек",
      description: "Деньги поступают сразу. Никаких проблем с терминалами и поиском сдачи.",
      colSpan: "md:col-span-1"
    },
    {
      icon: Users,
      title: "Оптимизация штата",
      description: "Официанты занимаются сервисом и гостеприимством, а не беготней с бумажками.",
      colSpan: "md:col-span-2",
      bg: "bg-[#101828] text-white",
      iconColor: "text-[#0057FF]",
      dark: true
    },
    {
      icon: Settings,
      title: "Управление в 1 клик",
      description: "Меняйте цены, добавляйте стоп-листы и акции мгновенно со смартфона.",
      colSpan: "md:col-span-1"
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#F3F4F6] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[#0057FF]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#0057FF]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#101828] mb-6 font-['Golos_Text'] leading-tight">
            Получайте максимум<br/>
            <span className="text-[#0057FF]">уже сейчас</span>
          </h2>
          <p className="text-xl text-[#475467] font-medium max-w-2xl">
            SR — это полный набор инструментов по автоматизации процессов и удвоению прибыли в заведении. Без сложных внедрений.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className={`
                group relative p-8 rounded-[2rem] transition-all duration-300 hover:-translate-y-1
                ${benefit.colSpan}
                ${benefit.dark ? 'bg-[#101828] hover:shadow-[0_20px_40px_-15px_rgba(0,87,255,0.5)]' : 'bg-white hover:shadow-xl hover:shadow-gray-200/50 border border-gray-100'}
              `}
            >
              <div className="flex flex-col h-full justify-between gap-8">
                <div className="flex justify-between items-start">
                  <div className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110
                    ${benefit.dark ? 'bg-white/10' : 'bg-[#F3F4F6]'}
                  `}>
                    <benefit.icon className={`w-7 h-7 ${benefit.dark ? 'text-[#0057FF]' : 'text-[#101828]'}`} />
                  </div>
                  <ArrowUpRight className={`w-6 h-6 transition-opacity opacity-0 group-hover:opacity-100 ${benefit.dark ? 'text-white' : 'text-[#101828]'}`} />
                </div>
                
                <div>
                  <h3 className={`text-2xl font-bold mb-3 ${benefit.dark ? 'text-white' : 'text-[#101828]'}`}>
                    {benefit.title}
                  </h3>
                  <p className={`font-medium leading-relaxed ${benefit.dark ? 'text-gray-400' : 'text-[#475467]'}`}>
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          {/* Last card - Analytics highlight */}
          <div className="md:col-span-1 group relative p-1 rounded-[2rem] bg-gradient-to-br from-[#0057FF] to-[#00A3FF] hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="bg-white h-full w-full rounded-[1.8rem] p-8 flex flex-col justify-between overflow-hidden relative">
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#0057FF]/10 flex items-center justify-center mb-8">
                  <BarChart3 className="w-7 h-7 text-[#0057FF]" />
                </div>
                <h3 className="text-2xl font-bold text-[#101828] mb-3">Прозрачная аналитика</h3>
                <p className="text-[#475467] font-medium leading-relaxed">
                  Контролируйте бизнес 24/7. Все метрики как на ладони.
                </p>
              </div>
              {/* Decorative Chart BG */}
              <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#0057FF] fill-current">
                  <path d="M0 100L20 60L40 80L70 30L100 0V100H0Z" />
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
