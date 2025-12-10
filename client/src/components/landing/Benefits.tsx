import { TrendingUp, Clock, CreditCard, Users, RefreshCw, BarChart3 } from "lucide-react";

export function Benefits() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "+10–30% рост продаж",
      description: "Гости заказывают больше благодаря красивому меню и upsell-предложениям."
    },
    {
      icon: Clock,
      title: "Быстрее обслуживание",
      description: "Никакого ожидания официанта. Заказ отправляется на кухню мгновенно."
    },
    {
      icon: CreditCard,
      title: "Оплата без ошибок",
      description: "Гости оплачивают сами при заказе. Исключены ошибки с счетами и сдачей."
    },
    {
      icon: Users,
      title: "Меньше персонала",
      description: "Один официант может обслуживать в 2 раза больше столов."
    },
    {
      icon: RefreshCw,
      title: "Актуальное меню",
      description: "Меняйте цены и стоп-лист за секунды. Никаких зачеркиваний в бумажном меню."
    },
    {
      icon: BarChart3,
      title: "Полный контроль",
      description: "Прозрачная аналитика продаж, среднего чека и популярных позиций."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-4 font-['Plus_Jakarta_Sans']">
            Что вы получаете в первый же месяц
          </h2>
          <p className="text-lg text-gray-600">
            Система окупается за несколько дней и начинает приносить чистую прибыль
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-[#0057FF] transition-colors duration-300">
                <benefit.icon className="w-6 h-6 text-[#0057FF] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-[#101828] mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
