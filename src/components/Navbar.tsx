import { Link } from '@tanstack/react-router';
import type { NavLinkItem } from '../type/index';

const navLinks: NavLinkItem[] = [
  { name: 'Home', path: '/' },
];

const Navbar = () => {
  return (
    <nav className="bg-green-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Grocery Manager</h1>
        <ul className="flex gap-6">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link to={link.path} className="hover:underline hover:text-yellow-300 transition">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
