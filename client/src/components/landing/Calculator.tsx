import { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function Calculator() {
  const [orders, setOrders] = useState(50);
  const [check, setCheck] = useState(1500);
  const [revenue, setRevenue] = useState(0);
  const [savings, setSavings] = useState(0);

  useEffect(() => {
    // Logic:
    // Monthly Revenue = Orders * Check * 30
    // Growth with Smart Restaurant = 20% of Monthly Revenue
    // Staff Savings = 5% of Monthly Revenue (approx 1 waiter salary equivalent)
    const monthly = orders * check * 30;
    setRevenue(Math.round(monthly * 0.20));
    setSavings(Math.round(monthly * 0.05));
  }, [orders, check]);

  return (
    <section className="py-24 bg-[#101828] text-white relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0057FF] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#3B82F6] rounded-full blur-[150px] opacity-10 pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-16 text-center font-['Golos_Text'] text-white">
            Рассчитайте выгоду<br/>для вашего заведения
          </h2>

          <div className="grid lg:grid-cols-12 gap-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl">
            
            {/* Input Section */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-2">
                  <Label className="text-xl font-bold text-white">Количество заказов в день</Label>
                  <div className="text-2xl font-black text-[#0057FF] bg-white px-4 py-1 rounded-lg">{orders}</div>
                </div>
                <Slider 
                  value={[orders]} 
                  onValueChange={(val) => setOrders(val[0])} 
                  max={500} 
                  step={10} 
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-gray-400 font-medium">
                  <span>10</span>
                  <span>500+</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center mb-2">
                  <Label className="text-xl font-bold text-white">Средний чек (₸)</Label>
                  <div className="text-2xl font-black text-[#0057FF] bg-white px-4 py-1 rounded-lg">{check.toLocaleString()} ₸</div>
                </div>
                <Slider 
                  value={[check]} 
                  onValueChange={(val) => setCheck(val[0])} 
                  max={10000} 
                  step={100} 
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-gray-400 font-medium">
                  <span>500 ₸</span>
                  <span>10 000+ ₸</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-lg font-bold text-white">Тип заведения</Label>
                  <Select defaultValue="cafe">
                    <SelectTrigger className="h-14 bg-white/10 border-white/20 text-white text-lg rounded-xl focus:ring-[#0057FF]">
                      <SelectValue placeholder="Выберите тип" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cafe">Кафе / Ресторан</SelectItem>
                      <SelectItem value="fastfood">Фастфуд</SelectItem>
                      <SelectItem value="coffee">Кофейня</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-lg font-bold text-white">Сотрудников</Label>
                  <Input 
                    type="number" 
                    defaultValue="5" 
                    className="h-14 bg-white/10 border-white/20 text-white text-lg rounded-xl focus:ring-[#0057FF]"
                  />
                </div>
              </div>
            </div>

            {/* Result Section */}
            <div className="lg:col-span-5 flex flex-col justify-center bg-[#0057FF] rounded-[2.5rem] p-8 md:p-10 text-white relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-[60px] translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="relative z-10 space-y-8">
                <div>
                  <div className="text-white/80 font-bold uppercase tracking-wider text-sm mb-2">Рост выручки в месяц</div>
                  <div className="text-5xl md:text-6xl font-black tracking-tight">
                    +{revenue.toLocaleString()} ₸
                  </div>
                </div>

                <div className="w-full h-px bg-white/20"></div>

                <div>
                  <div className="text-white/80 font-bold uppercase tracking-wider text-sm mb-2">Экономия на ФОТ</div>
                  <div className="text-4xl font-black tracking-tight opacity-90">
                    {savings.toLocaleString()} ₸
                  </div>
                </div>
                
                <Button className="w-full h-16 bg-white text-[#0057FF] hover:bg-gray-100 text-xl font-bold rounded-2xl shadow-xl mt-4">
                  Начать зарабатывать
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
