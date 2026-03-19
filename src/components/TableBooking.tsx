export default function TableBooking() {
  return (
    <section className="p-10 bg-white">
      <h2 className="text-3xl font-bold text-center mb-6">Book a Table</h2>
      <form className="max-w-md mx-auto space-y-4">
        <input type="text" placeholder="Name" className="w-full border p-3 rounded-xl" />
        <input type="date" className="w-full border p-3 rounded-xl" />
        <input type="time" className="w-full border p-3 rounded-xl" />
        <button className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition">Book Now</button>
      </form>
    </section>
  );
}
