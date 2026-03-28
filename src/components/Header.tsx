import { useState } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-red-600">Shree Sai Food</h1>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          <li><a href="#home" className="hover:text-red-600 transition">Home</a></li>
          <li><a href="#menu" className="hover:text-red-600 transition">Menu</a></li>
          <li><a href="#contact" className="hover:text-red-600 transition">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-4">
          <a href="#home" className="block hover:text-red-600" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#menu" className="block hover:text-red-600" onClick={() => setIsOpen(false)}>Menu</a>
          <a href="#contact" className="block hover:text-red-600" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </header>
  );
}
