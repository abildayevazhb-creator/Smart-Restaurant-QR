import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@assets/chocoholding_logo_1765368458957.jpeg";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F3F4F6] text-[#101828] border-b border-gray-200">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <img src={logo} alt="Smart Restaurant" className="w-8 h-8 object-contain mix-blend-multiply" />
            <span className="text-xl md:text-2xl font-bold uppercase tracking-tight text-[#0057FF]">
              Smart Restaurant
            </span>
          </a>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-base font-semibold text-[#101828] hover:text-[#0057FF] transition-colors">Возможности</a>
          <a href="#pricing" className="text-base font-semibold text-[#101828] hover:text-[#0057FF] transition-colors">Пакеты услуг</a>
          <a href="#faq" className="text-base font-semibold text-[#101828] hover:text-[#0057FF] transition-colors">FAQ</a>
          <a href="#education" className="text-base font-semibold text-[#101828] hover:text-[#0057FF] transition-colors">Обучение</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-base text-[#101828] font-semibold hover:bg-[#0057FF]/10 hover:text-[#0057FF]">
            Войти
          </Button>
          <Button className="text-base bg-[#0057FF] hover:bg-[#004ad9] text-white font-bold rounded-full px-8 shadow-md hover:shadow-lg transition-all">
            Регистрация
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#101828]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#F3F4F6] border-b border-gray-200 py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <a href="#features" className="text-base font-semibold text-[#101828]" onClick={() => setIsOpen(false)}>Возможности</a>
          <a href="#pricing" className="text-base font-semibold text-[#101828]" onClick={() => setIsOpen(false)}>Пакеты услуг</a>
          <a href="#faq" className="text-base font-semibold text-[#101828]" onClick={() => setIsOpen(false)}>FAQ</a>
          <a href="#education" className="text-base font-semibold text-[#101828]" onClick={() => setIsOpen(false)}>Обучение</a>
          <div className="flex flex-col gap-3 mt-2">
            <Button variant="ghost" className="text-base text-[#101828] font-semibold w-full justify-start">
              Войти
            </Button>
            <Button className="text-base bg-[#0057FF] hover:bg-[#004ad9] text-white font-bold w-full rounded-full">
              Регистрация
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
