import { useState, useEffect } from "react";
import { TrendingUp, Zap, CreditCard, Users, Settings, BarChart3, ChevronRight } from "lucide-react";
import upsellImage from "@assets/generated_images/smartphone_showing_food_upsell_in_restaurant.png";
import serviceImage from "@assets/generated_images/couple_scanning_qr_code_in_cafe.png";
import paymentImage from "@assets/generated_images/smartphone_payment_success_screen.png";
import marketingImage from "@assets/generated_images/digital_marketing_dashboard_on_tablet.png";
import managementImage from "@assets/generated_images/smartphone_showing_menu_management_app.png";
import analyticsImage from "@assets/generated_images/laptop_screen_displaying_growth_chart.png";

export function Benefits() {
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const benefits = [
    {
      icon: TrendingUp,
      title: "Рост среднего чека",
      description: "Умные рекомендации и красивые фото блюд мотивируют гостей заказывать больше.",
      image: upsellImage
    },
    {
      icon: Zap,
      title: "Ускорение обслуживания",
      description: "Гости не ждут меню и счет. Оборачиваемость столов вырастает в разы.",
      image: serviceImage
    },
    {
      icon: CreditCard,
      title: "Оплата без задержек",
      description: "Деньги поступают сразу. Никаких проблем с терминалами и поиском сдачи.",
      image: paymentImage
    },
    {
      icon: Users,
      title: "Точечный маркетинг",
      description: "Забудьте о сливе бюджета. Собирайте базу гостей и возвращайте их персональными предложениями. Система подскажет, какой инструмент сработает для каждого сегмента.",
      image: marketingImage
    },
    {
      icon: Settings,
      title: "Управление в 1 клик",
      description: "Меняйте цены, добавляйте стоп-листы и акции мгновенно со смартфона.",
      image: managementImage
    },
    {
      icon: BarChart3,
      title: "Прозрачная аналитика",
      description: "Контролируйте бизнес 24/7. Все метрики как на ладони.",
      image: analyticsImage
    }
  ];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % benefits.length);
    }, 4000); // Switch every 4 seconds

    return () => clearInterval(interval);
  }, [isPaused, benefits.length]);

  return (
    <section id="features" className="py-24 bg-[#F3F4F6] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[#0057FF]/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0057FF]/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#101828] mb-6 font-['Golos_Text'] leading-tight">
            Получайте максимум<br/>
            <span className="text-[#0057FF]">уже сейчас</span>
          </h2>
          <p className="text-xl text-[#475467] font-medium max-w-2xl">
            SR — это полный набор инструментов по автоматизации процессов и удвоению прибыли в заведении.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className={`
                  group p-6 rounded-2xl cursor-pointer transition-all duration-300 border
                  ${activeTab === index 
                    ? 'bg-white border-[#0057FF] shadow-lg shadow-blue-500/10 scale-102' 
                    : 'bg-transparent border-transparent hover:bg-white/50 hover:border-gray-200'}
                `}
                onClick={() => setActiveTab(index)}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div className="flex items-start gap-4">
                  <div className={`
                    w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors
                    ${activeTab === index ? 'bg-[#0057FF] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-white group-hover:text-[#0057FF]'}
                  `}>
                    <benefit.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-lg font-bold mb-2 transition-colors ${activeTab === index ? 'text-[#101828]' : 'text-gray-500 group-hover:text-[#101828]'}`}>
                      {benefit.title}
                    </h3>
                    <div className={`
                      grid transition-all duration-300 ease-in-out
                      ${activeTab === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}
                    `}>
                      <p className="overflow-hidden text-[#475467] leading-relaxed text-sm md:text-base">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`
                    w-5 h-5 ml-auto self-center transition-all duration-300
                    ${activeTab === index ? 'opacity-100 text-[#0057FF] translate-x-0' : 'opacity-0 -translate-x-2'}
                  `} />
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Image */}
          <div className="lg:col-span-7 relative h-[500px] md:h-[600px] rounded-[2.5rem] overflow-hidden bg-gray-900 shadow-2xl">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className={`
                  absolute inset-0 transition-all duration-700 ease-in-out transform
                  ${activeTab === index ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-10 scale-105 pointer-events-none'}
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
                <img 
                  src={benefit.image} 
                  alt={benefit.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 transform transition-transform duration-500 delay-100">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0057FF] text-white text-sm font-bold mb-4">
                    <benefit.icon className="w-4 h-4" />
                    <span>{benefit.title}</span>
                  </div>
                  <p className="text-white/90 text-lg md:text-xl font-medium max-w-lg leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
