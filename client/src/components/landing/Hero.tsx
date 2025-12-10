import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/isometric_restaurant_digital_workflow_illustration.png";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#101828] leading-tight mb-6 font-['Plus_Jakarta_Sans']"
            >
              Увеличьте выручку и ускорьте обслуживание с <span className="text-[#0057FF]">QR-заказами</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed"
            >
              Smart Restaurant позволяет гостям сразу оплачивать заказ через QR-меню, 
              а вам — сокращать расходы и увеличивать продажи без лишнего ожидания.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" className="bg-[#0057FF] hover:bg-[#004ad9] text-white font-semibold h-14 px-8 text-lg rounded-full">
                Составить онлайн-меню
              </Button>
              <Button size="lg" variant="outline" className="border-gray-300 text-[#101828] hover:bg-gray-50 font-medium h-14 px-8 text-lg rounded-full">
                Рассчитать выгоду
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-blue-100/50 rounded-full blur-3xl -z-10 opacity-70"></div>
            <img 
              src={heroImage} 
              alt="Smart Restaurant Workflow" 
              className="w-full h-auto object-contain rounded-2xl shadow-2xl border border-gray-100"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
