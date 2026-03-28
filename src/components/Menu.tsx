import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Menu({ menuItems, addToCart }: { menuItems: any[], addToCart: (item: any) => void }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Burger', 'Pizza', 'Rolls', 'Momos', 'Drinks'];

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Delicious Menu</h2>
      
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(cat => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-medium transition ${activeCategory === cat ? 'bg-red-600 text-white' : 'bg-white border border-gray-200 hover:border-red-600'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence>
          {filteredItems.map(item => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={item.id} 
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition flex flex-col items-center text-center"
            >
              <div className="text-7xl mb-6">{item.image}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.name}</h3>
              <p className="text-red-600 font-semibold mb-6">{item.category}</p>
              <p className="text-3xl font-bold text-gray-900 mb-6">₹{item.price}</p>
              <button 
                onClick={() => addToCart(item)} 
                className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-red-600 transition"
              >
                Add to Cart
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
