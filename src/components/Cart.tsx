import { useState } from 'react';

export default function Cart({ cartItems, onRemove }: { cartItems: any[], onRemove: (id: number) => void }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const sendWhatsAppOrder = () => {
    const message = `Hello, I would like to order: ${cartItems.map(item => item.name).join(', ')}. Total: ₹${total}`;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-0 right-0 bg-white p-6 shadow-2xl rounded-t-2xl w-full md:w-96">
      <h3 className="text-xl font-bold mb-4">Your Cart</h3>
      {cartItems.length === 0 ? <p>Cart is empty</p> : (
        <>
          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>{item.name}</span>
              <span>₹{item.price}</span>
              <button onClick={() => onRemove(item.id)} className="text-red-500">Remove</button>
            </div>
          ))}
          <div className="font-bold text-lg mt-4">Total: ₹{total}</div>
          <button onClick={sendWhatsAppOrder} className="w-full bg-green-500 text-white py-3 rounded-xl font-bold mt-4 hover:bg-green-600 transition">Order on WhatsApp</button>
        </>
      )}
    </div>
  );
}
