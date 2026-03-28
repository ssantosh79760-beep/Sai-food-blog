import { useState } from 'react';

export default function AdminPanel({ heroData, setHeroData, menuItems, setMenuItems }: any) {
  const [newTitle, setNewTitle] = useState(heroData.title);
  const [newSubtitle, setNewSubtitle] = useState(heroData.subtitle);

  const updateHero = () => {
    setHeroData({ title: newTitle, subtitle: newSubtitle });
  };

  const updatePrice = (id: number, newPrice: number) => {
    setMenuItems(menuItems.map((item: any) => item.id === id ? { ...item, price: newPrice } : item));
  };

  return (
    <section className="p-10 bg-gray-200 mt-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Admin Panel</h2>
      
      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <h3 className="text-xl font-bold mb-4">Edit Hero Section</h3>
        <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="w-full border p-2 mb-2" placeholder="Title" />
        <input value={newSubtitle} onChange={(e) => setNewSubtitle(e.target.value)} className="w-full border p-2 mb-4" placeholder="Subtitle" />
        <button onClick={updateHero} className="bg-blue-600 text-white px-4 py-2 rounded">Update Hero</button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold mb-4">Edit Prices</h3>
        {menuItems.map((item: any) => (
          <div key={item.id} className="flex justify-between items-center mb-2">
            <span>{item.name}</span>
            <input 
              type="number" 
              value={item.price} 
              onChange={(e) => updatePrice(item.id, parseInt(e.target.value))} 
              className="border p-1 w-20"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
