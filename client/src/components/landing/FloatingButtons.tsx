import { MessageCircle, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
      <Button
        size="icon"
        className="h-14 w-14 rounded-full bg-white text-[#502314] shadow-xl hover:bg-[#FBF6EF] border-2 border-[#502314]/10"
        onClick={() => alert("AI Consultant Mockup: How can I help you optimize your menu?")}
      >
        <Bot className="w-6 h-6 text-[#D62300]" />
      </Button>
      
      <a 
        href="https://wa.me/1234567890?text=Здравствуйте!%20Хочу%20узнать%20про%20Smart%20Restaurant"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button
          size="icon"
          className="h-14 w-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl border-2 border-white/20"
        >
          <MessageCircle className="w-7 h-7 fill-current" />
        </Button>
      </a>
    </div>
  );
}
