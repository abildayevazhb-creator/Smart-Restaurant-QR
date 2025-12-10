import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator as CalcIcon } from "lucide-react";

export function Calculator() {
  const [result, setResult] = useState<{ revenue: number, savings: number } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy calculation logic
    // Assume 20% growth + 10% staff savings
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
    <section className="py-24 bg-[#F5F7FA]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
            <div className="p-8 md:p-12 bg-[#101828] text-white flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-6 font-['Plus_Jakarta_Sans']">Калькулятор доходности</h2>
              <p className="text-gray-300 mb-8 text-lg">
                Узнайте, сколько дополнительной прибыли вы можете получить, внедрив Smart Restaurant.
              </p>
              
              {result ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                  <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                    <div className="text-sm text-gray-300 mb-1">Рост выручки в месяц</div>
                    <div className="text-3xl font-bold text-[#4ADE80]">+{result.revenue.toLocaleString()} ₽</div>
                  </div>
                  <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                    <div className="text-sm text-gray-300 mb-1">Экономия на ФОТ</div>
                    <div className="text-3xl font-bold text-blue-400">{result.savings.toLocaleString()} ₽</div>
                  </div>
                  <Button 
                    onClick={() => setResult(null)}
                    variant="ghost" 
                    className="w-full text-white hover:bg-white/10 hover:text-white"
                  >
                    Пересчитать
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <CalcIcon className="w-6 h-6" />
                  </div>
                  <span>Заполните форму справа для расчета</span>
                </div>
              )}
            </div>

            <div className="p-8 md:p-12">
              <form onSubmit={calculate} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="orders">Количество заказов в день</Label>
                  <Input id="orders" name="orders" type="number" placeholder="Например: 150" required className="h-12 bg-gray-50" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="check">Средний чек (₽)</Label>
                  <Input id="check" name="check" type="number" placeholder="Например: 1200" required className="h-12 bg-gray-50" />
                </div>

                <div className="space-y-2">
                  <Label>Формат заведения</Label>
                  <Select name="format">
                    <SelectTrigger className="h-12 bg-gray-50">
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
                  <Label htmlFor="staff">Количество сотрудников в смене</Label>
                  <Input id="staff" name="staff" type="number" placeholder="Например: 5" className="h-12 bg-gray-50" />
                </div>

                <Button type="submit" size="lg" className="w-full h-14 bg-[#0057FF] hover:bg-[#004ad9] text-white text-lg font-semibold rounded-xl">
                  Получить расчёт
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
