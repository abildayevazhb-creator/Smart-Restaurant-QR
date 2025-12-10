import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/isometric_restaurant_digital_workflow_illustration.png";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-[#F3F4F6] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#101828] leading-[1.1] mb-8 font-['Plus_Jakarta_Sans'] tracking-tight"
            >
              Вкусно.<br/>
              Быстро.<br/>
              <span className="text-[#0057FF]">Прибыльно.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg md:text-xl text-[#475467] mb-10 leading-relaxed font-medium max-w-lg"
            >
              Smart Restaurant позволяет гостям сразу оплачивать заказ через QR-меню, а вам — сокращать расходы и увеличивать продажи.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" className="bg-[#0057FF] hover:bg-[#004ad9] text-white font-bold h-16 px-10 text-xl rounded-full shadow-lg transition-all hover:-translate-y-0.5">
                Создать меню
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-[#101828] text-[#101828] bg-transparent hover:bg-[#101828]/5 font-bold h-16 px-10 text-xl rounded-full">
                Посчитать прибыль
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="absolute -inset-4 bg-[#0057FF] rounded-full blur-3xl -z-10 opacity-20"></div>
            <div className="relative w-[300px] h-[533px] rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl bg-black">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/1w5xeMKjrHg?autoplay=1&mute=1&loop=1&playlist=1w5xeMKjrHg&controls=0&showinfo=0&rel=0" 
                title="Smart Restaurant Demo" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full object-cover"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
