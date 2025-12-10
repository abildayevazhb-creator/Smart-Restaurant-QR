import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ContactForm() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="bg-[#101828] rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0057FF] opacity-20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#0057FF] opacity-20 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-['Plus_Jakarta_Sans']">Готовы увеличить выручку?</h2>
            <p className="text-gray-300 mb-10 max-w-xl mx-auto text-lg">
              Оставьте заявку, и мы покажем демо, рассчитаем выгоду для вашего заведения и ответим на все вопросы.
            </p>

            <form className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <Input placeholder="Ваше имя" className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-12" />
              <Input placeholder="Телефон" className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-12" />
              <Input placeholder="Город" className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-12" />
              <Select>
                <SelectTrigger className="bg-white/10 border-white/20 text-white h-12">
                  <SelectValue placeholder="Тип заведения" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rest">Ресторан</SelectItem>
                  <SelectItem value="cafe">Кафе</SelectItem>
                  <SelectItem value="other">Другое</SelectItem>
                </SelectContent>
              </Select>
              
              <Button className="md:col-span-2 h-14 bg-[#0057FF] hover:bg-[#004ad9] text-white text-lg font-semibold w-full mt-4 rounded-xl">
                Получить консультацию
              </Button>
            </form>
            
            <p className="text-xs text-gray-500 mt-6">
              Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
