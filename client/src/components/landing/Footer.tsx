import logo from "@assets/chocoholding_logo_1765368458957.jpeg";

export function Footer() {
  return (
    <footer className="bg-[#101828] text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Smart Restaurant" className="w-8 h-8 object-contain" />
              <span className="text-2xl font-bold uppercase tracking-tight text-[#0057FF]">
                Smart Restaurant
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              Делаем рестораны быстрее, прибыльнее и современнее. Никакой скуки, только бизнес.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider">Продукт</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">Возможности</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">Тарифы</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">Безопасность</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider">Компания</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">О нас</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">Контакты</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">Партнерам</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider">Поддержка</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">База знаний</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#0057FF] font-medium transition-colors">Статус</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 font-medium">
            © 2025 Smart Restaurant. Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-[#0057FF] font-medium">Политика</a>
            <a href="#" className="text-sm text-gray-500 hover:text-[#0057FF] font-medium">Оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
