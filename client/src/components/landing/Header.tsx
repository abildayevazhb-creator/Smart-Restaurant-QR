import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#101828] text-white border-b border-gray-800">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="text-xl font-bold tracking-tight text-white hover:text-white/90 transition-colors">
            Smart Restaurant
          </a>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Возможности</a>
          <a href="#cases" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Кейсы</a>
          <a href="#pricing" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Тарифы</a>
          <a href="#faq" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">FAQ</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-white hover:text-white hover:bg-white/10">
            Войти в кабинет
          </Button>
          <Button className="bg-[#0057FF] hover:bg-[#004ad9] text-white font-semibold rounded-md px-6">
            Составить онлайн-меню
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#101828] border-b border-gray-800 py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <a href="#features" className="text-sm font-medium text-gray-300 hover:text-white" onClick={() => setIsOpen(false)}>Возможности</a>
          <a href="#cases" className="text-sm font-medium text-gray-300 hover:text-white" onClick={() => setIsOpen(false)}>Кейсы</a>
          <a href="#pricing" className="text-sm font-medium text-gray-300 hover:text-white" onClick={() => setIsOpen(false)}>Тарифы</a>
          <a href="#faq" className="text-sm font-medium text-gray-300 hover:text-white" onClick={() => setIsOpen(false)}>FAQ</a>
          <div className="flex flex-col gap-3 mt-2">
            <Button variant="ghost" className="text-white w-full justify-start hover:bg-white/10">
              Войти в кабинет
            </Button>
            <Button className="bg-[#0057FF] hover:bg-[#004ad9] text-white w-full">
              Составить онлайн-меню
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
