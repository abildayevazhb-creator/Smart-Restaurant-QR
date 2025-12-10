export function Cases() {
  const cases = [
    {
      type: "Фудкорт",
      metric: "+27%",
      desc: "Выручка вверх",
      bg: "bg-[#0057FF]"
    },
    {
      type: "Столовая",
      metric: "−30%",
      desc: "Очередей меньше",
      bg: "bg-[#4ADE80]" // Green for reduction/efficiency
    },
    {
      type: "Кофейня",
      metric: "+18%",
      desc: "Возврат гостей",
      bg: "bg-[#101828]"
    }
  ];

  return (
    <section id="cases" className="py-24 bg-[#F3F4F6]">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-[#101828] mb-16 text-center font-['Plus_Jakarta_Sans']">
          Цифры говорят<br/>сами за себя
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, i) => (
            <div key={i} className={`p-10 rounded-[2.5rem] ${item.bg} text-white transform hover:scale-105 transition-transform duration-300 shadow-xl`}>
              <div className="text-sm font-bold uppercase tracking-widest opacity-80 mb-6 border-b border-white/20 pb-2 inline-block">{item.type}</div>
              <div className="text-7xl font-bold mb-4 tracking-tighter">{item.metric}</div>
              <p className="text-2xl font-bold">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
