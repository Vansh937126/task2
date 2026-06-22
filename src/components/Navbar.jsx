function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">
        ElectroHub
      </h1>

      <ul className="flex gap-8 font-medium">
        <li className="cursor-pointer hover:text-blue-600">
          Home
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Products
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Login
        </li>

        <li className="cursor-pointer hover:text-blue-600">
          Cart
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;