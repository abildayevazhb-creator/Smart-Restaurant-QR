export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <div className="text-xl font-bold tracking-tight text-[#101828] mb-4">
              Smart Restaurant
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Современная система автоматизации для ресторанов и кафе. QR-меню, заказы и оплата в одном решении.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-[#101828] mb-4">Продукт</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">Возможности</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">Тарифы</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">Безопасность</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-[#101828] mb-4">Компания</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">О нас</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">Контакты</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">Партнерам</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-[#101828] mb-4">Поддержка</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">База знаний</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#0057FF] text-sm transition-colors">Статус системы</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © 2025 Smart Restaurant. Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-[#0057FF]">Политика конфиденциальности</a>
            <a href="#" className="text-sm text-gray-500 hover:text-[#0057FF]">Оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
