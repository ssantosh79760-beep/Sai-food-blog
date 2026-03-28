/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Footer from './components/Footer';
import Cart from './components/Cart';
import TableBooking from './components/TableBooking';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [heroData, setHeroData] = useState({ title: 'Fresh Taste, Fast Service', subtitle: 'Experience the best food in town, delivered to your doorstep.' });
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: 'Veg Burger', price: 80, category: 'Burger', image: '🍔' },
    { id: 2, name: 'Paneer Burger', price: 100, category: 'Burger', image: '🍔' },
    { id: 3, name: 'Margherita Pizza', price: 150, category: 'Pizza', image: '🍕' },
    { id: 4, name: 'Paneer Roll', price: 120, category: 'Rolls', image: '🌯' },
    { id: 5, name: 'Veg Momos', price: 70, category: 'Momos', image: '🥟' },
    { id: 6, name: 'Cold Coffee', price: 90, category: 'Drinks', image: '🥤' },
  ]);

  const addToCart = (item: any) => {
    setCartItems([...cartItems, item]);
  };

  const removeFromCart = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero heroData={heroData} />
        <Menu menuItems={menuItems} addToCart={addToCart} />
        <TableBooking />
        <AdminPanel heroData={heroData} setHeroData={setHeroData} menuItems={menuItems} setMenuItems={setMenuItems} />
      </main>
      <Footer />
      <Cart cartItems={cartItems} onRemove={removeFromCart} />
    </div>
  );
}
