export default function Header() {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-red-600">Shree Sai Food Bloggers</h1>
      <nav>
        <ul className="flex space-x-4">
          <li><a href="#home" className="text-gray-700 hover:text-red-600">Home</a></li>
          <li><a href="#menu" className="text-gray-700 hover:text-red-600">Menu</a></li>
          <li><a href="#contact" className="text-gray-700 hover:text-red-600">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
