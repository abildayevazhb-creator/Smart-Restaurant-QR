import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator as CalcIcon } from "lucide-react";

export function Calculator() {
  const [result, setResult] = useState<{ revenue: number, savings: number } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const orders = Number((form.elements.namedItem('orders') as HTMLInputElement).value);
    const check = Number((form.elements.namedItem('check') as HTMLInputElement).value);
    
    const currentRevenue = orders * check * 30; // Monthly
    const growth = currentRevenue * 0.20;
    const savings = currentRevenue * 0.05; // Mock savings

    setResult({
      revenue: growth,
      savings: savings
    });
  };

  return (
    <section className="py-24 bg-[#502314] text-[#FBF6EF] overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D62300] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#F58025] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 font-['Plus_Jakarta_Sans'] uppercase leading-tight">
                Посчитай<br/>свою <span className="text-[#F58025]">выгоду</span>
              </h2>
              <p className="text-[#FBF6EF]/80 mb-10 text-xl font-medium max-w-md">
                Введи пару цифр и узнай, сколько денег ты теряешь без Smart Restaurant.
              </p>
              
              {result ? (
                <div className="space-y-6 animate-in zoom-in-95 duration-500">
                  <div className="p-8 bg-white/5 rounded-3xl backdrop-blur-md border border-white/10">
                    <div className="text-sm text-[#FBF6EF]/60 font-bold uppercase tracking-wider mb-2">Рост выручки в месяц</div>
                    <div className="text-5xl font-black text-[#F58025]">+{result.revenue.toLocaleString()} ₽</div>
                  </div>
                  <div className="p-8 bg-white/5 rounded-3xl backdrop-blur-md border border-white/10">
                    <div className="text-sm text-[#FBF6EF]/60 font-bold uppercase tracking-wider mb-2">Экономия на персонале</div>
                    <div className="text-5xl font-black text-[#D62300]">{result.savings.toLocaleString()} ₽</div>
                  </div>
                  <Button 
                    onClick={() => setResult(null)}
                    variant="ghost" 
                    className="w-full text-[#FBF6EF] hover:bg-white/10 hover:text-white h-12 rounded-xl font-bold"
                  >
                    Посчитать заново
                  </Button>
                </div>
              ) : (
                <div className="hidden lg:flex items-center gap-6 opacity-50">
                  <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center border-2 border-white/10">
                    <CalcIcon className="w-10 h-10" />
                  </div>
                  <span className="font-bold text-xl max-w-[200px]">Заполни форму справа и жми кнопку</span>
                </div>
              )}
            </div>

            <div className="bg-[#FBF6EF] p-8 md:p-10 rounded-[2.5rem] shadow-2xl">
              <form onSubmit={calculate} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="orders" className="text-[#502314] font-bold">Заказов в день</Label>
                  <Input id="orders" name="orders" type="number" placeholder="150" required className="h-14 bg-white border-[#EADBC8] text-[#502314] text-lg rounded-xl focus:ring-[#D62300]" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="check" className="text-[#502314] font-bold">Средний чек (₽)</Label>
                  <Input id="check" name="check" type="number" placeholder="1200" required className="h-14 bg-white border-[#EADBC8] text-[#502314] text-lg rounded-xl focus:ring-[#D62300]" />
                </div>

                <div className="space-y-2">
                  <Label className="text-[#502314] font-bold">Формат</Label>
                  <Select name="format">
                    <SelectTrigger className="h-14 bg-white border-[#EADBC8] text-[#502314] text-lg rounded-xl focus:ring-[#D62300]">
                      <SelectValue placeholder="Выберите тип" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cafe">Кафе / Ресторан</SelectItem>
                      <SelectItem value="fastfood">Фастфуд</SelectItem>
                      <SelectItem value="coffeeshop">Кофейня</SelectItem>
                      <SelectItem value="bar">Бар</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="staff" className="text-[#502314] font-bold">Сотрудников в смене</Label>
                  <Input id="staff" name="staff" type="number" placeholder="5" className="h-14 bg-white border-[#EADBC8] text-[#502314] text-lg rounded-xl focus:ring-[#D62300]" />
                </div>

                <Button type="submit" size="lg" className="w-full h-16 bg-[#D62300] hover:bg-[#B01C00] text-white text-xl font-black uppercase tracking-wide rounded-full mt-4 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  Рассчитать прибыль
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
