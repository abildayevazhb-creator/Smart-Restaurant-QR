export function Cases() {
  const cases = [
    {
      type: "Фудкорт",
      metric: "+27%",
      desc: "Выручка вверх",
      bg: "bg-[#F58025]"
    },
    {
      type: "Столовая",
      metric: "−30%",
      desc: "Очередей меньше",
      bg: "bg-[#D62300]"
    },
    {
      type: "Кофейня",
      metric: "+18%",
      desc: "Возврат гостей",
      bg: "bg-[#502314]"
    }
  ];

  return (
    <section id="cases" className="py-24 bg-[#FBF6EF]">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-4xl md:text-5xl font-black text-[#502314] mb-16 text-center font-['Plus_Jakarta_Sans'] uppercase">
          Цифры говорят<br/>сами за себя
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, i) => (
            <div key={i} className={`p-10 rounded-[2.5rem] ${item.bg} text-white transform hover:scale-105 transition-transform duration-300 shadow-xl`}>
              <div className="text-sm font-bold uppercase tracking-widest opacity-80 mb-6 border-b border-white/20 pb-2 inline-block">{item.type}</div>
              <div className="text-7xl font-black mb-4 tracking-tighter">{item.metric}</div>
              <p className="text-2xl font-bold">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
