export function Footer() {
  return (
    <footer className="bg-[#502314] text-[#FBF6EF] pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="text-2xl font-black uppercase tracking-tight text-[#D62300] mb-6">
              Smart Restaurant
            </div>
            <p className="text-[#FBF6EF]/60 text-sm leading-relaxed font-medium">
              Делаем рестораны быстрее, прибыльнее и современнее. Никакой скуки, только бизнес.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider">Продукт</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">Возможности</a></li>
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">Тарифы</a></li>
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">Безопасность</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider">Компания</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">О нас</a></li>
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">Контакты</a></li>
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">Партнерам</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider">Поддержка</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">FAQ</a></li>
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">База знаний</a></li>
              <li><a href="#" className="text-[#FBF6EF]/70 hover:text-[#F58025] font-medium transition-colors">Статус</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#FBF6EF]/40 font-medium">
            © 2025 Smart Restaurant. Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-[#FBF6EF]/40 hover:text-[#F58025] font-medium">Политика</a>
            <a href="#" className="text-sm text-[#FBF6EF]/40 hover:text-[#F58025] font-medium">Оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
