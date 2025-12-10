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
        <h2 className="text-4xl md:text-5xl font-black text-[#502314] mb-12 text-center font-['Plus_Jakarta_Sans'] uppercase">
          Вопросы?<br/>Есть ответы!
        </h2>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-[#FBF6EF] px-8 rounded-3xl border-none data-[state=open]:bg-[#502314] data-[state=open]:text-white transition-colors duration-300">
              <AccordionTrigger className="text-xl font-bold text-[#502314] data-[state=open]:text-white py-6 text-left hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[#502314]/80 data-[state=open]:text-white/80 pb-8 text-lg font-medium leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
