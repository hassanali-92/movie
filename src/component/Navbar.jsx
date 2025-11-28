import { TicketIcon } from '@heroicons/react/16/solid';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CreditCardIcon } from '@heroicons/react/24/solid';

const Navbar = () => {
  const location = useLocation(); // current URL path

  // Function to check if link is active
  const isActive = (path) => location.pathname === path;

  return (
    <div>
      <nav className="bg-neutral-900 shadow-lg px-6 py-4 flex justify-between items-center">
        <Link to="/">
          <h1 className="text-red-600 text-2xl font-bold">🎟️ MovieTickets</h1>
        </Link>

        <ul className="hidden md:flex space-x-6 text-gray-300">
          <Link
            to="/card"
            className={`cursor-pointer hover:text-yellow-400 ${isActive("/card") ? "text-yellow-400" : ""}`}
          >
            Movies
          </Link>

          

          <Link to="/ticket">
            <TicketIcon
              className={`w-7 h-7 ${isActive("/ticket") ? "text-yellow-400" : "text-red-600"} hover:text-yellow-400`}
            />
          </Link>
           <Link to="/cheack">
            <CreditCardIcon
              className={`w-7 h-7 ${isActive("/cheack") ? "text-yellow-400" : "text-red-600"} hover:text-yellow-400`}
            />
          </Link>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
