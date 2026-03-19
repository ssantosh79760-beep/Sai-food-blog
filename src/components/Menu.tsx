const menuItems = [
  { id: 1, name: 'Veg Burger', price: 80, category: 'Burger', image: '🍔' },
  { id: 2, name: 'Paneer Burger', price: 100, category: 'Burger', image: '🍔' },
  { id: 3, name: 'Margherita Pizza', price: 150, category: 'Pizza', image: '🍕' },
  { id: 4, name: 'Paneer Roll', price: 120, category: 'Rolls', image: '🌯' },
  { id: 5, name: 'Veg Momos', price: 70, category: 'Momos', image: '🥟' },
  { id: 6, name: 'Cold Coffee', price: 90, category: 'Drinks', image: '🥤' },
];

export default function Menu({ addToCart }: { addToCart: (item: any) => void }) {
  const categories = ['All', 'Burger', 'Pizza', 'Rolls', 'Momos', 'Drinks'];

  return (
    <section id="menu" className="p-10 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">Our Delicious Menu</h2>
      <div className="flex justify-center space-x-4 mb-8">
        {categories.map(cat => (
          <button key={cat} className="px-4 py-2 rounded-full bg-white border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition">
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center text-center">
            <div className="text-6xl mb-4">{item.image}</div>
            <h3 className="text-2xl font-bold text-gray-800">{item.name}</h3>
            <p className="text-gray-500 mb-2">{item.category}</p>
            <p className="text-2xl font-bold text-red-600 mb-4">₹{item.price}</p>
            <button onClick={() => addToCart(item)} className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}
