import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ContactForm() {
  return (
    <section className="py-24 bg-[#D62300] relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#F58025] rounded-full blur-[80px] opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#502314] rounded-full blur-[100px] opacity-40 translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        <div className="bg-[#502314] rounded-[3rem] p-8 md:p-16 text-center text-[#FBF6EF] shadow-2xl border-4 border-[#F58025]">
          
          <h2 className="text-3xl md:text-5xl font-black mb-6 font-['Plus_Jakarta_Sans'] uppercase">Готов качать прибыль?</h2>
          <p className="text-[#FBF6EF]/80 mb-10 max-w-xl mx-auto text-xl font-medium">
            Оставь заявку. Мы покажем демо, посчитаем выгоду и сделаем красиво.
          </p>

          <form className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <Input placeholder="Как зовут?" className="bg-white/10 border-white/10 text-white placeholder:text-white/50 h-14 rounded-xl text-lg px-6 focus:ring-[#F58025]" />
            <Input placeholder="Телефон" className="bg-white/10 border-white/10 text-white placeholder:text-white/50 h-14 rounded-xl text-lg px-6 focus:ring-[#F58025]" />
            <Input placeholder="Город" className="bg-white/10 border-white/10 text-white placeholder:text-white/50 h-14 rounded-xl text-lg px-6 focus:ring-[#F58025]" />
            <Select>
              <SelectTrigger className="bg-white/10 border-white/10 text-white h-14 rounded-xl text-lg px-6 focus:ring-[#F58025]">
                <SelectValue placeholder="Тип заведения" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rest">Ресторан</SelectItem>
                <SelectItem value="cafe">Кафе</SelectItem>
                <SelectItem value="other">Другое</SelectItem>
              </SelectContent>
            </Select>
            
            <Button className="md:col-span-2 h-16 bg-[#F58025] hover:bg-[#D96B15] text-[#502314] text-xl font-black uppercase w-full mt-6 rounded-full shadow-[0_6px_0_#A84D05] active:translate-y-1 active:shadow-none transition-all">
              Получить консультацию
            </Button>
          </form>
          
          <p className="text-xs text-white/30 mt-8 font-medium">
            Нажимая кнопку, ты соглашаешься с правилами, но мы и так нормальные ребята.
          </p>
        </div>
      </div>
    </section>
  );
}
