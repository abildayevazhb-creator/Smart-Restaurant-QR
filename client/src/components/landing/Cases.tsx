import fastFoodManager from "@assets/generated_images/fast_food_manager_in_food_court.png";
import cafeOwner from "@assets/generated_images/coffee_shop_owner_happy.png";
import restaurantOwner from "@assets/generated_images/restaurant_owner_in_family_restaurant.png";

export function Cases() {
  const cases = [
    {
      type: "Точка на фудкорте",
      name: "Алибек Нурланов",
      role: "Владелец Burger Station",
      image: fastFoodManager,
      metric: "Очереди исчезли",
      metricValue: "40%",
      metricLabel: "гостей заказывают сами",
      quote: "В пиковые часы мы теряли гостей из-за длинной очереди. С QR-меню люди заказывают сами, пока стоят или сразу за столом. Кухня работает спокойнее, выручка выросла.",
      bg: "bg-[#101828]",
      accent: "text-[#4ADE80]"
    },
    {
      type: "Семейный ресторан",
      name: "Елена Ким",
      role: "Управляющая Family Garden",
      image: restaurantOwner,
      metric: "ФОТ снизился",
      metricValue: "-20%",
      metricLabel: "расходы на персонал",
      quote: "Мы оптимизировали штат. Теперь один официант легко обслуживает 8 столов вместо 4-х, занимаясь только сервисом. Экономим на зарплатах без потери качества.",
      bg: "bg-[#0057FF]",
      accent: "text-white"
    },
    {
      type: "Городское кафе",
      name: "Руслан Мамедов",
      role: "Основатель Urban Coffee",
      image: cafeOwner,
      metric: "Средний чек",
      metricValue: "+25%",
      metricLabel: "рост выручки",
      quote: "Официанты часто забывали предложить десерт или топпинг. Электронное меню «не забывает» и предлагает добавки. Красивые фото делают своё дело — гости заказывают больше.",
      bg: "bg-white",
      text: "text-[#101828]",
      border: "border border-gray-200",
      accent: "text-[#0057FF]"
    }
  ];

  return (
    <section id="cases" className="py-24 bg-[#F3F4F6]">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-4xl md:text-5xl font-black text-[#101828] mb-16 text-center font-['Golos_Text']">
          Цифры говорят<br/>сами за себя
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {cases.map((item, i) => (
            <div 
              key={i} 
              className={`
                relative p-8 rounded-[2.5rem] flex flex-col justify-between
                ${item.bg} 
                ${item.text || 'text-white'} 
                ${item.border || ''}
                hover:-translate-y-2 transition-transform duration-300 shadow-xl
              `}
            >
              {/* Header */}
              <div className="mb-8">
                <div className={`text-xs font-bold uppercase tracking-widest opacity-60 mb-4`}>
                  {item.type}
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white/10"
                  />
                  <div>
                    <div className="font-bold text-lg leading-tight">{item.name}</div>
                    <div className="text-sm opacity-70">{item.role}</div>
                  </div>
                </div>
                <p className="font-medium text-lg leading-relaxed opacity-90 italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Metric Card */}
              <div className={`
                mt-auto p-6 rounded-3xl
                ${item.bg === 'bg-white' ? 'bg-[#F9FAFB]' : 'bg-white/10 backdrop-blur-sm'}
              `}>
                <div className="text-sm font-medium opacity-70 mb-1">{item.metric}</div>
                <div className={`text-5xl font-black tracking-tight mb-1 ${item.accent}`}>
                  {item.metricValue}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider opacity-60">
                  {item.metricLabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
