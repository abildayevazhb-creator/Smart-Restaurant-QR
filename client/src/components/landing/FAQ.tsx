import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "Нужно ли специальное оборудование?",
      a: "Нет, Smart Restaurant работает в облаке. Вам нужен только компьютер или планшет для администратора. Гости используют свои смартфоны."
    },
    {
      q: "Нужно ли гостю скачивать приложение?",
      a: "Нет! Это наше главное преимущество. Меню открывается в браузере сразу после сканирования QR-кода."
    },
    {
      q: "Можно ли менять меню самостоятельно?",
      a: "Да, у вас будет удобная админ-панель. Изменения цен, фото или стоп-листа обновляются у гостей мгновенно."
    },
    {
      q: "Как быстро можно подключиться?",
      a: "Регистрация занимает 2 минуты. Создание меню зависит от количества позиций, обычно это занимает 1-2 часа."
    },
    {
      q: "Как проходит оплата?",
      a: "Мы подключаем интернет-эквайринг. Деньги поступают на ваш расчетный счет на следующий рабочий день."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#F5F7FA]">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-12 text-center font-['Plus_Jakarta_Sans']">
          Частые вопросы
        </h2>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white px-6 rounded-xl border border-gray-200 shadow-sm data-[state=open]:border-[#0057FF] transition-all">
              <AccordionTrigger className="text-lg font-medium text-[#101828] hover:text-[#0057FF] py-6 text-left">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6 leading-relaxed text-base">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
