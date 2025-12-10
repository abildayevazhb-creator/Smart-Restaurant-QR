import { Scan, Sparkles, Wallet, ArrowRight, TrendingUp, Clock, Database } from "lucide-react";
import step1Image from "@assets/generated_images/couple_scanning_qr_code_in_cafe.png";
import step2Image from "@assets/generated_images/smartphone_showing_food_upsell_in_restaurant.png";
import step3Image from "@assets/generated_images/smartphone_payment_success_screen.png";

export function HowItWorks() {
  const steps = [
    {
      id: "01",
      title: "Гость сканирует QR",
      desc: "Никаких приложений и регистраций. Камера наводится на код — красивое меню открывается мгновенно.",
      impactIcon: Clock,
      impactText: "Официант не тратит 10 минут на подачу меню",
      image: step1Image,
      reverse: false
    },
    {
      id: "02",
      title: "Собирает идеальный заказ",
      desc: "Система сама предложит соус к картошке или напиток к десерту. Гость видит вкусные фото и заказывает больше.",
      impactIcon: TrendingUp,
      impactText: "Средний чек растет на 25-30% автоматически",
      image: step2Image,
      reverse: true
    },
    {
      id: "03",
      title: "Оплачивает в 1 касание",
      desc: "Apple Pay, Google Pay или карта. Счет оплачен, чек отправлен на почту. Гость доволен и свободен.",
      impactIcon: Database,
      impactText: "Деньги сразу у вас, контакты гостя в базе",
      image: step3Image,
      reverse: false
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-[#101828] mb-6 font-['Golos_Text']">
            Все просто,<br/>как раз-два-три
          </h2>
          <p className="text-xl text-[#475467] font-medium max-w-2xl mx-auto">
            Идеальный путь гостя, который приносит прибыль заведению
          </p>
        </div>

        <div className="flex flex-col gap-24 md:gap-32 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#F3F4F6] via-[#0057FF]/20 to-[#F3F4F6] -translate-x-1/2 z-0"></div>

          {steps.map((step, i) => (
            <div key={i} className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-24 ${step.reverse ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Image Side */}
              <div className="flex-1 relative group z-10 w-full">
                <div className={`absolute inset-0 bg-[#0057FF] rounded-[2.5rem] rotate-6 opacity-5 group-hover:rotate-3 transition-transform duration-500 ${step.reverse ? '-rotate-6 group-hover:-rotate-3' : ''}`}></div>
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] group-hover:-translate-y-2 transition-transform duration-500">
                  <img 
                    src={step.image} 
                    alt={step.title} 
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Floating Badge */}
                  <div className={`absolute bottom-6 ${step.reverse ? 'right-6' : 'left-6'} bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 max-w-[200px]`}>
                    <div className="flex items-center gap-2 text-[#0057FF] font-bold text-sm mb-1">
                      <step.impactIcon className="w-4 h-4" />
                      <span>Результат</span>
                    </div>
                    <p className="text-xs font-semibold text-[#101828] leading-tight">
                      {step.impactText}
                    </p>
                  </div>
                </div>

                {/* Number Bubble for Desktop */}
                <div className={`hidden md:flex absolute top-1/2 -translate-y-1/2 w-16 h-16 bg-white border-4 border-[#F3F4F6] rounded-full items-center justify-center font-black text-2xl text-[#98A2B3] z-20 shadow-lg group-hover:border-[#0057FF] group-hover:text-[#0057FF] transition-colors duration-300
                  ${step.reverse ? 'left-auto -right-20 translate-x-1/2' : 'right-auto -left-20 -translate-x-1/2'}
                  ${step.reverse ? 'lg:-right-[6.5rem]' : 'lg:-left-[6.5rem]'} 
                `}>
                  {step.id}
                </div>
              </div>

              {/* Text Side */}
              <div className="flex-1 text-center md:text-left z-10">
                <div className="md:hidden inline-block px-4 py-1 rounded-full bg-[#F3F4F6] text-[#0057FF] font-black mb-4">
                  Шаг {step.id}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-[#101828] mb-6 font-['Golos_Text'] leading-tight">
                  {step.title}
                </h3>
                <p className="text-xl text-[#475467] font-medium leading-relaxed mb-8">
                  {step.desc}
                </p>
                
                {/* Mobile Impact Card */}
                <div className="md:hidden bg-[#F9FAFB] p-4 rounded-2xl border border-gray-100 flex items-center gap-4 text-left">
                  <div className="w-10 h-10 rounded-full bg-[#0057FF]/10 flex items-center justify-center shrink-0">
                    <step.impactIcon className="w-5 h-5 text-[#0057FF]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-[#98A2B3] mb-1">Для бизнеса</div>
                    <div className="text-sm font-bold text-[#101828]">{step.impactText}</div>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
