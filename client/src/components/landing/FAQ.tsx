import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "Нужно покупать оборудование?",
      a: "Нет! Работает на любом ноутбуке или планшете. А гости вообще используют свои телефоны. Экономия с первого дня."
    },
    {
      q: "Нужно скачивать приложение?",
      a: "Никаких приложений! Камера -> QR -> Меню в браузере. Это работает мгновенно и не бесит гостей."
    },
    {
      q: "Я смогу сам менять цены?",
      a: "Конечно. У вас будет админка, где можно менять цены, фото и стоп-лист хоть каждые 5 минут."
    },
    {
      q: "Долго подключать?",
      a: "Регистрация — 2 минуты. Заполнение меню — 1-2 часа. Завтра уже можете принимать первые QR-заказы."
    },
    {
      q: "Как я получу деньги?",
      a: "Деньги падают на ваш счет на следующий день. Все прозрачно, официально и безопасно."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold text-[#101828] mb-12 text-center font-['Plus_Jakarta_Sans']">
          Вопросы?<br/>Есть ответы!
        </h2>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-[#F3F4F6] px-8 rounded-3xl border-none data-[state=open]:bg-[#0057FF] data-[state=open]:text-white transition-colors duration-300">
              <AccordionTrigger className="text-xl font-bold text-[#101828] data-[state=open]:text-white py-6 text-left hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[#475467] data-[state=open]:text-white/80 pb-8 text-lg font-medium leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
