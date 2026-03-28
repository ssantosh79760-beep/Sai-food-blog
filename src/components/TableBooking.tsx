export default function TableBooking() {
  return (
    <section className="py-20 px-4 bg-gray-900 text-white">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Book a Table</h2>
        <p className="text-gray-400 mb-10">Reserve your spot for a delicious experience.</p>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-8 rounded-3xl text-gray-900">
          <input type="text" placeholder="Your Name" className="w-full border-2 border-gray-100 p-4 rounded-2xl focus:border-red-600 outline-none" />
          <input type="number" placeholder="Guests" className="w-full border-2 border-gray-100 p-4 rounded-2xl focus:border-red-600 outline-none" />
          <input type="date" className="w-full border-2 border-gray-100 p-4 rounded-2xl focus:border-red-600 outline-none" />
          <input type="time" className="w-full border-2 border-gray-100 p-4 rounded-2xl focus:border-red-600 outline-none" />
          <button className="md:col-span-2 bg-red-600 text-white py-4 rounded-2xl font-bold hover:bg-red-700 transition">Book Now</button>
        </form>
      </div>
    </section>
  );
}
