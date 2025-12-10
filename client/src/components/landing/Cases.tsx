export function Cases() {
  const cases = [
    {
      type: "Фудкорт",
      metric: "+27%",
      desc: "Рост выручки за первый месяц",
      bg: "bg-blue-50"
    },
    {
      type: "Столовая",
      metric: "−30%",
      desc: "Снижение нагрузки на кассиров",
      bg: "bg-green-50"
    },
    {
      type: "Кофейня",
      metric: "+18%",
      desc: "Рост повторных заказов",
      bg: "bg-purple-50"
    }
  ];

  return (
    <section id="cases" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-12 text-center font-['Plus_Jakarta_Sans']">
          Результаты наших клиентов
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, i) => (
            <div key={i} className={`p-8 rounded-3xl ${item.bg} border border-transparent hover:border-gray-200 transition-colors`}>
              <div className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">{item.type}</div>
              <div className="text-5xl md:text-6xl font-bold text-[#101828] mb-4 tracking-tight">{item.metric}</div>
              <p className="text-lg text-gray-700 font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
