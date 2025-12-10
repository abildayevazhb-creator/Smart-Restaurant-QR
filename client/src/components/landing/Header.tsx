import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FBF6EF] text-[#502314] border-b border-[#EADBC8]">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="text-2xl font-black uppercase tracking-tighter text-[#D62300] hover:scale-105 transition-transform">
            Smart Restaurant
          </a>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-bold uppercase tracking-wide text-[#502314] hover:text-[#D62300] transition-colors">Возможности</a>
          <a href="#pricing" className="text-sm font-bold uppercase tracking-wide text-[#502314] hover:text-[#D62300] transition-colors">Тарифы</a>
          <a href="#faq" className="text-sm font-bold uppercase tracking-wide text-[#502314] hover:text-[#D62300] transition-colors">FAQ</a>
          <a href="#education" className="text-sm font-bold uppercase tracking-wide text-[#502314] hover:text-[#D62300] transition-colors">Обучение</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-[#502314] font-bold hover:bg-[#F58025]/10 hover:text-[#D62300]">
            Войти
          </Button>
          <Button className="bg-[#D62300] hover:bg-[#B01C00] text-white font-black uppercase tracking-wide rounded-full px-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
            Регистрация
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#502314]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#FBF6EF] border-b border-[#EADBC8] py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <a href="#features" className="text-sm font-bold uppercase text-[#502314]" onClick={() => setIsOpen(false)}>Возможности</a>
          <a href="#pricing" className="text-sm font-bold uppercase text-[#502314]" onClick={() => setIsOpen(false)}>Тарифы</a>
          <a href="#faq" className="text-sm font-bold uppercase text-[#502314]" onClick={() => setIsOpen(false)}>FAQ</a>
          <a href="#education" className="text-sm font-bold uppercase text-[#502314]" onClick={() => setIsOpen(false)}>Обучение</a>
          <div className="flex flex-col gap-3 mt-2">
            <Button variant="ghost" className="text-[#502314] font-bold w-full justify-start">
              Войти
            </Button>
            <Button className="bg-[#D62300] hover:bg-[#B01C00] text-white font-bold w-full rounded-full">
              Регистрация
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
