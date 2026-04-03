import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between p-4 bg-black text-white border-b border-gray-800">
      {/* Logo */}
      <h1 className="text-xl font-bold text-red-500">MOVIE GALLERY FOR ALL</h1>

      {/* Links */}
      <div className="flex gap-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-red-500 font-bold" : "text-white"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            isActive ? "text-red-500 font-bold" : "text-white"
          }
        >
          Favorites
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
