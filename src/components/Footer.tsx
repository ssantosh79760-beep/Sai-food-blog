import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div>
          <h3 className="text-2xl font-bold mb-6">Shree Sai Food</h3>
          <p className="text-gray-400">Fresh Taste, Fast Service. Your favorite food, delivered to your doorstep.</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold mb-6">Contact Us</h3>
          <p className="flex items-center justify-center gap-2"><Phone size={18} /> +91 98765 43210</p>
          <p className="flex items-center justify-center gap-2"><Mail size={18} /> info@shreesaifood.com</p>
          <p className="flex items-center justify-center gap-2"><MapPin size={18} /> 123, Food Street, City</p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-6">Order Now</h3>
          <button className="bg-green-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-green-700 transition">Order on WhatsApp</button>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-12 pt-8 border-t border-gray-800">
        &copy; 2026 Shree Sai Food Bloggers. All rights reserved.
      </div>
    </footer>
  );
}
