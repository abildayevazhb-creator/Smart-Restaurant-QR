import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/isometric_restaurant_digital_workflow_illustration.png";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-[#FBF6EF] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl lg:text-7xl font-black text-[#502314] leading-[0.9] mb-8 font-['Plus_Jakarta_Sans'] uppercase tracking-tight"
            >
              Вкусно.<br/>
              Быстро.<br/>
              <span className="text-[#D62300]">Прибыльно.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg md:text-xl text-[#502314]/80 mb-10 leading-relaxed font-medium max-w-lg"
            >
              Smart Restaurant — это сочная система QR-заказов. Гости платят сразу, а вы получаете горячую выручку без ожиданий.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" className="bg-[#D62300] hover:bg-[#B01C00] text-white font-black uppercase tracking-wide h-16 px-10 text-xl rounded-full shadow-[0_8px_0_#9A1900] active:shadow-none active:translate-y-2 transition-all">
                Создать меню
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-[#502314] text-[#502314] bg-transparent hover:bg-[#502314]/5 font-bold h-16 px-10 text-xl rounded-full">
                Рассчитать выгоду
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2, type: "spring" }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-[#F58025] rounded-full blur-3xl -z-10 opacity-30"></div>
            <img 
              src={heroImage} 
              alt="Smart Restaurant Workflow" 
              className="w-full h-auto object-contain rounded-3xl shadow-2xl border-4 border-white rotate-1 hover:rotate-0 transition-transform duration-500"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
