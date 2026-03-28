import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, X, Trash2 } from 'lucide-react';

export default function Cart({ cartItems, onRemove }: { cartItems: any[], onRemove: (id: number) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const sendWhatsAppOrder = () => {
    const message = `Hello, I would like to order: ${cartItems.map(item => item.name).join(', ')}. Total: ₹${total}`;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 transition z-40"
      >
        <ShoppingCart size={24} />
        {cartItems.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
            {cartItems.length}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 p-8"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold">Your Cart</h3>
                <button onClick={() => setIsOpen(false)}><X /></button>
              </div>
              
              {cartItems.length === 0 ? (
                <p className="text-gray-500">Your cart is empty.</p>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                      <div>
                        <p className="font-bold">{item.name}</p>
                        <p className="text-red-600 font-semibold">₹{item.price}</p>
                      </div>
                      <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-600"><Trash2 size={20} /></button>
                    </div>
                  ))}
                  <div className="border-t pt-6">
                    <div className="flex justify-between text-xl font-bold mb-6">
                      <span>Total</span>
                      <span>₹{total}</span>
                    </div>
                    <button onClick={sendWhatsAppOrder} className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold hover:bg-green-700 transition">Order on WhatsApp</button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
