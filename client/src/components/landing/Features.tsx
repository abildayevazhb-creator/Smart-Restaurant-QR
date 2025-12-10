import { QrCode, Smartphone, Utensils, BarChart2, Megaphone, Users } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: QrCode,
      title: "QR-меню",
      desc: "Красивые коды для столов. Работают мгновенно."
    },
    {
      icon: Smartphone,
      title: "Заказ и оплата",
      desc: "Прием заказов без официанта. Деньги сразу в кассе."
    },
    {
      icon: Utensils,
      title: "Конструктор меню",
      desc: "Добавляй фото и меняй цены за секунды."
    },
    {
      icon: BarChart2,
      title: "Дашборд",
      desc: "Вся статистика как на ладони. Выручка, чеки, топ блюд."
    },
    {
      icon: Megaphone,
      title: "Маркетинг",
      desc: "Акции, промокоды и «С этим берут» для роста чека."
    },
    {
      icon: Users,
      title: "База гостей",
      desc: "Знаем, кто, когда и что ел. Возвращаем их обратно."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#502314] mb-6 font-['Plus_Jakarta_Sans'] uppercase">
            Весь арсенал<br/>в одной коробке
          </h2>
          <p className="text-xl text-[#502314]/70 font-medium">
            Заменяем 5 разных сервисов одним мощным комбайном
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div key={i} className="bg-[#FBF6EF] p-8 rounded-3xl border-2 border-transparent hover:border-[#D62300] transition-all group">
              <div className="w-14 h-14 rounded-xl bg-[#502314] flex items-center justify-center mb-6 group-hover:bg-[#D62300] transition-colors">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-black text-[#502314] mb-3 uppercase">{feature.title}</h3>
              <p className="text-[#502314]/70 font-medium">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
