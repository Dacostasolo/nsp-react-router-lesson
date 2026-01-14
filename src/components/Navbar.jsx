import { Link, NavLink } from 'react-router-dom';
export function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" className="text-2xl font-bold">
          My Store
        </a>
        <ul className="flex space-x-4">
          <Link to="/">
              Home
          </Link>
          <Link to="/products-listing">
            Products
          </Link>
          <Link to="/contacts">
           Contacts
          </Link>
          <Link to="/product-details">
            Product Details
          </Link>
          <NavLink to="/cart">
            Cart
          </NavLink>
        </ul>
      </div>
    </nav>
  );
}
