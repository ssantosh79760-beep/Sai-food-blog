import { motion } from 'motion/react';

export default function Hero({ heroData }: { heroData: { title: string, subtitle: string } }) {
  return (
    <section id="home" className="relative h-[80vh] flex items-center justify-center bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      <img 
        src="https://picsum.photos/seed/food/1920/1080?blur=2" 
        alt="Hero Background" 
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 text-center px-4"
      >
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6">{heroData.title}</h2>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">{heroData.subtitle}</p>
        <a href="#menu" className="inline-block bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-700 transition transform hover:scale-105">Order Now</a>
      </motion.div>
    </section>
  );
}
